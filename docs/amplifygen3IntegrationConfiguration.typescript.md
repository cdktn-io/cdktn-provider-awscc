# `amplifygen3IntegrationConfiguration` Submodule <a name="`amplifygen3IntegrationConfiguration` Submodule" id="@cdktn/provider-awscc.amplifygen3IntegrationConfiguration"></a>

## Constructs <a name="Constructs" id="Constructs"></a>

### Amplifygen3IntegrationConfiguration <a name="Amplifygen3IntegrationConfiguration" id="@cdktn/provider-awscc.amplifygen3IntegrationConfiguration.Amplifygen3IntegrationConfiguration"></a>

- *Implements:* constructs.IConstruct, constructs.IDependable, cdktn.ITerraformResource, cdktn.ITerraformDependable, cdktn.ITerraformAddressable, cdktn.IInterpolatingParent

Represents a {@link https://registry.terraform.io/providers/hashicorp/awscc/1.112.0/docs/resources/amplifygen3_integration_configuration | awscc_amplifygen3_integration_configuration}.

#### Initializers <a name="Initializers" id="@cdktn/provider-awscc.amplifygen3IntegrationConfiguration.Amplifygen3IntegrationConfiguration.Initializer"></a>

```typescript
import { amplifygen3IntegrationConfiguration } from '@cdktn/provider-awscc'

new amplifygen3IntegrationConfiguration.Amplifygen3IntegrationConfiguration(scope: Construct, id: string, config: Amplifygen3IntegrationConfigurationConfig)
```

| **Name** | **Type** | **Description** |
| --- | --- | --- |
| <code><a href="#@cdktn/provider-awscc.amplifygen3IntegrationConfiguration.Amplifygen3IntegrationConfiguration.Initializer.parameter.scope">scope</a></code> | <code>constructs.Construct</code> | The scope in which to define this construct. |
| <code><a href="#@cdktn/provider-awscc.amplifygen3IntegrationConfiguration.Amplifygen3IntegrationConfiguration.Initializer.parameter.id">id</a></code> | <code>string</code> | The scoped construct ID. |
| <code><a href="#@cdktn/provider-awscc.amplifygen3IntegrationConfiguration.Amplifygen3IntegrationConfiguration.Initializer.parameter.config">config</a></code> | <code><a href="#@cdktn/provider-awscc.amplifygen3IntegrationConfiguration.Amplifygen3IntegrationConfigurationConfig">Amplifygen3IntegrationConfigurationConfig</a></code> | *No description.* |

---

##### `scope`<sup>Required</sup> <a name="scope" id="@cdktn/provider-awscc.amplifygen3IntegrationConfiguration.Amplifygen3IntegrationConfiguration.Initializer.parameter.scope"></a>

- *Type:* constructs.Construct

The scope in which to define this construct.

---

##### `id`<sup>Required</sup> <a name="id" id="@cdktn/provider-awscc.amplifygen3IntegrationConfiguration.Amplifygen3IntegrationConfiguration.Initializer.parameter.id"></a>

- *Type:* string

The scoped construct ID.

Must be unique amongst siblings in the same scope

---

##### `config`<sup>Required</sup> <a name="config" id="@cdktn/provider-awscc.amplifygen3IntegrationConfiguration.Amplifygen3IntegrationConfiguration.Initializer.parameter.config"></a>

- *Type:* <a href="#@cdktn/provider-awscc.amplifygen3IntegrationConfiguration.Amplifygen3IntegrationConfigurationConfig">Amplifygen3IntegrationConfigurationConfig</a>

---

#### Methods <a name="Methods" id="Methods"></a>

| **Name** | **Description** |
| --- | --- |
| <code><a href="#@cdktn/provider-awscc.amplifygen3IntegrationConfiguration.Amplifygen3IntegrationConfiguration.toString">toString</a></code> | Returns a string representation of this construct. |
| <code><a href="#@cdktn/provider-awscc.amplifygen3IntegrationConfiguration.Amplifygen3IntegrationConfiguration.with">with</a></code> | Applies one or more mixins to this construct. |
| <code><a href="#@cdktn/provider-awscc.amplifygen3IntegrationConfiguration.Amplifygen3IntegrationConfiguration.addOverride">addOverride</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.amplifygen3IntegrationConfiguration.Amplifygen3IntegrationConfiguration.overrideLogicalId">overrideLogicalId</a></code> | Overrides the auto-generated logical ID with a specific ID. |
| <code><a href="#@cdktn/provider-awscc.amplifygen3IntegrationConfiguration.Amplifygen3IntegrationConfiguration.resetOverrideLogicalId">resetOverrideLogicalId</a></code> | Resets a previously passed logical Id to use the auto-generated logical id again. |
| <code><a href="#@cdktn/provider-awscc.amplifygen3IntegrationConfiguration.Amplifygen3IntegrationConfiguration.toHclTerraform">toHclTerraform</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.amplifygen3IntegrationConfiguration.Amplifygen3IntegrationConfiguration.toMetadata">toMetadata</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.amplifygen3IntegrationConfiguration.Amplifygen3IntegrationConfiguration.toTerraform">toTerraform</a></code> | Adds this resource to the terraform JSON output. |
| <code><a href="#@cdktn/provider-awscc.amplifygen3IntegrationConfiguration.Amplifygen3IntegrationConfiguration.addDependsOn">addDependsOn</a></code> | Adds a dependency on another element, rendered in `depends_on` after the existing entries of `dependsOn`. |
| <code><a href="#@cdktn/provider-awscc.amplifygen3IntegrationConfiguration.Amplifygen3IntegrationConfiguration.addMoveTarget">addMoveTarget</a></code> | Adds a user defined moveTarget string to this resource to be later used in .moveTo(moveTarget) to resolve the location of the move. |
| <code><a href="#@cdktn/provider-awscc.amplifygen3IntegrationConfiguration.Amplifygen3IntegrationConfiguration.getAnyMapAttribute">getAnyMapAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.amplifygen3IntegrationConfiguration.Amplifygen3IntegrationConfiguration.getBooleanAttribute">getBooleanAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.amplifygen3IntegrationConfiguration.Amplifygen3IntegrationConfiguration.getBooleanMapAttribute">getBooleanMapAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.amplifygen3IntegrationConfiguration.Amplifygen3IntegrationConfiguration.getListAttribute">getListAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.amplifygen3IntegrationConfiguration.Amplifygen3IntegrationConfiguration.getNumberAttribute">getNumberAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.amplifygen3IntegrationConfiguration.Amplifygen3IntegrationConfiguration.getNumberListAttribute">getNumberListAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.amplifygen3IntegrationConfiguration.Amplifygen3IntegrationConfiguration.getNumberMapAttribute">getNumberMapAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.amplifygen3IntegrationConfiguration.Amplifygen3IntegrationConfiguration.getStringAttribute">getStringAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.amplifygen3IntegrationConfiguration.Amplifygen3IntegrationConfiguration.getStringMapAttribute">getStringMapAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.amplifygen3IntegrationConfiguration.Amplifygen3IntegrationConfiguration.hasResourceMove">hasResourceMove</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.amplifygen3IntegrationConfiguration.Amplifygen3IntegrationConfiguration.importFrom">importFrom</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.amplifygen3IntegrationConfiguration.Amplifygen3IntegrationConfiguration.instanceFqn">instanceFqn</a></code> | Address of one instance of this resource when it was created with `forEach` or `count`, usable wherever an `fqn` is, e.g. to reach an attribute of that instance with `Fn.lookupNested(res.instanceFqn("key"), ["attr"])`, which renders `type.id["key"].attr`. `Fn.lookupNested(res.fqn, ["key", "attr"])` would render `type.id.key.attr`, which Terraform rejects for `for_each`. |
| <code><a href="#@cdktn/provider-awscc.amplifygen3IntegrationConfiguration.Amplifygen3IntegrationConfiguration.interpolationForAttribute">interpolationForAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.amplifygen3IntegrationConfiguration.Amplifygen3IntegrationConfiguration.moveFromId">moveFromId</a></code> | Move the resource corresponding to "id" to this resource. |
| <code><a href="#@cdktn/provider-awscc.amplifygen3IntegrationConfiguration.Amplifygen3IntegrationConfiguration.moveTo">moveTo</a></code> | Moves this resource to the target resource given by moveTarget. |
| <code><a href="#@cdktn/provider-awscc.amplifygen3IntegrationConfiguration.Amplifygen3IntegrationConfiguration.moveToId">moveToId</a></code> | Moves this resource to the resource corresponding to "id". |
| <code><a href="#@cdktn/provider-awscc.amplifygen3IntegrationConfiguration.Amplifygen3IntegrationConfiguration.putEnvironmentVariables">putEnvironmentVariables</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.amplifygen3IntegrationConfiguration.Amplifygen3IntegrationConfiguration.putResourceConfiguration">putResourceConfiguration</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.amplifygen3IntegrationConfiguration.Amplifygen3IntegrationConfiguration.putTags">putTags</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.amplifygen3IntegrationConfiguration.Amplifygen3IntegrationConfiguration.resetEnvironmentVariables">resetEnvironmentVariables</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.amplifygen3IntegrationConfiguration.Amplifygen3IntegrationConfiguration.resetResourceConfiguration">resetResourceConfiguration</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.amplifygen3IntegrationConfiguration.Amplifygen3IntegrationConfiguration.resetTags">resetTags</a></code> | *No description.* |

---

##### `toString` <a name="toString" id="@cdktn/provider-awscc.amplifygen3IntegrationConfiguration.Amplifygen3IntegrationConfiguration.toString"></a>

```typescript
public toString(): string
```

Returns a string representation of this construct.

##### `with` <a name="with" id="@cdktn/provider-awscc.amplifygen3IntegrationConfiguration.Amplifygen3IntegrationConfiguration.with"></a>

```typescript
public with(mixins: ...IMixin[]): IConstruct
```

Applies one or more mixins to this construct.

Mixins are applied in order. The list of constructs is captured at the
start of the call, so constructs added by a mixin will not be visited.
Use multiple `with()` calls if subsequent mixins should apply to added
constructs.

###### `mixins`<sup>Required</sup> <a name="mixins" id="@cdktn/provider-awscc.amplifygen3IntegrationConfiguration.Amplifygen3IntegrationConfiguration.with.parameter.mixins"></a>

- *Type:* ...constructs.IMixin[]

The mixins to apply.

---

##### `addOverride` <a name="addOverride" id="@cdktn/provider-awscc.amplifygen3IntegrationConfiguration.Amplifygen3IntegrationConfiguration.addOverride"></a>

```typescript
public addOverride(path: string, value: any): void
```

###### `path`<sup>Required</sup> <a name="path" id="@cdktn/provider-awscc.amplifygen3IntegrationConfiguration.Amplifygen3IntegrationConfiguration.addOverride.parameter.path"></a>

- *Type:* string

---

###### `value`<sup>Required</sup> <a name="value" id="@cdktn/provider-awscc.amplifygen3IntegrationConfiguration.Amplifygen3IntegrationConfiguration.addOverride.parameter.value"></a>

- *Type:* any

---

##### `overrideLogicalId` <a name="overrideLogicalId" id="@cdktn/provider-awscc.amplifygen3IntegrationConfiguration.Amplifygen3IntegrationConfiguration.overrideLogicalId"></a>

```typescript
public overrideLogicalId(newLogicalId: string): void
```

Overrides the auto-generated logical ID with a specific ID.

###### `newLogicalId`<sup>Required</sup> <a name="newLogicalId" id="@cdktn/provider-awscc.amplifygen3IntegrationConfiguration.Amplifygen3IntegrationConfiguration.overrideLogicalId.parameter.newLogicalId"></a>

- *Type:* string

The new logical ID to use for this stack element.

---

##### `resetOverrideLogicalId` <a name="resetOverrideLogicalId" id="@cdktn/provider-awscc.amplifygen3IntegrationConfiguration.Amplifygen3IntegrationConfiguration.resetOverrideLogicalId"></a>

```typescript
public resetOverrideLogicalId(): void
```

Resets a previously passed logical Id to use the auto-generated logical id again.

##### `toHclTerraform` <a name="toHclTerraform" id="@cdktn/provider-awscc.amplifygen3IntegrationConfiguration.Amplifygen3IntegrationConfiguration.toHclTerraform"></a>

```typescript
public toHclTerraform(): any
```

##### `toMetadata` <a name="toMetadata" id="@cdktn/provider-awscc.amplifygen3IntegrationConfiguration.Amplifygen3IntegrationConfiguration.toMetadata"></a>

```typescript
public toMetadata(): any
```

##### `toTerraform` <a name="toTerraform" id="@cdktn/provider-awscc.amplifygen3IntegrationConfiguration.Amplifygen3IntegrationConfiguration.toTerraform"></a>

```typescript
public toTerraform(): any
```

Adds this resource to the terraform JSON output.

##### `addDependsOn` <a name="addDependsOn" id="@cdktn/provider-awscc.amplifygen3IntegrationConfiguration.Amplifygen3IntegrationConfiguration.addDependsOn"></a>

```typescript
public addDependsOn(dependency: ITerraformDependable): void
```

Adds a dependency on another element, rendered in `depends_on` after the existing entries of `dependsOn`.

###### `dependency`<sup>Required</sup> <a name="dependency" id="@cdktn/provider-awscc.amplifygen3IntegrationConfiguration.Amplifygen3IntegrationConfiguration.addDependsOn.parameter.dependency"></a>

- *Type:* cdktn.ITerraformDependable

---

##### `addMoveTarget` <a name="addMoveTarget" id="@cdktn/provider-awscc.amplifygen3IntegrationConfiguration.Amplifygen3IntegrationConfiguration.addMoveTarget"></a>

```typescript
public addMoveTarget(moveTarget: string): void
```

Adds a user defined moveTarget string to this resource to be later used in .moveTo(moveTarget) to resolve the location of the move.

###### `moveTarget`<sup>Required</sup> <a name="moveTarget" id="@cdktn/provider-awscc.amplifygen3IntegrationConfiguration.Amplifygen3IntegrationConfiguration.addMoveTarget.parameter.moveTarget"></a>

- *Type:* string

The string move target that will correspond to this resource.

---

##### `getAnyMapAttribute` <a name="getAnyMapAttribute" id="@cdktn/provider-awscc.amplifygen3IntegrationConfiguration.Amplifygen3IntegrationConfiguration.getAnyMapAttribute"></a>

```typescript
public getAnyMapAttribute(terraformAttribute: string): {[ key: string ]: any}
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-awscc.amplifygen3IntegrationConfiguration.Amplifygen3IntegrationConfiguration.getAnyMapAttribute.parameter.terraformAttribute"></a>

- *Type:* string

---

##### `getBooleanAttribute` <a name="getBooleanAttribute" id="@cdktn/provider-awscc.amplifygen3IntegrationConfiguration.Amplifygen3IntegrationConfiguration.getBooleanAttribute"></a>

```typescript
public getBooleanAttribute(terraformAttribute: string): IResolvable
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-awscc.amplifygen3IntegrationConfiguration.Amplifygen3IntegrationConfiguration.getBooleanAttribute.parameter.terraformAttribute"></a>

- *Type:* string

---

##### `getBooleanMapAttribute` <a name="getBooleanMapAttribute" id="@cdktn/provider-awscc.amplifygen3IntegrationConfiguration.Amplifygen3IntegrationConfiguration.getBooleanMapAttribute"></a>

```typescript
public getBooleanMapAttribute(terraformAttribute: string): {[ key: string ]: boolean}
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-awscc.amplifygen3IntegrationConfiguration.Amplifygen3IntegrationConfiguration.getBooleanMapAttribute.parameter.terraformAttribute"></a>

- *Type:* string

---

##### `getListAttribute` <a name="getListAttribute" id="@cdktn/provider-awscc.amplifygen3IntegrationConfiguration.Amplifygen3IntegrationConfiguration.getListAttribute"></a>

```typescript
public getListAttribute(terraformAttribute: string): string[]
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-awscc.amplifygen3IntegrationConfiguration.Amplifygen3IntegrationConfiguration.getListAttribute.parameter.terraformAttribute"></a>

- *Type:* string

---

##### `getNumberAttribute` <a name="getNumberAttribute" id="@cdktn/provider-awscc.amplifygen3IntegrationConfiguration.Amplifygen3IntegrationConfiguration.getNumberAttribute"></a>

```typescript
public getNumberAttribute(terraformAttribute: string): number
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-awscc.amplifygen3IntegrationConfiguration.Amplifygen3IntegrationConfiguration.getNumberAttribute.parameter.terraformAttribute"></a>

- *Type:* string

---

##### `getNumberListAttribute` <a name="getNumberListAttribute" id="@cdktn/provider-awscc.amplifygen3IntegrationConfiguration.Amplifygen3IntegrationConfiguration.getNumberListAttribute"></a>

```typescript
public getNumberListAttribute(terraformAttribute: string): number[]
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-awscc.amplifygen3IntegrationConfiguration.Amplifygen3IntegrationConfiguration.getNumberListAttribute.parameter.terraformAttribute"></a>

- *Type:* string

---

##### `getNumberMapAttribute` <a name="getNumberMapAttribute" id="@cdktn/provider-awscc.amplifygen3IntegrationConfiguration.Amplifygen3IntegrationConfiguration.getNumberMapAttribute"></a>

```typescript
public getNumberMapAttribute(terraformAttribute: string): {[ key: string ]: number}
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-awscc.amplifygen3IntegrationConfiguration.Amplifygen3IntegrationConfiguration.getNumberMapAttribute.parameter.terraformAttribute"></a>

- *Type:* string

---

##### `getStringAttribute` <a name="getStringAttribute" id="@cdktn/provider-awscc.amplifygen3IntegrationConfiguration.Amplifygen3IntegrationConfiguration.getStringAttribute"></a>

```typescript
public getStringAttribute(terraformAttribute: string): string
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-awscc.amplifygen3IntegrationConfiguration.Amplifygen3IntegrationConfiguration.getStringAttribute.parameter.terraformAttribute"></a>

- *Type:* string

---

##### `getStringMapAttribute` <a name="getStringMapAttribute" id="@cdktn/provider-awscc.amplifygen3IntegrationConfiguration.Amplifygen3IntegrationConfiguration.getStringMapAttribute"></a>

```typescript
public getStringMapAttribute(terraformAttribute: string): {[ key: string ]: string}
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-awscc.amplifygen3IntegrationConfiguration.Amplifygen3IntegrationConfiguration.getStringMapAttribute.parameter.terraformAttribute"></a>

- *Type:* string

---

##### `hasResourceMove` <a name="hasResourceMove" id="@cdktn/provider-awscc.amplifygen3IntegrationConfiguration.Amplifygen3IntegrationConfiguration.hasResourceMove"></a>

```typescript
public hasResourceMove(): TerraformResourceMoveByTarget | TerraformResourceMoveById
```

##### `importFrom` <a name="importFrom" id="@cdktn/provider-awscc.amplifygen3IntegrationConfiguration.Amplifygen3IntegrationConfiguration.importFrom"></a>

```typescript
public importFrom(id: string, provider?: TerraformProvider): void
```

###### `id`<sup>Required</sup> <a name="id" id="@cdktn/provider-awscc.amplifygen3IntegrationConfiguration.Amplifygen3IntegrationConfiguration.importFrom.parameter.id"></a>

- *Type:* string

---

###### `provider`<sup>Optional</sup> <a name="provider" id="@cdktn/provider-awscc.amplifygen3IntegrationConfiguration.Amplifygen3IntegrationConfiguration.importFrom.parameter.provider"></a>

- *Type:* cdktn.TerraformProvider

---

##### `instanceFqn` <a name="instanceFqn" id="@cdktn/provider-awscc.amplifygen3IntegrationConfiguration.Amplifygen3IntegrationConfiguration.instanceFqn"></a>

```typescript
public instanceFqn(key: string | number): string
```

Address of one instance of this resource when it was created with `forEach` or `count`, usable wherever an `fqn` is, e.g. to reach an attribute of that instance with `Fn.lookupNested(res.instanceFqn("key"), ["attr"])`, which renders `type.id["key"].attr`. `Fn.lookupNested(res.fqn, ["key", "attr"])` would render `type.id.key.attr`, which Terraform rejects for `for_each`.

###### `key`<sup>Required</sup> <a name="key" id="@cdktn/provider-awscc.amplifygen3IntegrationConfiguration.Amplifygen3IntegrationConfiguration.instanceFqn.parameter.key"></a>

- *Type:* string | number

the `for_each` key (string) or `count` index (number);

may be a
token, in which case it renders as `type.id[<expression>]`

---

##### `interpolationForAttribute` <a name="interpolationForAttribute" id="@cdktn/provider-awscc.amplifygen3IntegrationConfiguration.Amplifygen3IntegrationConfiguration.interpolationForAttribute"></a>

```typescript
public interpolationForAttribute(terraformAttribute: string): IResolvable
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-awscc.amplifygen3IntegrationConfiguration.Amplifygen3IntegrationConfiguration.interpolationForAttribute.parameter.terraformAttribute"></a>

- *Type:* string

---

##### `moveFromId` <a name="moveFromId" id="@cdktn/provider-awscc.amplifygen3IntegrationConfiguration.Amplifygen3IntegrationConfiguration.moveFromId"></a>

```typescript
public moveFromId(id: string): void
```

Move the resource corresponding to "id" to this resource.

Note that the resource being moved from must be marked as moved using its instance function.

###### `id`<sup>Required</sup> <a name="id" id="@cdktn/provider-awscc.amplifygen3IntegrationConfiguration.Amplifygen3IntegrationConfiguration.moveFromId.parameter.id"></a>

- *Type:* string

Full id of resource being moved from, e.g. "aws_s3_bucket.example".

---

##### `moveTo` <a name="moveTo" id="@cdktn/provider-awscc.amplifygen3IntegrationConfiguration.Amplifygen3IntegrationConfiguration.moveTo"></a>

```typescript
public moveTo(moveTarget: string, index?: string | number): void
```

Moves this resource to the target resource given by moveTarget.

###### `moveTarget`<sup>Required</sup> <a name="moveTarget" id="@cdktn/provider-awscc.amplifygen3IntegrationConfiguration.Amplifygen3IntegrationConfiguration.moveTo.parameter.moveTarget"></a>

- *Type:* string

The previously set user defined string set by .addMoveTarget() corresponding to the resource to move to.

---

###### `index`<sup>Optional</sup> <a name="index" id="@cdktn/provider-awscc.amplifygen3IntegrationConfiguration.Amplifygen3IntegrationConfiguration.moveTo.parameter.index"></a>

- *Type:* string | number

Optional The index corresponding to the key the resource is to appear in the foreach of a resource to move to.

---

##### `moveToId` <a name="moveToId" id="@cdktn/provider-awscc.amplifygen3IntegrationConfiguration.Amplifygen3IntegrationConfiguration.moveToId"></a>

```typescript
public moveToId(id: string): void
```

Moves this resource to the resource corresponding to "id".

###### `id`<sup>Required</sup> <a name="id" id="@cdktn/provider-awscc.amplifygen3IntegrationConfiguration.Amplifygen3IntegrationConfiguration.moveToId.parameter.id"></a>

- *Type:* string

Full id of resource to move to, e.g. "aws_s3_bucket.example".

---

##### `putEnvironmentVariables` <a name="putEnvironmentVariables" id="@cdktn/provider-awscc.amplifygen3IntegrationConfiguration.Amplifygen3IntegrationConfiguration.putEnvironmentVariables"></a>

```typescript
public putEnvironmentVariables(value: IResolvable | Amplifygen3IntegrationConfigurationEnvironmentVariables[]): void
```

###### `value`<sup>Required</sup> <a name="value" id="@cdktn/provider-awscc.amplifygen3IntegrationConfiguration.Amplifygen3IntegrationConfiguration.putEnvironmentVariables.parameter.value"></a>

- *Type:* cdktn.IResolvable | <a href="#@cdktn/provider-awscc.amplifygen3IntegrationConfiguration.Amplifygen3IntegrationConfigurationEnvironmentVariables">Amplifygen3IntegrationConfigurationEnvironmentVariables</a>[]

---

##### `putResourceConfiguration` <a name="putResourceConfiguration" id="@cdktn/provider-awscc.amplifygen3IntegrationConfiguration.Amplifygen3IntegrationConfiguration.putResourceConfiguration"></a>

```typescript
public putResourceConfiguration(value: Amplifygen3IntegrationConfigurationResourceConfiguration): void
```

###### `value`<sup>Required</sup> <a name="value" id="@cdktn/provider-awscc.amplifygen3IntegrationConfiguration.Amplifygen3IntegrationConfiguration.putResourceConfiguration.parameter.value"></a>

- *Type:* <a href="#@cdktn/provider-awscc.amplifygen3IntegrationConfiguration.Amplifygen3IntegrationConfigurationResourceConfiguration">Amplifygen3IntegrationConfigurationResourceConfiguration</a>

---

##### `putTags` <a name="putTags" id="@cdktn/provider-awscc.amplifygen3IntegrationConfiguration.Amplifygen3IntegrationConfiguration.putTags"></a>

```typescript
public putTags(value: IResolvable | Amplifygen3IntegrationConfigurationTags[]): void
```

###### `value`<sup>Required</sup> <a name="value" id="@cdktn/provider-awscc.amplifygen3IntegrationConfiguration.Amplifygen3IntegrationConfiguration.putTags.parameter.value"></a>

- *Type:* cdktn.IResolvable | <a href="#@cdktn/provider-awscc.amplifygen3IntegrationConfiguration.Amplifygen3IntegrationConfigurationTags">Amplifygen3IntegrationConfigurationTags</a>[]

---

##### `resetEnvironmentVariables` <a name="resetEnvironmentVariables" id="@cdktn/provider-awscc.amplifygen3IntegrationConfiguration.Amplifygen3IntegrationConfiguration.resetEnvironmentVariables"></a>

```typescript
public resetEnvironmentVariables(): void
```

##### `resetResourceConfiguration` <a name="resetResourceConfiguration" id="@cdktn/provider-awscc.amplifygen3IntegrationConfiguration.Amplifygen3IntegrationConfiguration.resetResourceConfiguration"></a>

```typescript
public resetResourceConfiguration(): void
```

##### `resetTags` <a name="resetTags" id="@cdktn/provider-awscc.amplifygen3IntegrationConfiguration.Amplifygen3IntegrationConfiguration.resetTags"></a>

```typescript
public resetTags(): void
```

#### Static Functions <a name="Static Functions" id="Static Functions"></a>

| **Name** | **Description** |
| --- | --- |
| <code><a href="#@cdktn/provider-awscc.amplifygen3IntegrationConfiguration.Amplifygen3IntegrationConfiguration.isConstruct">isConstruct</a></code> | Checks if `x` is a construct. |
| <code><a href="#@cdktn/provider-awscc.amplifygen3IntegrationConfiguration.Amplifygen3IntegrationConfiguration.isTerraformElement">isTerraformElement</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.amplifygen3IntegrationConfiguration.Amplifygen3IntegrationConfiguration.isTerraformResource">isTerraformResource</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.amplifygen3IntegrationConfiguration.Amplifygen3IntegrationConfiguration.generateConfigForImport">generateConfigForImport</a></code> | Generates CDKTN code for importing a Amplifygen3IntegrationConfiguration resource upon running "cdktn plan <stack-name>". |

---

##### `isConstruct` <a name="isConstruct" id="@cdktn/provider-awscc.amplifygen3IntegrationConfiguration.Amplifygen3IntegrationConfiguration.isConstruct"></a>

```typescript
import { amplifygen3IntegrationConfiguration } from '@cdktn/provider-awscc'

amplifygen3IntegrationConfiguration.Amplifygen3IntegrationConfiguration.isConstruct(x: any)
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

###### `x`<sup>Required</sup> <a name="x" id="@cdktn/provider-awscc.amplifygen3IntegrationConfiguration.Amplifygen3IntegrationConfiguration.isConstruct.parameter.x"></a>

- *Type:* any

Any object.

---

##### `isTerraformElement` <a name="isTerraformElement" id="@cdktn/provider-awscc.amplifygen3IntegrationConfiguration.Amplifygen3IntegrationConfiguration.isTerraformElement"></a>

```typescript
import { amplifygen3IntegrationConfiguration } from '@cdktn/provider-awscc'

amplifygen3IntegrationConfiguration.Amplifygen3IntegrationConfiguration.isTerraformElement(x: any)
```

###### `x`<sup>Required</sup> <a name="x" id="@cdktn/provider-awscc.amplifygen3IntegrationConfiguration.Amplifygen3IntegrationConfiguration.isTerraformElement.parameter.x"></a>

- *Type:* any

---

##### `isTerraformResource` <a name="isTerraformResource" id="@cdktn/provider-awscc.amplifygen3IntegrationConfiguration.Amplifygen3IntegrationConfiguration.isTerraformResource"></a>

```typescript
import { amplifygen3IntegrationConfiguration } from '@cdktn/provider-awscc'

amplifygen3IntegrationConfiguration.Amplifygen3IntegrationConfiguration.isTerraformResource(x: any)
```

###### `x`<sup>Required</sup> <a name="x" id="@cdktn/provider-awscc.amplifygen3IntegrationConfiguration.Amplifygen3IntegrationConfiguration.isTerraformResource.parameter.x"></a>

- *Type:* any

---

##### `generateConfigForImport` <a name="generateConfigForImport" id="@cdktn/provider-awscc.amplifygen3IntegrationConfiguration.Amplifygen3IntegrationConfiguration.generateConfigForImport"></a>

```typescript
import { amplifygen3IntegrationConfiguration } from '@cdktn/provider-awscc'

amplifygen3IntegrationConfiguration.Amplifygen3IntegrationConfiguration.generateConfigForImport(scope: Construct, importToId: string, importFromId: string, provider?: TerraformProvider)
```

Generates CDKTN code for importing a Amplifygen3IntegrationConfiguration resource upon running "cdktn plan <stack-name>".

###### `scope`<sup>Required</sup> <a name="scope" id="@cdktn/provider-awscc.amplifygen3IntegrationConfiguration.Amplifygen3IntegrationConfiguration.generateConfigForImport.parameter.scope"></a>

- *Type:* constructs.Construct

The scope in which to define this construct.

---

###### `importToId`<sup>Required</sup> <a name="importToId" id="@cdktn/provider-awscc.amplifygen3IntegrationConfiguration.Amplifygen3IntegrationConfiguration.generateConfigForImport.parameter.importToId"></a>

- *Type:* string

The construct id used in the generated config for the Amplifygen3IntegrationConfiguration to import.

---

###### `importFromId`<sup>Required</sup> <a name="importFromId" id="@cdktn/provider-awscc.amplifygen3IntegrationConfiguration.Amplifygen3IntegrationConfiguration.generateConfigForImport.parameter.importFromId"></a>

- *Type:* string

The id of the existing Amplifygen3IntegrationConfiguration that should be imported.

Refer to the {@link https://registry.terraform.io/providers/hashicorp/awscc/1.112.0/docs/resources/amplifygen3_integration_configuration#import | import section} in the documentation of this resource for the id to use

---

###### `provider`<sup>Optional</sup> <a name="provider" id="@cdktn/provider-awscc.amplifygen3IntegrationConfiguration.Amplifygen3IntegrationConfiguration.generateConfigForImport.parameter.provider"></a>

- *Type:* cdktn.TerraformProvider

? Optional instance of the provider where the Amplifygen3IntegrationConfiguration to import is found.

---

#### Properties <a name="Properties" id="Properties"></a>

| **Name** | **Type** | **Description** |
| --- | --- | --- |
| <code><a href="#@cdktn/provider-awscc.amplifygen3IntegrationConfiguration.Amplifygen3IntegrationConfiguration.property.node">node</a></code> | <code>constructs.Node</code> | The tree node. |
| <code><a href="#@cdktn/provider-awscc.amplifygen3IntegrationConfiguration.Amplifygen3IntegrationConfiguration.property.cdktfStack">cdktfStack</a></code> | <code>cdktn.TerraformStack</code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.amplifygen3IntegrationConfiguration.Amplifygen3IntegrationConfiguration.property.fqn">fqn</a></code> | <code>string</code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.amplifygen3IntegrationConfiguration.Amplifygen3IntegrationConfiguration.property.friendlyUniqueId">friendlyUniqueId</a></code> | <code>string</code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.amplifygen3IntegrationConfiguration.Amplifygen3IntegrationConfiguration.property.terraformMetaArguments">terraformMetaArguments</a></code> | <code>{[ key: string ]: any}</code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.amplifygen3IntegrationConfiguration.Amplifygen3IntegrationConfiguration.property.terraformResourceType">terraformResourceType</a></code> | <code>string</code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.amplifygen3IntegrationConfiguration.Amplifygen3IntegrationConfiguration.property.terraformGeneratorMetadata">terraformGeneratorMetadata</a></code> | <code>cdktn.TerraformProviderGeneratorMetadata</code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.amplifygen3IntegrationConfiguration.Amplifygen3IntegrationConfiguration.property.connection">connection</a></code> | <code>cdktn.SSHProvisionerConnection \| cdktn.WinrmProvisionerConnection</code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.amplifygen3IntegrationConfiguration.Amplifygen3IntegrationConfiguration.property.count">count</a></code> | <code>number \| cdktn.TerraformCount</code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.amplifygen3IntegrationConfiguration.Amplifygen3IntegrationConfiguration.property.dependsOn">dependsOn</a></code> | <code>string[]</code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.amplifygen3IntegrationConfiguration.Amplifygen3IntegrationConfiguration.property.forEach">forEach</a></code> | <code>cdktn.ITerraformIterator</code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.amplifygen3IntegrationConfiguration.Amplifygen3IntegrationConfiguration.property.lifecycle">lifecycle</a></code> | <code>cdktn.TerraformResourceLifecycle</code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.amplifygen3IntegrationConfiguration.Amplifygen3IntegrationConfiguration.property.provider">provider</a></code> | <code>cdktn.TerraformProvider</code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.amplifygen3IntegrationConfiguration.Amplifygen3IntegrationConfiguration.property.provisioners">provisioners</a></code> | <code>cdktn.FileProvisioner \| cdktn.LocalExecProvisioner \| cdktn.RemoteExecProvisioner[]</code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.amplifygen3IntegrationConfiguration.Amplifygen3IntegrationConfiguration.property.createdAt">createdAt</a></code> | <code>string</code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.amplifygen3IntegrationConfiguration.Amplifygen3IntegrationConfiguration.property.environmentVariables">environmentVariables</a></code> | <code><a href="#@cdktn/provider-awscc.amplifygen3IntegrationConfiguration.Amplifygen3IntegrationConfigurationEnvironmentVariablesList">Amplifygen3IntegrationConfigurationEnvironmentVariablesList</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.amplifygen3IntegrationConfiguration.Amplifygen3IntegrationConfiguration.property.id">id</a></code> | <code>string</code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.amplifygen3IntegrationConfiguration.Amplifygen3IntegrationConfiguration.property.integrationArn">integrationArn</a></code> | <code>string</code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.amplifygen3IntegrationConfiguration.Amplifygen3IntegrationConfiguration.property.resourceConfiguration">resourceConfiguration</a></code> | <code><a href="#@cdktn/provider-awscc.amplifygen3IntegrationConfiguration.Amplifygen3IntegrationConfigurationResourceConfigurationOutputReference">Amplifygen3IntegrationConfigurationResourceConfigurationOutputReference</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.amplifygen3IntegrationConfiguration.Amplifygen3IntegrationConfiguration.property.tags">tags</a></code> | <code><a href="#@cdktn/provider-awscc.amplifygen3IntegrationConfiguration.Amplifygen3IntegrationConfigurationTagsList">Amplifygen3IntegrationConfigurationTagsList</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.amplifygen3IntegrationConfiguration.Amplifygen3IntegrationConfiguration.property.environmentVariablesInput">environmentVariablesInput</a></code> | <code>cdktn.IResolvable \| <a href="#@cdktn/provider-awscc.amplifygen3IntegrationConfiguration.Amplifygen3IntegrationConfigurationEnvironmentVariables">Amplifygen3IntegrationConfigurationEnvironmentVariables</a>[]</code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.amplifygen3IntegrationConfiguration.Amplifygen3IntegrationConfiguration.property.integrationNameInput">integrationNameInput</a></code> | <code>string</code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.amplifygen3IntegrationConfiguration.Amplifygen3IntegrationConfiguration.property.integrationTypeIdInput">integrationTypeIdInput</a></code> | <code>string</code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.amplifygen3IntegrationConfiguration.Amplifygen3IntegrationConfiguration.property.resourceConfigurationInput">resourceConfigurationInput</a></code> | <code>cdktn.IResolvable \| <a href="#@cdktn/provider-awscc.amplifygen3IntegrationConfiguration.Amplifygen3IntegrationConfigurationResourceConfiguration">Amplifygen3IntegrationConfigurationResourceConfiguration</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.amplifygen3IntegrationConfiguration.Amplifygen3IntegrationConfiguration.property.tagsInput">tagsInput</a></code> | <code>cdktn.IResolvable \| <a href="#@cdktn/provider-awscc.amplifygen3IntegrationConfiguration.Amplifygen3IntegrationConfigurationTags">Amplifygen3IntegrationConfigurationTags</a>[]</code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.amplifygen3IntegrationConfiguration.Amplifygen3IntegrationConfiguration.property.integrationName">integrationName</a></code> | <code>string</code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.amplifygen3IntegrationConfiguration.Amplifygen3IntegrationConfiguration.property.integrationTypeId">integrationTypeId</a></code> | <code>string</code> | *No description.* |

---

##### `node`<sup>Required</sup> <a name="node" id="@cdktn/provider-awscc.amplifygen3IntegrationConfiguration.Amplifygen3IntegrationConfiguration.property.node"></a>

```typescript
public readonly node: Node;
```

- *Type:* constructs.Node

The tree node.

---

##### `cdktfStack`<sup>Required</sup> <a name="cdktfStack" id="@cdktn/provider-awscc.amplifygen3IntegrationConfiguration.Amplifygen3IntegrationConfiguration.property.cdktfStack"></a>

```typescript
public readonly cdktfStack: TerraformStack;
```

- *Type:* cdktn.TerraformStack

---

##### `fqn`<sup>Required</sup> <a name="fqn" id="@cdktn/provider-awscc.amplifygen3IntegrationConfiguration.Amplifygen3IntegrationConfiguration.property.fqn"></a>

```typescript
public readonly fqn: string;
```

- *Type:* string

---

##### `friendlyUniqueId`<sup>Required</sup> <a name="friendlyUniqueId" id="@cdktn/provider-awscc.amplifygen3IntegrationConfiguration.Amplifygen3IntegrationConfiguration.property.friendlyUniqueId"></a>

```typescript
public readonly friendlyUniqueId: string;
```

- *Type:* string

---

##### `terraformMetaArguments`<sup>Required</sup> <a name="terraformMetaArguments" id="@cdktn/provider-awscc.amplifygen3IntegrationConfiguration.Amplifygen3IntegrationConfiguration.property.terraformMetaArguments"></a>

```typescript
public readonly terraformMetaArguments: {[ key: string ]: any};
```

- *Type:* {[ key: string ]: any}

---

##### `terraformResourceType`<sup>Required</sup> <a name="terraformResourceType" id="@cdktn/provider-awscc.amplifygen3IntegrationConfiguration.Amplifygen3IntegrationConfiguration.property.terraformResourceType"></a>

```typescript
public readonly terraformResourceType: string;
```

- *Type:* string

---

##### `terraformGeneratorMetadata`<sup>Optional</sup> <a name="terraformGeneratorMetadata" id="@cdktn/provider-awscc.amplifygen3IntegrationConfiguration.Amplifygen3IntegrationConfiguration.property.terraformGeneratorMetadata"></a>

```typescript
public readonly terraformGeneratorMetadata: TerraformProviderGeneratorMetadata;
```

- *Type:* cdktn.TerraformProviderGeneratorMetadata

---

##### `connection`<sup>Optional</sup> <a name="connection" id="@cdktn/provider-awscc.amplifygen3IntegrationConfiguration.Amplifygen3IntegrationConfiguration.property.connection"></a>

```typescript
public readonly connection: SSHProvisionerConnection | WinrmProvisionerConnection;
```

- *Type:* cdktn.SSHProvisionerConnection | cdktn.WinrmProvisionerConnection

---

##### `count`<sup>Optional</sup> <a name="count" id="@cdktn/provider-awscc.amplifygen3IntegrationConfiguration.Amplifygen3IntegrationConfiguration.property.count"></a>

```typescript
public readonly count: number | TerraformCount;
```

- *Type:* number | cdktn.TerraformCount

---

##### `dependsOn`<sup>Optional</sup> <a name="dependsOn" id="@cdktn/provider-awscc.amplifygen3IntegrationConfiguration.Amplifygen3IntegrationConfiguration.property.dependsOn"></a>

```typescript
public readonly dependsOn: string[];
```

- *Type:* string[]

---

##### `forEach`<sup>Optional</sup> <a name="forEach" id="@cdktn/provider-awscc.amplifygen3IntegrationConfiguration.Amplifygen3IntegrationConfiguration.property.forEach"></a>

```typescript
public readonly forEach: ITerraformIterator;
```

- *Type:* cdktn.ITerraformIterator

---

##### `lifecycle`<sup>Optional</sup> <a name="lifecycle" id="@cdktn/provider-awscc.amplifygen3IntegrationConfiguration.Amplifygen3IntegrationConfiguration.property.lifecycle"></a>

```typescript
public readonly lifecycle: TerraformResourceLifecycle;
```

- *Type:* cdktn.TerraformResourceLifecycle

---

##### `provider`<sup>Optional</sup> <a name="provider" id="@cdktn/provider-awscc.amplifygen3IntegrationConfiguration.Amplifygen3IntegrationConfiguration.property.provider"></a>

```typescript
public readonly provider: TerraformProvider;
```

- *Type:* cdktn.TerraformProvider

---

##### `provisioners`<sup>Optional</sup> <a name="provisioners" id="@cdktn/provider-awscc.amplifygen3IntegrationConfiguration.Amplifygen3IntegrationConfiguration.property.provisioners"></a>

```typescript
public readonly provisioners: (FileProvisioner | LocalExecProvisioner | RemoteExecProvisioner)[];
```

- *Type:* cdktn.FileProvisioner | cdktn.LocalExecProvisioner | cdktn.RemoteExecProvisioner[]

---

##### `createdAt`<sup>Required</sup> <a name="createdAt" id="@cdktn/provider-awscc.amplifygen3IntegrationConfiguration.Amplifygen3IntegrationConfiguration.property.createdAt"></a>

```typescript
public readonly createdAt: string;
```

- *Type:* string

---

##### `environmentVariables`<sup>Required</sup> <a name="environmentVariables" id="@cdktn/provider-awscc.amplifygen3IntegrationConfiguration.Amplifygen3IntegrationConfiguration.property.environmentVariables"></a>

```typescript
public readonly environmentVariables: Amplifygen3IntegrationConfigurationEnvironmentVariablesList;
```

- *Type:* <a href="#@cdktn/provider-awscc.amplifygen3IntegrationConfiguration.Amplifygen3IntegrationConfigurationEnvironmentVariablesList">Amplifygen3IntegrationConfigurationEnvironmentVariablesList</a>

---

##### `id`<sup>Required</sup> <a name="id" id="@cdktn/provider-awscc.amplifygen3IntegrationConfiguration.Amplifygen3IntegrationConfiguration.property.id"></a>

```typescript
public readonly id: string;
```

- *Type:* string

---

##### `integrationArn`<sup>Required</sup> <a name="integrationArn" id="@cdktn/provider-awscc.amplifygen3IntegrationConfiguration.Amplifygen3IntegrationConfiguration.property.integrationArn"></a>

```typescript
public readonly integrationArn: string;
```

- *Type:* string

---

##### `resourceConfiguration`<sup>Required</sup> <a name="resourceConfiguration" id="@cdktn/provider-awscc.amplifygen3IntegrationConfiguration.Amplifygen3IntegrationConfiguration.property.resourceConfiguration"></a>

```typescript
public readonly resourceConfiguration: Amplifygen3IntegrationConfigurationResourceConfigurationOutputReference;
```

- *Type:* <a href="#@cdktn/provider-awscc.amplifygen3IntegrationConfiguration.Amplifygen3IntegrationConfigurationResourceConfigurationOutputReference">Amplifygen3IntegrationConfigurationResourceConfigurationOutputReference</a>

---

##### `tags`<sup>Required</sup> <a name="tags" id="@cdktn/provider-awscc.amplifygen3IntegrationConfiguration.Amplifygen3IntegrationConfiguration.property.tags"></a>

```typescript
public readonly tags: Amplifygen3IntegrationConfigurationTagsList;
```

- *Type:* <a href="#@cdktn/provider-awscc.amplifygen3IntegrationConfiguration.Amplifygen3IntegrationConfigurationTagsList">Amplifygen3IntegrationConfigurationTagsList</a>

---

##### `environmentVariablesInput`<sup>Optional</sup> <a name="environmentVariablesInput" id="@cdktn/provider-awscc.amplifygen3IntegrationConfiguration.Amplifygen3IntegrationConfiguration.property.environmentVariablesInput"></a>

```typescript
public readonly environmentVariablesInput: IResolvable | Amplifygen3IntegrationConfigurationEnvironmentVariables[];
```

- *Type:* cdktn.IResolvable | <a href="#@cdktn/provider-awscc.amplifygen3IntegrationConfiguration.Amplifygen3IntegrationConfigurationEnvironmentVariables">Amplifygen3IntegrationConfigurationEnvironmentVariables</a>[]

---

##### `integrationNameInput`<sup>Optional</sup> <a name="integrationNameInput" id="@cdktn/provider-awscc.amplifygen3IntegrationConfiguration.Amplifygen3IntegrationConfiguration.property.integrationNameInput"></a>

```typescript
public readonly integrationNameInput: string;
```

- *Type:* string

---

##### `integrationTypeIdInput`<sup>Optional</sup> <a name="integrationTypeIdInput" id="@cdktn/provider-awscc.amplifygen3IntegrationConfiguration.Amplifygen3IntegrationConfiguration.property.integrationTypeIdInput"></a>

```typescript
public readonly integrationTypeIdInput: string;
```

- *Type:* string

---

##### `resourceConfigurationInput`<sup>Optional</sup> <a name="resourceConfigurationInput" id="@cdktn/provider-awscc.amplifygen3IntegrationConfiguration.Amplifygen3IntegrationConfiguration.property.resourceConfigurationInput"></a>

```typescript
public readonly resourceConfigurationInput: IResolvable | Amplifygen3IntegrationConfigurationResourceConfiguration;
```

- *Type:* cdktn.IResolvable | <a href="#@cdktn/provider-awscc.amplifygen3IntegrationConfiguration.Amplifygen3IntegrationConfigurationResourceConfiguration">Amplifygen3IntegrationConfigurationResourceConfiguration</a>

---

##### `tagsInput`<sup>Optional</sup> <a name="tagsInput" id="@cdktn/provider-awscc.amplifygen3IntegrationConfiguration.Amplifygen3IntegrationConfiguration.property.tagsInput"></a>

```typescript
public readonly tagsInput: IResolvable | Amplifygen3IntegrationConfigurationTags[];
```

- *Type:* cdktn.IResolvable | <a href="#@cdktn/provider-awscc.amplifygen3IntegrationConfiguration.Amplifygen3IntegrationConfigurationTags">Amplifygen3IntegrationConfigurationTags</a>[]

---

##### `integrationName`<sup>Required</sup> <a name="integrationName" id="@cdktn/provider-awscc.amplifygen3IntegrationConfiguration.Amplifygen3IntegrationConfiguration.property.integrationName"></a>

```typescript
public readonly integrationName: string;
```

- *Type:* string

---

##### `integrationTypeId`<sup>Required</sup> <a name="integrationTypeId" id="@cdktn/provider-awscc.amplifygen3IntegrationConfiguration.Amplifygen3IntegrationConfiguration.property.integrationTypeId"></a>

```typescript
public readonly integrationTypeId: string;
```

- *Type:* string

---

#### Constants <a name="Constants" id="Constants"></a>

| **Name** | **Type** | **Description** |
| --- | --- | --- |
| <code><a href="#@cdktn/provider-awscc.amplifygen3IntegrationConfiguration.Amplifygen3IntegrationConfiguration.property.tfResourceType">tfResourceType</a></code> | <code>string</code> | *No description.* |

---

##### `tfResourceType`<sup>Required</sup> <a name="tfResourceType" id="@cdktn/provider-awscc.amplifygen3IntegrationConfiguration.Amplifygen3IntegrationConfiguration.property.tfResourceType"></a>

```typescript
public readonly tfResourceType: string;
```

- *Type:* string

---

## Structs <a name="Structs" id="Structs"></a>

### Amplifygen3IntegrationConfigurationConfig <a name="Amplifygen3IntegrationConfigurationConfig" id="@cdktn/provider-awscc.amplifygen3IntegrationConfiguration.Amplifygen3IntegrationConfigurationConfig"></a>

#### Initializer <a name="Initializer" id="@cdktn/provider-awscc.amplifygen3IntegrationConfiguration.Amplifygen3IntegrationConfigurationConfig.Initializer"></a>

```typescript
import { amplifygen3IntegrationConfiguration } from '@cdktn/provider-awscc'

const amplifygen3IntegrationConfigurationConfig: amplifygen3IntegrationConfiguration.Amplifygen3IntegrationConfigurationConfig = { ... }
```

#### Properties <a name="Properties" id="Properties"></a>

| **Name** | **Type** | **Description** |
| --- | --- | --- |
| <code><a href="#@cdktn/provider-awscc.amplifygen3IntegrationConfiguration.Amplifygen3IntegrationConfigurationConfig.property.connection">connection</a></code> | <code>cdktn.SSHProvisionerConnection \| cdktn.WinrmProvisionerConnection</code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.amplifygen3IntegrationConfiguration.Amplifygen3IntegrationConfigurationConfig.property.count">count</a></code> | <code>number \| cdktn.TerraformCount</code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.amplifygen3IntegrationConfiguration.Amplifygen3IntegrationConfigurationConfig.property.dependsOn">dependsOn</a></code> | <code>cdktn.ITerraformDependable[]</code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.amplifygen3IntegrationConfiguration.Amplifygen3IntegrationConfigurationConfig.property.forEach">forEach</a></code> | <code>cdktn.ITerraformIterator</code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.amplifygen3IntegrationConfiguration.Amplifygen3IntegrationConfigurationConfig.property.lifecycle">lifecycle</a></code> | <code>cdktn.TerraformResourceLifecycle</code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.amplifygen3IntegrationConfiguration.Amplifygen3IntegrationConfigurationConfig.property.provider">provider</a></code> | <code>cdktn.TerraformProvider</code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.amplifygen3IntegrationConfiguration.Amplifygen3IntegrationConfigurationConfig.property.provisioners">provisioners</a></code> | <code>cdktn.FileProvisioner \| cdktn.LocalExecProvisioner \| cdktn.RemoteExecProvisioner[]</code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.amplifygen3IntegrationConfiguration.Amplifygen3IntegrationConfigurationConfig.property.integrationName">integrationName</a></code> | <code>string</code> | The name of the integration configuration. The name must be unique within the account and Region. |
| <code><a href="#@cdktn/provider-awscc.amplifygen3IntegrationConfiguration.Amplifygen3IntegrationConfigurationConfig.property.integrationTypeId">integrationTypeId</a></code> | <code>string</code> | The integration type, from the catalog that ListIntegrationTypes returns: aws:s3:bucket, aws:dsql:cluster, aws:bedrock:model or custom. |
| <code><a href="#@cdktn/provider-awscc.amplifygen3IntegrationConfiguration.Amplifygen3IntegrationConfigurationConfig.property.environmentVariables">environmentVariables</a></code> | <code>cdktn.IResolvable \| <a href="#@cdktn/provider-awscc.amplifygen3IntegrationConfiguration.Amplifygen3IntegrationConfigurationEnvironmentVariables">Amplifygen3IntegrationConfigurationEnvironmentVariables</a>[]</code> | The environment variables the integration provides to connected apps. |
| <code><a href="#@cdktn/provider-awscc.amplifygen3IntegrationConfiguration.Amplifygen3IntegrationConfigurationConfig.property.resourceConfiguration">resourceConfiguration</a></code> | <code><a href="#@cdktn/provider-awscc.amplifygen3IntegrationConfiguration.Amplifygen3IntegrationConfigurationResourceConfiguration">Amplifygen3IntegrationConfigurationResourceConfiguration</a></code> | The resource the integration targets. |
| <code><a href="#@cdktn/provider-awscc.amplifygen3IntegrationConfiguration.Amplifygen3IntegrationConfigurationConfig.property.tags">tags</a></code> | <code>cdktn.IResolvable \| <a href="#@cdktn/provider-awscc.amplifygen3IntegrationConfiguration.Amplifygen3IntegrationConfigurationTags">Amplifygen3IntegrationConfigurationTags</a>[]</code> | The tags to apply to the integration configuration. |

---

##### `connection`<sup>Optional</sup> <a name="connection" id="@cdktn/provider-awscc.amplifygen3IntegrationConfiguration.Amplifygen3IntegrationConfigurationConfig.property.connection"></a>

```typescript
public readonly connection: SSHProvisionerConnection | WinrmProvisionerConnection;
```

- *Type:* cdktn.SSHProvisionerConnection | cdktn.WinrmProvisionerConnection

---

##### `count`<sup>Optional</sup> <a name="count" id="@cdktn/provider-awscc.amplifygen3IntegrationConfiguration.Amplifygen3IntegrationConfigurationConfig.property.count"></a>

```typescript
public readonly count: number | TerraformCount;
```

- *Type:* number | cdktn.TerraformCount

---

##### `dependsOn`<sup>Optional</sup> <a name="dependsOn" id="@cdktn/provider-awscc.amplifygen3IntegrationConfiguration.Amplifygen3IntegrationConfigurationConfig.property.dependsOn"></a>

```typescript
public readonly dependsOn: ITerraformDependable[];
```

- *Type:* cdktn.ITerraformDependable[]

---

##### `forEach`<sup>Optional</sup> <a name="forEach" id="@cdktn/provider-awscc.amplifygen3IntegrationConfiguration.Amplifygen3IntegrationConfigurationConfig.property.forEach"></a>

```typescript
public readonly forEach: ITerraformIterator;
```

- *Type:* cdktn.ITerraformIterator

---

##### `lifecycle`<sup>Optional</sup> <a name="lifecycle" id="@cdktn/provider-awscc.amplifygen3IntegrationConfiguration.Amplifygen3IntegrationConfigurationConfig.property.lifecycle"></a>

```typescript
public readonly lifecycle: TerraformResourceLifecycle;
```

- *Type:* cdktn.TerraformResourceLifecycle

---

##### `provider`<sup>Optional</sup> <a name="provider" id="@cdktn/provider-awscc.amplifygen3IntegrationConfiguration.Amplifygen3IntegrationConfigurationConfig.property.provider"></a>

```typescript
public readonly provider: TerraformProvider;
```

- *Type:* cdktn.TerraformProvider

---

##### `provisioners`<sup>Optional</sup> <a name="provisioners" id="@cdktn/provider-awscc.amplifygen3IntegrationConfiguration.Amplifygen3IntegrationConfigurationConfig.property.provisioners"></a>

```typescript
public readonly provisioners: (FileProvisioner | LocalExecProvisioner | RemoteExecProvisioner)[];
```

- *Type:* cdktn.FileProvisioner | cdktn.LocalExecProvisioner | cdktn.RemoteExecProvisioner[]

---

##### `integrationName`<sup>Required</sup> <a name="integrationName" id="@cdktn/provider-awscc.amplifygen3IntegrationConfiguration.Amplifygen3IntegrationConfigurationConfig.property.integrationName"></a>

```typescript
public readonly integrationName: string;
```

- *Type:* string

The name of the integration configuration. The name must be unique within the account and Region.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/awscc/1.112.0/docs/resources/amplifygen3_integration_configuration#integration_name | Amplifygen3IntegrationConfiguration#integration_name}

---

##### `integrationTypeId`<sup>Required</sup> <a name="integrationTypeId" id="@cdktn/provider-awscc.amplifygen3IntegrationConfiguration.Amplifygen3IntegrationConfigurationConfig.property.integrationTypeId"></a>

```typescript
public readonly integrationTypeId: string;
```

- *Type:* string

The integration type, from the catalog that ListIntegrationTypes returns: aws:s3:bucket, aws:dsql:cluster, aws:bedrock:model or custom.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/awscc/1.112.0/docs/resources/amplifygen3_integration_configuration#integration_type_id | Amplifygen3IntegrationConfiguration#integration_type_id}

---

##### `environmentVariables`<sup>Optional</sup> <a name="environmentVariables" id="@cdktn/provider-awscc.amplifygen3IntegrationConfiguration.Amplifygen3IntegrationConfigurationConfig.property.environmentVariables"></a>

```typescript
public readonly environmentVariables: IResolvable | Amplifygen3IntegrationConfigurationEnvironmentVariables[];
```

- *Type:* cdktn.IResolvable | <a href="#@cdktn/provider-awscc.amplifygen3IntegrationConfiguration.Amplifygen3IntegrationConfigurationEnvironmentVariables">Amplifygen3IntegrationConfigurationEnvironmentVariables</a>[]

The environment variables the integration provides to connected apps.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/awscc/1.112.0/docs/resources/amplifygen3_integration_configuration#environment_variables | Amplifygen3IntegrationConfiguration#environment_variables}

---

##### `resourceConfiguration`<sup>Optional</sup> <a name="resourceConfiguration" id="@cdktn/provider-awscc.amplifygen3IntegrationConfiguration.Amplifygen3IntegrationConfigurationConfig.property.resourceConfiguration"></a>

```typescript
public readonly resourceConfiguration: Amplifygen3IntegrationConfigurationResourceConfiguration;
```

- *Type:* <a href="#@cdktn/provider-awscc.amplifygen3IntegrationConfiguration.Amplifygen3IntegrationConfigurationResourceConfiguration">Amplifygen3IntegrationConfigurationResourceConfiguration</a>

The resource the integration targets.

The Amazon S3, Aurora DSQL and custom targets cannot be changed after creation; the Amazon Bedrock target can.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/awscc/1.112.0/docs/resources/amplifygen3_integration_configuration#resource_configuration | Amplifygen3IntegrationConfiguration#resource_configuration}

---

##### `tags`<sup>Optional</sup> <a name="tags" id="@cdktn/provider-awscc.amplifygen3IntegrationConfiguration.Amplifygen3IntegrationConfigurationConfig.property.tags"></a>

```typescript
public readonly tags: IResolvable | Amplifygen3IntegrationConfigurationTags[];
```

- *Type:* cdktn.IResolvable | <a href="#@cdktn/provider-awscc.amplifygen3IntegrationConfiguration.Amplifygen3IntegrationConfigurationTags">Amplifygen3IntegrationConfigurationTags</a>[]

The tags to apply to the integration configuration.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/awscc/1.112.0/docs/resources/amplifygen3_integration_configuration#tags | Amplifygen3IntegrationConfiguration#tags}

---

### Amplifygen3IntegrationConfigurationEnvironmentVariables <a name="Amplifygen3IntegrationConfigurationEnvironmentVariables" id="@cdktn/provider-awscc.amplifygen3IntegrationConfiguration.Amplifygen3IntegrationConfigurationEnvironmentVariables"></a>

#### Initializer <a name="Initializer" id="@cdktn/provider-awscc.amplifygen3IntegrationConfiguration.Amplifygen3IntegrationConfigurationEnvironmentVariables.Initializer"></a>

```typescript
import { amplifygen3IntegrationConfiguration } from '@cdktn/provider-awscc'

const amplifygen3IntegrationConfigurationEnvironmentVariables: amplifygen3IntegrationConfiguration.Amplifygen3IntegrationConfigurationEnvironmentVariables = { ... }
```

#### Properties <a name="Properties" id="Properties"></a>

| **Name** | **Type** | **Description** |
| --- | --- | --- |
| <code><a href="#@cdktn/provider-awscc.amplifygen3IntegrationConfiguration.Amplifygen3IntegrationConfigurationEnvironmentVariables.property.key">key</a></code> | <code>string</code> | The name of a variable the integration type provides. |
| <code><a href="#@cdktn/provider-awscc.amplifygen3IntegrationConfiguration.Amplifygen3IntegrationConfigurationEnvironmentVariables.property.keyOverride">keyOverride</a></code> | <code>string</code> | The name that connected apps see the variable as, in place of Key. |
| <code><a href="#@cdktn/provider-awscc.amplifygen3IntegrationConfiguration.Amplifygen3IntegrationConfigurationEnvironmentVariables.property.type">type</a></code> | <code>string</code> | Whether a custom integration's variable value is plaintext or sensitive. |
| <code><a href="#@cdktn/provider-awscc.amplifygen3IntegrationConfiguration.Amplifygen3IntegrationConfigurationEnvironmentVariables.property.value">value</a></code> | <code>string</code> | The value of a custom integration's variable. |

---

##### `key`<sup>Optional</sup> <a name="key" id="@cdktn/provider-awscc.amplifygen3IntegrationConfiguration.Amplifygen3IntegrationConfigurationEnvironmentVariables.property.key"></a>

```typescript
public readonly key: string;
```

- *Type:* string

The name of a variable the integration type provides.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/awscc/1.112.0/docs/resources/amplifygen3_integration_configuration#key | Amplifygen3IntegrationConfiguration#key}

---

##### `keyOverride`<sup>Optional</sup> <a name="keyOverride" id="@cdktn/provider-awscc.amplifygen3IntegrationConfiguration.Amplifygen3IntegrationConfigurationEnvironmentVariables.property.keyOverride"></a>

```typescript
public readonly keyOverride: string;
```

- *Type:* string

The name that connected apps see the variable as, in place of Key.

Must differ from Key. Required for integration types other than custom.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/awscc/1.112.0/docs/resources/amplifygen3_integration_configuration#key_override | Amplifygen3IntegrationConfiguration#key_override}

---

##### `type`<sup>Optional</sup> <a name="type" id="@cdktn/provider-awscc.amplifygen3IntegrationConfiguration.Amplifygen3IntegrationConfigurationEnvironmentVariables.property.type"></a>

```typescript
public readonly type: string;
```

- *Type:* string

Whether a custom integration's variable value is plaintext or sensitive.

Required for custom integrations and can't be changed for an existing Key. Not allowed for other integration types.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/awscc/1.112.0/docs/resources/amplifygen3_integration_configuration#type | Amplifygen3IntegrationConfiguration#type}

---

##### `value`<sup>Optional</sup> <a name="value" id="@cdktn/provider-awscc.amplifygen3IntegrationConfiguration.Amplifygen3IntegrationConfigurationEnvironmentVariables.property.value"></a>

```typescript
public readonly value: string;
```

- *Type:* string

The value of a custom integration's variable.

Write-only. CloudFormation can't detect drift on it. Not allowed for other integration types.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/awscc/1.112.0/docs/resources/amplifygen3_integration_configuration#value | Amplifygen3IntegrationConfiguration#value}

---

### Amplifygen3IntegrationConfigurationResourceConfiguration <a name="Amplifygen3IntegrationConfigurationResourceConfiguration" id="@cdktn/provider-awscc.amplifygen3IntegrationConfiguration.Amplifygen3IntegrationConfigurationResourceConfiguration"></a>

#### Initializer <a name="Initializer" id="@cdktn/provider-awscc.amplifygen3IntegrationConfiguration.Amplifygen3IntegrationConfigurationResourceConfiguration.Initializer"></a>

```typescript
import { amplifygen3IntegrationConfiguration } from '@cdktn/provider-awscc'

const amplifygen3IntegrationConfigurationResourceConfiguration: amplifygen3IntegrationConfiguration.Amplifygen3IntegrationConfigurationResourceConfiguration = { ... }
```

#### Properties <a name="Properties" id="Properties"></a>

| **Name** | **Type** | **Description** |
| --- | --- | --- |
| <code><a href="#@cdktn/provider-awscc.amplifygen3IntegrationConfiguration.Amplifygen3IntegrationConfigurationResourceConfiguration.property.bedrock">bedrock</a></code> | <code><a href="#@cdktn/provider-awscc.amplifygen3IntegrationConfiguration.Amplifygen3IntegrationConfigurationResourceConfigurationBedrock">Amplifygen3IntegrationConfigurationResourceConfigurationBedrock</a></code> | An Amazon Bedrock model. Use with integration type aws:bedrock:model. |
| <code><a href="#@cdktn/provider-awscc.amplifygen3IntegrationConfiguration.Amplifygen3IntegrationConfigurationResourceConfiguration.property.custom">custom</a></code> | <code><a href="#@cdktn/provider-awscc.amplifygen3IntegrationConfiguration.Amplifygen3IntegrationConfigurationResourceConfigurationCustom">Amplifygen3IntegrationConfigurationResourceConfigurationCustom</a></code> | A custom resource. Use with integration type custom. |
| <code><a href="#@cdktn/provider-awscc.amplifygen3IntegrationConfiguration.Amplifygen3IntegrationConfigurationResourceConfiguration.property.dsql">dsql</a></code> | <code><a href="#@cdktn/provider-awscc.amplifygen3IntegrationConfiguration.Amplifygen3IntegrationConfigurationResourceConfigurationDsql">Amplifygen3IntegrationConfigurationResourceConfigurationDsql</a></code> | An Aurora DSQL cluster. Use with integration type aws:dsql:cluster. |
| <code><a href="#@cdktn/provider-awscc.amplifygen3IntegrationConfiguration.Amplifygen3IntegrationConfigurationResourceConfiguration.property.s3">s3</a></code> | <code><a href="#@cdktn/provider-awscc.amplifygen3IntegrationConfiguration.Amplifygen3IntegrationConfigurationResourceConfigurationS3">Amplifygen3IntegrationConfigurationResourceConfigurationS3</a></code> | An Amazon S3 bucket. Use with integration type aws:s3:bucket. |

---

##### `bedrock`<sup>Optional</sup> <a name="bedrock" id="@cdktn/provider-awscc.amplifygen3IntegrationConfiguration.Amplifygen3IntegrationConfigurationResourceConfiguration.property.bedrock"></a>

```typescript
public readonly bedrock: Amplifygen3IntegrationConfigurationResourceConfigurationBedrock;
```

- *Type:* <a href="#@cdktn/provider-awscc.amplifygen3IntegrationConfiguration.Amplifygen3IntegrationConfigurationResourceConfigurationBedrock">Amplifygen3IntegrationConfigurationResourceConfigurationBedrock</a>

An Amazon Bedrock model. Use with integration type aws:bedrock:model.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/awscc/1.112.0/docs/resources/amplifygen3_integration_configuration#bedrock | Amplifygen3IntegrationConfiguration#bedrock}

---

##### `custom`<sup>Optional</sup> <a name="custom" id="@cdktn/provider-awscc.amplifygen3IntegrationConfiguration.Amplifygen3IntegrationConfigurationResourceConfiguration.property.custom"></a>

```typescript
public readonly custom: Amplifygen3IntegrationConfigurationResourceConfigurationCustom;
```

- *Type:* <a href="#@cdktn/provider-awscc.amplifygen3IntegrationConfiguration.Amplifygen3IntegrationConfigurationResourceConfigurationCustom">Amplifygen3IntegrationConfigurationResourceConfigurationCustom</a>

A custom resource. Use with integration type custom.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/awscc/1.112.0/docs/resources/amplifygen3_integration_configuration#custom | Amplifygen3IntegrationConfiguration#custom}

---

##### `dsql`<sup>Optional</sup> <a name="dsql" id="@cdktn/provider-awscc.amplifygen3IntegrationConfiguration.Amplifygen3IntegrationConfigurationResourceConfiguration.property.dsql"></a>

```typescript
public readonly dsql: Amplifygen3IntegrationConfigurationResourceConfigurationDsql;
```

- *Type:* <a href="#@cdktn/provider-awscc.amplifygen3IntegrationConfiguration.Amplifygen3IntegrationConfigurationResourceConfigurationDsql">Amplifygen3IntegrationConfigurationResourceConfigurationDsql</a>

An Aurora DSQL cluster. Use with integration type aws:dsql:cluster.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/awscc/1.112.0/docs/resources/amplifygen3_integration_configuration#dsql | Amplifygen3IntegrationConfiguration#dsql}

---

##### `s3`<sup>Optional</sup> <a name="s3" id="@cdktn/provider-awscc.amplifygen3IntegrationConfiguration.Amplifygen3IntegrationConfigurationResourceConfiguration.property.s3"></a>

```typescript
public readonly s3: Amplifygen3IntegrationConfigurationResourceConfigurationS3;
```

- *Type:* <a href="#@cdktn/provider-awscc.amplifygen3IntegrationConfiguration.Amplifygen3IntegrationConfigurationResourceConfigurationS3">Amplifygen3IntegrationConfigurationResourceConfigurationS3</a>

An Amazon S3 bucket. Use with integration type aws:s3:bucket.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/awscc/1.112.0/docs/resources/amplifygen3_integration_configuration#s3 | Amplifygen3IntegrationConfiguration#s3}

---

### Amplifygen3IntegrationConfigurationResourceConfigurationBedrock <a name="Amplifygen3IntegrationConfigurationResourceConfigurationBedrock" id="@cdktn/provider-awscc.amplifygen3IntegrationConfiguration.Amplifygen3IntegrationConfigurationResourceConfigurationBedrock"></a>

#### Initializer <a name="Initializer" id="@cdktn/provider-awscc.amplifygen3IntegrationConfiguration.Amplifygen3IntegrationConfigurationResourceConfigurationBedrock.Initializer"></a>

```typescript
import { amplifygen3IntegrationConfiguration } from '@cdktn/provider-awscc'

const amplifygen3IntegrationConfigurationResourceConfigurationBedrock: amplifygen3IntegrationConfiguration.Amplifygen3IntegrationConfigurationResourceConfigurationBedrock = { ... }
```

#### Properties <a name="Properties" id="Properties"></a>

| **Name** | **Type** | **Description** |
| --- | --- | --- |
| <code><a href="#@cdktn/provider-awscc.amplifygen3IntegrationConfiguration.Amplifygen3IntegrationConfigurationResourceConfigurationBedrock.property.modelId">modelId</a></code> | <code>string</code> | The ID of the foundation model or system-defined inference profile. |
| <code><a href="#@cdktn/provider-awscc.amplifygen3IntegrationConfiguration.Amplifygen3IntegrationConfigurationResourceConfigurationBedrock.property.regionName">regionName</a></code> | <code>string</code> | The Region that apps invoke Amazon Bedrock in. |

---

##### `modelId`<sup>Optional</sup> <a name="modelId" id="@cdktn/provider-awscc.amplifygen3IntegrationConfiguration.Amplifygen3IntegrationConfigurationResourceConfigurationBedrock.property.modelId"></a>

```typescript
public readonly modelId: string;
```

- *Type:* string

The ID of the foundation model or system-defined inference profile.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/awscc/1.112.0/docs/resources/amplifygen3_integration_configuration#model_id | Amplifygen3IntegrationConfiguration#model_id}

---

##### `regionName`<sup>Optional</sup> <a name="regionName" id="@cdktn/provider-awscc.amplifygen3IntegrationConfiguration.Amplifygen3IntegrationConfigurationResourceConfigurationBedrock.property.regionName"></a>

```typescript
public readonly regionName: string;
```

- *Type:* string

The Region that apps invoke Amazon Bedrock in.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/awscc/1.112.0/docs/resources/amplifygen3_integration_configuration#region_name | Amplifygen3IntegrationConfiguration#region_name}

---

### Amplifygen3IntegrationConfigurationResourceConfigurationCustom <a name="Amplifygen3IntegrationConfigurationResourceConfigurationCustom" id="@cdktn/provider-awscc.amplifygen3IntegrationConfiguration.Amplifygen3IntegrationConfigurationResourceConfigurationCustom"></a>

#### Initializer <a name="Initializer" id="@cdktn/provider-awscc.amplifygen3IntegrationConfiguration.Amplifygen3IntegrationConfigurationResourceConfigurationCustom.Initializer"></a>

```typescript
import { amplifygen3IntegrationConfiguration } from '@cdktn/provider-awscc'

const amplifygen3IntegrationConfigurationResourceConfigurationCustom: amplifygen3IntegrationConfiguration.Amplifygen3IntegrationConfigurationResourceConfigurationCustom = { ... }
```

#### Properties <a name="Properties" id="Properties"></a>

| **Name** | **Type** | **Description** |
| --- | --- | --- |
| <code><a href="#@cdktn/provider-awscc.amplifygen3IntegrationConfiguration.Amplifygen3IntegrationConfigurationResourceConfigurationCustom.property.resourceArn">resourceArn</a></code> | <code>string</code> | The ARN of the custom resource, when the target is ARN-addressable. |

---

##### `resourceArn`<sup>Optional</sup> <a name="resourceArn" id="@cdktn/provider-awscc.amplifygen3IntegrationConfiguration.Amplifygen3IntegrationConfigurationResourceConfigurationCustom.property.resourceArn"></a>

```typescript
public readonly resourceArn: string;
```

- *Type:* string

The ARN of the custom resource, when the target is ARN-addressable.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/awscc/1.112.0/docs/resources/amplifygen3_integration_configuration#resource_arn | Amplifygen3IntegrationConfiguration#resource_arn}

---

### Amplifygen3IntegrationConfigurationResourceConfigurationDsql <a name="Amplifygen3IntegrationConfigurationResourceConfigurationDsql" id="@cdktn/provider-awscc.amplifygen3IntegrationConfiguration.Amplifygen3IntegrationConfigurationResourceConfigurationDsql"></a>

#### Initializer <a name="Initializer" id="@cdktn/provider-awscc.amplifygen3IntegrationConfiguration.Amplifygen3IntegrationConfigurationResourceConfigurationDsql.Initializer"></a>

```typescript
import { amplifygen3IntegrationConfiguration } from '@cdktn/provider-awscc'

const amplifygen3IntegrationConfigurationResourceConfigurationDsql: amplifygen3IntegrationConfiguration.Amplifygen3IntegrationConfigurationResourceConfigurationDsql = { ... }
```

#### Properties <a name="Properties" id="Properties"></a>

| **Name** | **Type** | **Description** |
| --- | --- | --- |
| <code><a href="#@cdktn/provider-awscc.amplifygen3IntegrationConfiguration.Amplifygen3IntegrationConfigurationResourceConfigurationDsql.property.clusterArn">clusterArn</a></code> | <code>string</code> | The ARN of the Aurora DSQL cluster. |
| <code><a href="#@cdktn/provider-awscc.amplifygen3IntegrationConfiguration.Amplifygen3IntegrationConfigurationResourceConfigurationDsql.property.databaseUser">databaseUser</a></code> | <code>string</code> | The database user that apps connect as. |

---

##### `clusterArn`<sup>Optional</sup> <a name="clusterArn" id="@cdktn/provider-awscc.amplifygen3IntegrationConfiguration.Amplifygen3IntegrationConfigurationResourceConfigurationDsql.property.clusterArn"></a>

```typescript
public readonly clusterArn: string;
```

- *Type:* string

The ARN of the Aurora DSQL cluster.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/awscc/1.112.0/docs/resources/amplifygen3_integration_configuration#cluster_arn | Amplifygen3IntegrationConfiguration#cluster_arn}

---

##### `databaseUser`<sup>Optional</sup> <a name="databaseUser" id="@cdktn/provider-awscc.amplifygen3IntegrationConfiguration.Amplifygen3IntegrationConfigurationResourceConfigurationDsql.property.databaseUser"></a>

```typescript
public readonly databaseUser: string;
```

- *Type:* string

The database user that apps connect as.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/awscc/1.112.0/docs/resources/amplifygen3_integration_configuration#database_user | Amplifygen3IntegrationConfiguration#database_user}

---

### Amplifygen3IntegrationConfigurationResourceConfigurationS3 <a name="Amplifygen3IntegrationConfigurationResourceConfigurationS3" id="@cdktn/provider-awscc.amplifygen3IntegrationConfiguration.Amplifygen3IntegrationConfigurationResourceConfigurationS3"></a>

#### Initializer <a name="Initializer" id="@cdktn/provider-awscc.amplifygen3IntegrationConfiguration.Amplifygen3IntegrationConfigurationResourceConfigurationS3.Initializer"></a>

```typescript
import { amplifygen3IntegrationConfiguration } from '@cdktn/provider-awscc'

const amplifygen3IntegrationConfigurationResourceConfigurationS3: amplifygen3IntegrationConfiguration.Amplifygen3IntegrationConfigurationResourceConfigurationS3 = { ... }
```

#### Properties <a name="Properties" id="Properties"></a>

| **Name** | **Type** | **Description** |
| --- | --- | --- |
| <code><a href="#@cdktn/provider-awscc.amplifygen3IntegrationConfiguration.Amplifygen3IntegrationConfigurationResourceConfigurationS3.property.bucketArn">bucketArn</a></code> | <code>string</code> | The ARN of the Amazon S3 bucket. |

---

##### `bucketArn`<sup>Optional</sup> <a name="bucketArn" id="@cdktn/provider-awscc.amplifygen3IntegrationConfiguration.Amplifygen3IntegrationConfigurationResourceConfigurationS3.property.bucketArn"></a>

```typescript
public readonly bucketArn: string;
```

- *Type:* string

The ARN of the Amazon S3 bucket.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/awscc/1.112.0/docs/resources/amplifygen3_integration_configuration#bucket_arn | Amplifygen3IntegrationConfiguration#bucket_arn}

---

### Amplifygen3IntegrationConfigurationTags <a name="Amplifygen3IntegrationConfigurationTags" id="@cdktn/provider-awscc.amplifygen3IntegrationConfiguration.Amplifygen3IntegrationConfigurationTags"></a>

#### Initializer <a name="Initializer" id="@cdktn/provider-awscc.amplifygen3IntegrationConfiguration.Amplifygen3IntegrationConfigurationTags.Initializer"></a>

```typescript
import { amplifygen3IntegrationConfiguration } from '@cdktn/provider-awscc'

const amplifygen3IntegrationConfigurationTags: amplifygen3IntegrationConfiguration.Amplifygen3IntegrationConfigurationTags = { ... }
```

#### Properties <a name="Properties" id="Properties"></a>

| **Name** | **Type** | **Description** |
| --- | --- | --- |
| <code><a href="#@cdktn/provider-awscc.amplifygen3IntegrationConfiguration.Amplifygen3IntegrationConfigurationTags.property.key">key</a></code> | <code>string</code> | The key name of the tag. |
| <code><a href="#@cdktn/provider-awscc.amplifygen3IntegrationConfiguration.Amplifygen3IntegrationConfigurationTags.property.value">value</a></code> | <code>string</code> | The value for the tag. |

---

##### `key`<sup>Optional</sup> <a name="key" id="@cdktn/provider-awscc.amplifygen3IntegrationConfiguration.Amplifygen3IntegrationConfigurationTags.property.key"></a>

```typescript
public readonly key: string;
```

- *Type:* string

The key name of the tag.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/awscc/1.112.0/docs/resources/amplifygen3_integration_configuration#key | Amplifygen3IntegrationConfiguration#key}

---

##### `value`<sup>Optional</sup> <a name="value" id="@cdktn/provider-awscc.amplifygen3IntegrationConfiguration.Amplifygen3IntegrationConfigurationTags.property.value"></a>

```typescript
public readonly value: string;
```

- *Type:* string

The value for the tag.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/awscc/1.112.0/docs/resources/amplifygen3_integration_configuration#value | Amplifygen3IntegrationConfiguration#value}

---

## Classes <a name="Classes" id="Classes"></a>

### Amplifygen3IntegrationConfigurationEnvironmentVariablesList <a name="Amplifygen3IntegrationConfigurationEnvironmentVariablesList" id="@cdktn/provider-awscc.amplifygen3IntegrationConfiguration.Amplifygen3IntegrationConfigurationEnvironmentVariablesList"></a>

- *Implements:* cdktn.ITerraformAddressable, cdktn.IResolvable

#### Initializers <a name="Initializers" id="@cdktn/provider-awscc.amplifygen3IntegrationConfiguration.Amplifygen3IntegrationConfigurationEnvironmentVariablesList.Initializer"></a>

```typescript
import { amplifygen3IntegrationConfiguration } from '@cdktn/provider-awscc'

new amplifygen3IntegrationConfiguration.Amplifygen3IntegrationConfigurationEnvironmentVariablesList(terraformResource: IInterpolatingParent, terraformAttribute: string, wrapsSet: boolean)
```

| **Name** | **Type** | **Description** |
| --- | --- | --- |
| <code><a href="#@cdktn/provider-awscc.amplifygen3IntegrationConfiguration.Amplifygen3IntegrationConfigurationEnvironmentVariablesList.Initializer.parameter.terraformResource">terraformResource</a></code> | <code>cdktn.IInterpolatingParent</code> | The parent resource. |
| <code><a href="#@cdktn/provider-awscc.amplifygen3IntegrationConfiguration.Amplifygen3IntegrationConfigurationEnvironmentVariablesList.Initializer.parameter.terraformAttribute">terraformAttribute</a></code> | <code>string</code> | The attribute on the parent resource this class is referencing. |
| <code><a href="#@cdktn/provider-awscc.amplifygen3IntegrationConfiguration.Amplifygen3IntegrationConfigurationEnvironmentVariablesList.Initializer.parameter.wrapsSet">wrapsSet</a></code> | <code>boolean</code> | whether the list is wrapping a set (will add tolist() to be able to access an item via an index). |

---

##### `terraformResource`<sup>Required</sup> <a name="terraformResource" id="@cdktn/provider-awscc.amplifygen3IntegrationConfiguration.Amplifygen3IntegrationConfigurationEnvironmentVariablesList.Initializer.parameter.terraformResource"></a>

- *Type:* cdktn.IInterpolatingParent

The parent resource.

---

##### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-awscc.amplifygen3IntegrationConfiguration.Amplifygen3IntegrationConfigurationEnvironmentVariablesList.Initializer.parameter.terraformAttribute"></a>

- *Type:* string

The attribute on the parent resource this class is referencing.

---

##### `wrapsSet`<sup>Required</sup> <a name="wrapsSet" id="@cdktn/provider-awscc.amplifygen3IntegrationConfiguration.Amplifygen3IntegrationConfigurationEnvironmentVariablesList.Initializer.parameter.wrapsSet"></a>

- *Type:* boolean

whether the list is wrapping a set (will add tolist() to be able to access an item via an index).

---

#### Methods <a name="Methods" id="Methods"></a>

| **Name** | **Description** |
| --- | --- |
| <code><a href="#@cdktn/provider-awscc.amplifygen3IntegrationConfiguration.Amplifygen3IntegrationConfigurationEnvironmentVariablesList.allWithMapKey">allWithMapKey</a></code> | Creating an iterator for this complex list. |
| <code><a href="#@cdktn/provider-awscc.amplifygen3IntegrationConfiguration.Amplifygen3IntegrationConfigurationEnvironmentVariablesList.computeFqn">computeFqn</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.amplifygen3IntegrationConfiguration.Amplifygen3IntegrationConfigurationEnvironmentVariablesList.resolve">resolve</a></code> | Produce the Token's value at resolution time. |
| <code><a href="#@cdktn/provider-awscc.amplifygen3IntegrationConfiguration.Amplifygen3IntegrationConfigurationEnvironmentVariablesList.toString">toString</a></code> | Return a string representation of this resolvable object. |
| <code><a href="#@cdktn/provider-awscc.amplifygen3IntegrationConfiguration.Amplifygen3IntegrationConfigurationEnvironmentVariablesList.get">get</a></code> | *No description.* |

---

##### `allWithMapKey` <a name="allWithMapKey" id="@cdktn/provider-awscc.amplifygen3IntegrationConfiguration.Amplifygen3IntegrationConfigurationEnvironmentVariablesList.allWithMapKey"></a>

```typescript
public allWithMapKey(mapKeyAttributeName: string): DynamicListTerraformIterator
```

Creating an iterator for this complex list.

The list will be converted into a map with the mapKeyAttributeName as the key.

###### `mapKeyAttributeName`<sup>Required</sup> <a name="mapKeyAttributeName" id="@cdktn/provider-awscc.amplifygen3IntegrationConfiguration.Amplifygen3IntegrationConfigurationEnvironmentVariablesList.allWithMapKey.parameter.mapKeyAttributeName"></a>

- *Type:* string

---

##### `computeFqn` <a name="computeFqn" id="@cdktn/provider-awscc.amplifygen3IntegrationConfiguration.Amplifygen3IntegrationConfigurationEnvironmentVariablesList.computeFqn"></a>

```typescript
public computeFqn(): string
```

##### `resolve` <a name="resolve" id="@cdktn/provider-awscc.amplifygen3IntegrationConfiguration.Amplifygen3IntegrationConfigurationEnvironmentVariablesList.resolve"></a>

```typescript
public resolve(_context: IResolveContext): any
```

Produce the Token's value at resolution time.

###### `_context`<sup>Required</sup> <a name="_context" id="@cdktn/provider-awscc.amplifygen3IntegrationConfiguration.Amplifygen3IntegrationConfigurationEnvironmentVariablesList.resolve.parameter._context"></a>

- *Type:* cdktn.IResolveContext

---

##### `toString` <a name="toString" id="@cdktn/provider-awscc.amplifygen3IntegrationConfiguration.Amplifygen3IntegrationConfigurationEnvironmentVariablesList.toString"></a>

```typescript
public toString(): string
```

Return a string representation of this resolvable object.

Returns a reversible string representation.

##### `get` <a name="get" id="@cdktn/provider-awscc.amplifygen3IntegrationConfiguration.Amplifygen3IntegrationConfigurationEnvironmentVariablesList.get"></a>

```typescript
public get(index: number): Amplifygen3IntegrationConfigurationEnvironmentVariablesOutputReference
```

###### `index`<sup>Required</sup> <a name="index" id="@cdktn/provider-awscc.amplifygen3IntegrationConfiguration.Amplifygen3IntegrationConfigurationEnvironmentVariablesList.get.parameter.index"></a>

- *Type:* number

the index of the item to return.

---


#### Properties <a name="Properties" id="Properties"></a>

| **Name** | **Type** | **Description** |
| --- | --- | --- |
| <code><a href="#@cdktn/provider-awscc.amplifygen3IntegrationConfiguration.Amplifygen3IntegrationConfigurationEnvironmentVariablesList.property.creationStack">creationStack</a></code> | <code>string[]</code> | The creation stack of this resolvable which will be appended to errors thrown during resolution. |
| <code><a href="#@cdktn/provider-awscc.amplifygen3IntegrationConfiguration.Amplifygen3IntegrationConfigurationEnvironmentVariablesList.property.fqn">fqn</a></code> | <code>string</code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.amplifygen3IntegrationConfiguration.Amplifygen3IntegrationConfigurationEnvironmentVariablesList.property.internalValue">internalValue</a></code> | <code>cdktn.IResolvable \| <a href="#@cdktn/provider-awscc.amplifygen3IntegrationConfiguration.Amplifygen3IntegrationConfigurationEnvironmentVariables">Amplifygen3IntegrationConfigurationEnvironmentVariables</a>[]</code> | *No description.* |

---

##### `creationStack`<sup>Required</sup> <a name="creationStack" id="@cdktn/provider-awscc.amplifygen3IntegrationConfiguration.Amplifygen3IntegrationConfigurationEnvironmentVariablesList.property.creationStack"></a>

```typescript
public readonly creationStack: string[];
```

- *Type:* string[]

The creation stack of this resolvable which will be appended to errors thrown during resolution.

If this returns an empty array the stack will not be attached.

---

##### `fqn`<sup>Required</sup> <a name="fqn" id="@cdktn/provider-awscc.amplifygen3IntegrationConfiguration.Amplifygen3IntegrationConfigurationEnvironmentVariablesList.property.fqn"></a>

```typescript
public readonly fqn: string;
```

- *Type:* string

---

##### `internalValue`<sup>Optional</sup> <a name="internalValue" id="@cdktn/provider-awscc.amplifygen3IntegrationConfiguration.Amplifygen3IntegrationConfigurationEnvironmentVariablesList.property.internalValue"></a>

```typescript
public readonly internalValue: IResolvable | Amplifygen3IntegrationConfigurationEnvironmentVariables[];
```

- *Type:* cdktn.IResolvable | <a href="#@cdktn/provider-awscc.amplifygen3IntegrationConfiguration.Amplifygen3IntegrationConfigurationEnvironmentVariables">Amplifygen3IntegrationConfigurationEnvironmentVariables</a>[]

---


### Amplifygen3IntegrationConfigurationEnvironmentVariablesOutputReference <a name="Amplifygen3IntegrationConfigurationEnvironmentVariablesOutputReference" id="@cdktn/provider-awscc.amplifygen3IntegrationConfiguration.Amplifygen3IntegrationConfigurationEnvironmentVariablesOutputReference"></a>

- *Implements:* cdktn.IInterpolatingParent, cdktn.IResolvable, cdktn.ITerraformAddressable

#### Initializers <a name="Initializers" id="@cdktn/provider-awscc.amplifygen3IntegrationConfiguration.Amplifygen3IntegrationConfigurationEnvironmentVariablesOutputReference.Initializer"></a>

```typescript
import { amplifygen3IntegrationConfiguration } from '@cdktn/provider-awscc'

new amplifygen3IntegrationConfiguration.Amplifygen3IntegrationConfigurationEnvironmentVariablesOutputReference(terraformResource: IInterpolatingParent, terraformAttribute: string, complexObjectIndex: number, complexObjectIsFromSet: boolean)
```

| **Name** | **Type** | **Description** |
| --- | --- | --- |
| <code><a href="#@cdktn/provider-awscc.amplifygen3IntegrationConfiguration.Amplifygen3IntegrationConfigurationEnvironmentVariablesOutputReference.Initializer.parameter.terraformResource">terraformResource</a></code> | <code>cdktn.IInterpolatingParent</code> | The parent resource. |
| <code><a href="#@cdktn/provider-awscc.amplifygen3IntegrationConfiguration.Amplifygen3IntegrationConfigurationEnvironmentVariablesOutputReference.Initializer.parameter.terraformAttribute">terraformAttribute</a></code> | <code>string</code> | The attribute on the parent resource this class is referencing. |
| <code><a href="#@cdktn/provider-awscc.amplifygen3IntegrationConfiguration.Amplifygen3IntegrationConfigurationEnvironmentVariablesOutputReference.Initializer.parameter.complexObjectIndex">complexObjectIndex</a></code> | <code>number</code> | the index of this item in the list. |
| <code><a href="#@cdktn/provider-awscc.amplifygen3IntegrationConfiguration.Amplifygen3IntegrationConfigurationEnvironmentVariablesOutputReference.Initializer.parameter.complexObjectIsFromSet">complexObjectIsFromSet</a></code> | <code>boolean</code> | whether the list is wrapping a set (will add tolist() to be able to access an item via an index). |

---

##### `terraformResource`<sup>Required</sup> <a name="terraformResource" id="@cdktn/provider-awscc.amplifygen3IntegrationConfiguration.Amplifygen3IntegrationConfigurationEnvironmentVariablesOutputReference.Initializer.parameter.terraformResource"></a>

- *Type:* cdktn.IInterpolatingParent

The parent resource.

---

##### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-awscc.amplifygen3IntegrationConfiguration.Amplifygen3IntegrationConfigurationEnvironmentVariablesOutputReference.Initializer.parameter.terraformAttribute"></a>

- *Type:* string

The attribute on the parent resource this class is referencing.

---

##### `complexObjectIndex`<sup>Required</sup> <a name="complexObjectIndex" id="@cdktn/provider-awscc.amplifygen3IntegrationConfiguration.Amplifygen3IntegrationConfigurationEnvironmentVariablesOutputReference.Initializer.parameter.complexObjectIndex"></a>

- *Type:* number

the index of this item in the list.

---

##### `complexObjectIsFromSet`<sup>Required</sup> <a name="complexObjectIsFromSet" id="@cdktn/provider-awscc.amplifygen3IntegrationConfiguration.Amplifygen3IntegrationConfigurationEnvironmentVariablesOutputReference.Initializer.parameter.complexObjectIsFromSet"></a>

- *Type:* boolean

whether the list is wrapping a set (will add tolist() to be able to access an item via an index).

---

#### Methods <a name="Methods" id="Methods"></a>

| **Name** | **Description** |
| --- | --- |
| <code><a href="#@cdktn/provider-awscc.amplifygen3IntegrationConfiguration.Amplifygen3IntegrationConfigurationEnvironmentVariablesOutputReference.computeFqn">computeFqn</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.amplifygen3IntegrationConfiguration.Amplifygen3IntegrationConfigurationEnvironmentVariablesOutputReference.getAnyMapAttribute">getAnyMapAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.amplifygen3IntegrationConfiguration.Amplifygen3IntegrationConfigurationEnvironmentVariablesOutputReference.getBooleanAttribute">getBooleanAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.amplifygen3IntegrationConfiguration.Amplifygen3IntegrationConfigurationEnvironmentVariablesOutputReference.getBooleanMapAttribute">getBooleanMapAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.amplifygen3IntegrationConfiguration.Amplifygen3IntegrationConfigurationEnvironmentVariablesOutputReference.getListAttribute">getListAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.amplifygen3IntegrationConfiguration.Amplifygen3IntegrationConfigurationEnvironmentVariablesOutputReference.getNumberAttribute">getNumberAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.amplifygen3IntegrationConfiguration.Amplifygen3IntegrationConfigurationEnvironmentVariablesOutputReference.getNumberListAttribute">getNumberListAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.amplifygen3IntegrationConfiguration.Amplifygen3IntegrationConfigurationEnvironmentVariablesOutputReference.getNumberMapAttribute">getNumberMapAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.amplifygen3IntegrationConfiguration.Amplifygen3IntegrationConfigurationEnvironmentVariablesOutputReference.getStringAttribute">getStringAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.amplifygen3IntegrationConfiguration.Amplifygen3IntegrationConfigurationEnvironmentVariablesOutputReference.getStringMapAttribute">getStringMapAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.amplifygen3IntegrationConfiguration.Amplifygen3IntegrationConfigurationEnvironmentVariablesOutputReference.interpolationForAttribute">interpolationForAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.amplifygen3IntegrationConfiguration.Amplifygen3IntegrationConfigurationEnvironmentVariablesOutputReference.resolve">resolve</a></code> | Produce the Token's value at resolution time. |
| <code><a href="#@cdktn/provider-awscc.amplifygen3IntegrationConfiguration.Amplifygen3IntegrationConfigurationEnvironmentVariablesOutputReference.toString">toString</a></code> | Return a string representation of this resolvable object. |
| <code><a href="#@cdktn/provider-awscc.amplifygen3IntegrationConfiguration.Amplifygen3IntegrationConfigurationEnvironmentVariablesOutputReference.resetKey">resetKey</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.amplifygen3IntegrationConfiguration.Amplifygen3IntegrationConfigurationEnvironmentVariablesOutputReference.resetKeyOverride">resetKeyOverride</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.amplifygen3IntegrationConfiguration.Amplifygen3IntegrationConfigurationEnvironmentVariablesOutputReference.resetType">resetType</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.amplifygen3IntegrationConfiguration.Amplifygen3IntegrationConfigurationEnvironmentVariablesOutputReference.resetValue">resetValue</a></code> | *No description.* |

---

##### `computeFqn` <a name="computeFqn" id="@cdktn/provider-awscc.amplifygen3IntegrationConfiguration.Amplifygen3IntegrationConfigurationEnvironmentVariablesOutputReference.computeFqn"></a>

```typescript
public computeFqn(): string
```

##### `getAnyMapAttribute` <a name="getAnyMapAttribute" id="@cdktn/provider-awscc.amplifygen3IntegrationConfiguration.Amplifygen3IntegrationConfigurationEnvironmentVariablesOutputReference.getAnyMapAttribute"></a>

```typescript
public getAnyMapAttribute(terraformAttribute: string): {[ key: string ]: any}
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-awscc.amplifygen3IntegrationConfiguration.Amplifygen3IntegrationConfigurationEnvironmentVariablesOutputReference.getAnyMapAttribute.parameter.terraformAttribute"></a>

- *Type:* string

---

##### `getBooleanAttribute` <a name="getBooleanAttribute" id="@cdktn/provider-awscc.amplifygen3IntegrationConfiguration.Amplifygen3IntegrationConfigurationEnvironmentVariablesOutputReference.getBooleanAttribute"></a>

```typescript
public getBooleanAttribute(terraformAttribute: string): IResolvable
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-awscc.amplifygen3IntegrationConfiguration.Amplifygen3IntegrationConfigurationEnvironmentVariablesOutputReference.getBooleanAttribute.parameter.terraformAttribute"></a>

- *Type:* string

---

##### `getBooleanMapAttribute` <a name="getBooleanMapAttribute" id="@cdktn/provider-awscc.amplifygen3IntegrationConfiguration.Amplifygen3IntegrationConfigurationEnvironmentVariablesOutputReference.getBooleanMapAttribute"></a>

```typescript
public getBooleanMapAttribute(terraformAttribute: string): {[ key: string ]: boolean}
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-awscc.amplifygen3IntegrationConfiguration.Amplifygen3IntegrationConfigurationEnvironmentVariablesOutputReference.getBooleanMapAttribute.parameter.terraformAttribute"></a>

- *Type:* string

---

##### `getListAttribute` <a name="getListAttribute" id="@cdktn/provider-awscc.amplifygen3IntegrationConfiguration.Amplifygen3IntegrationConfigurationEnvironmentVariablesOutputReference.getListAttribute"></a>

```typescript
public getListAttribute(terraformAttribute: string): string[]
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-awscc.amplifygen3IntegrationConfiguration.Amplifygen3IntegrationConfigurationEnvironmentVariablesOutputReference.getListAttribute.parameter.terraformAttribute"></a>

- *Type:* string

---

##### `getNumberAttribute` <a name="getNumberAttribute" id="@cdktn/provider-awscc.amplifygen3IntegrationConfiguration.Amplifygen3IntegrationConfigurationEnvironmentVariablesOutputReference.getNumberAttribute"></a>

```typescript
public getNumberAttribute(terraformAttribute: string): number
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-awscc.amplifygen3IntegrationConfiguration.Amplifygen3IntegrationConfigurationEnvironmentVariablesOutputReference.getNumberAttribute.parameter.terraformAttribute"></a>

- *Type:* string

---

##### `getNumberListAttribute` <a name="getNumberListAttribute" id="@cdktn/provider-awscc.amplifygen3IntegrationConfiguration.Amplifygen3IntegrationConfigurationEnvironmentVariablesOutputReference.getNumberListAttribute"></a>

```typescript
public getNumberListAttribute(terraformAttribute: string): number[]
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-awscc.amplifygen3IntegrationConfiguration.Amplifygen3IntegrationConfigurationEnvironmentVariablesOutputReference.getNumberListAttribute.parameter.terraformAttribute"></a>

- *Type:* string

---

##### `getNumberMapAttribute` <a name="getNumberMapAttribute" id="@cdktn/provider-awscc.amplifygen3IntegrationConfiguration.Amplifygen3IntegrationConfigurationEnvironmentVariablesOutputReference.getNumberMapAttribute"></a>

```typescript
public getNumberMapAttribute(terraformAttribute: string): {[ key: string ]: number}
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-awscc.amplifygen3IntegrationConfiguration.Amplifygen3IntegrationConfigurationEnvironmentVariablesOutputReference.getNumberMapAttribute.parameter.terraformAttribute"></a>

- *Type:* string

---

##### `getStringAttribute` <a name="getStringAttribute" id="@cdktn/provider-awscc.amplifygen3IntegrationConfiguration.Amplifygen3IntegrationConfigurationEnvironmentVariablesOutputReference.getStringAttribute"></a>

```typescript
public getStringAttribute(terraformAttribute: string): string
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-awscc.amplifygen3IntegrationConfiguration.Amplifygen3IntegrationConfigurationEnvironmentVariablesOutputReference.getStringAttribute.parameter.terraformAttribute"></a>

- *Type:* string

---

##### `getStringMapAttribute` <a name="getStringMapAttribute" id="@cdktn/provider-awscc.amplifygen3IntegrationConfiguration.Amplifygen3IntegrationConfigurationEnvironmentVariablesOutputReference.getStringMapAttribute"></a>

```typescript
public getStringMapAttribute(terraformAttribute: string): {[ key: string ]: string}
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-awscc.amplifygen3IntegrationConfiguration.Amplifygen3IntegrationConfigurationEnvironmentVariablesOutputReference.getStringMapAttribute.parameter.terraformAttribute"></a>

- *Type:* string

---

##### `interpolationForAttribute` <a name="interpolationForAttribute" id="@cdktn/provider-awscc.amplifygen3IntegrationConfiguration.Amplifygen3IntegrationConfigurationEnvironmentVariablesOutputReference.interpolationForAttribute"></a>

```typescript
public interpolationForAttribute(property: string): IResolvable
```

###### `property`<sup>Required</sup> <a name="property" id="@cdktn/provider-awscc.amplifygen3IntegrationConfiguration.Amplifygen3IntegrationConfigurationEnvironmentVariablesOutputReference.interpolationForAttribute.parameter.property"></a>

- *Type:* string

---

##### `resolve` <a name="resolve" id="@cdktn/provider-awscc.amplifygen3IntegrationConfiguration.Amplifygen3IntegrationConfigurationEnvironmentVariablesOutputReference.resolve"></a>

```typescript
public resolve(_context: IResolveContext): any
```

Produce the Token's value at resolution time.

###### `_context`<sup>Required</sup> <a name="_context" id="@cdktn/provider-awscc.amplifygen3IntegrationConfiguration.Amplifygen3IntegrationConfigurationEnvironmentVariablesOutputReference.resolve.parameter._context"></a>

- *Type:* cdktn.IResolveContext

---

##### `toString` <a name="toString" id="@cdktn/provider-awscc.amplifygen3IntegrationConfiguration.Amplifygen3IntegrationConfigurationEnvironmentVariablesOutputReference.toString"></a>

```typescript
public toString(): string
```

Return a string representation of this resolvable object.

Returns a reversible string representation.

##### `resetKey` <a name="resetKey" id="@cdktn/provider-awscc.amplifygen3IntegrationConfiguration.Amplifygen3IntegrationConfigurationEnvironmentVariablesOutputReference.resetKey"></a>

```typescript
public resetKey(): void
```

##### `resetKeyOverride` <a name="resetKeyOverride" id="@cdktn/provider-awscc.amplifygen3IntegrationConfiguration.Amplifygen3IntegrationConfigurationEnvironmentVariablesOutputReference.resetKeyOverride"></a>

```typescript
public resetKeyOverride(): void
```

##### `resetType` <a name="resetType" id="@cdktn/provider-awscc.amplifygen3IntegrationConfiguration.Amplifygen3IntegrationConfigurationEnvironmentVariablesOutputReference.resetType"></a>

```typescript
public resetType(): void
```

##### `resetValue` <a name="resetValue" id="@cdktn/provider-awscc.amplifygen3IntegrationConfiguration.Amplifygen3IntegrationConfigurationEnvironmentVariablesOutputReference.resetValue"></a>

```typescript
public resetValue(): void
```


#### Properties <a name="Properties" id="Properties"></a>

| **Name** | **Type** | **Description** |
| --- | --- | --- |
| <code><a href="#@cdktn/provider-awscc.amplifygen3IntegrationConfiguration.Amplifygen3IntegrationConfigurationEnvironmentVariablesOutputReference.property.creationStack">creationStack</a></code> | <code>string[]</code> | The creation stack of this resolvable which will be appended to errors thrown during resolution. |
| <code><a href="#@cdktn/provider-awscc.amplifygen3IntegrationConfiguration.Amplifygen3IntegrationConfigurationEnvironmentVariablesOutputReference.property.fqn">fqn</a></code> | <code>string</code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.amplifygen3IntegrationConfiguration.Amplifygen3IntegrationConfigurationEnvironmentVariablesOutputReference.property.keyInput">keyInput</a></code> | <code>string</code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.amplifygen3IntegrationConfiguration.Amplifygen3IntegrationConfigurationEnvironmentVariablesOutputReference.property.keyOverrideInput">keyOverrideInput</a></code> | <code>string</code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.amplifygen3IntegrationConfiguration.Amplifygen3IntegrationConfigurationEnvironmentVariablesOutputReference.property.typeInput">typeInput</a></code> | <code>string</code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.amplifygen3IntegrationConfiguration.Amplifygen3IntegrationConfigurationEnvironmentVariablesOutputReference.property.valueInput">valueInput</a></code> | <code>string</code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.amplifygen3IntegrationConfiguration.Amplifygen3IntegrationConfigurationEnvironmentVariablesOutputReference.property.key">key</a></code> | <code>string</code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.amplifygen3IntegrationConfiguration.Amplifygen3IntegrationConfigurationEnvironmentVariablesOutputReference.property.keyOverride">keyOverride</a></code> | <code>string</code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.amplifygen3IntegrationConfiguration.Amplifygen3IntegrationConfigurationEnvironmentVariablesOutputReference.property.type">type</a></code> | <code>string</code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.amplifygen3IntegrationConfiguration.Amplifygen3IntegrationConfigurationEnvironmentVariablesOutputReference.property.value">value</a></code> | <code>string</code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.amplifygen3IntegrationConfiguration.Amplifygen3IntegrationConfigurationEnvironmentVariablesOutputReference.property.internalValue">internalValue</a></code> | <code>cdktn.IResolvable \| <a href="#@cdktn/provider-awscc.amplifygen3IntegrationConfiguration.Amplifygen3IntegrationConfigurationEnvironmentVariables">Amplifygen3IntegrationConfigurationEnvironmentVariables</a></code> | *No description.* |

---

##### `creationStack`<sup>Required</sup> <a name="creationStack" id="@cdktn/provider-awscc.amplifygen3IntegrationConfiguration.Amplifygen3IntegrationConfigurationEnvironmentVariablesOutputReference.property.creationStack"></a>

```typescript
public readonly creationStack: string[];
```

- *Type:* string[]

The creation stack of this resolvable which will be appended to errors thrown during resolution.

If this returns an empty array the stack will not be attached.

---

##### `fqn`<sup>Required</sup> <a name="fqn" id="@cdktn/provider-awscc.amplifygen3IntegrationConfiguration.Amplifygen3IntegrationConfigurationEnvironmentVariablesOutputReference.property.fqn"></a>

```typescript
public readonly fqn: string;
```

- *Type:* string

---

##### `keyInput`<sup>Optional</sup> <a name="keyInput" id="@cdktn/provider-awscc.amplifygen3IntegrationConfiguration.Amplifygen3IntegrationConfigurationEnvironmentVariablesOutputReference.property.keyInput"></a>

```typescript
public readonly keyInput: string;
```

- *Type:* string

---

##### `keyOverrideInput`<sup>Optional</sup> <a name="keyOverrideInput" id="@cdktn/provider-awscc.amplifygen3IntegrationConfiguration.Amplifygen3IntegrationConfigurationEnvironmentVariablesOutputReference.property.keyOverrideInput"></a>

```typescript
public readonly keyOverrideInput: string;
```

- *Type:* string

---

##### `typeInput`<sup>Optional</sup> <a name="typeInput" id="@cdktn/provider-awscc.amplifygen3IntegrationConfiguration.Amplifygen3IntegrationConfigurationEnvironmentVariablesOutputReference.property.typeInput"></a>

```typescript
public readonly typeInput: string;
```

- *Type:* string

---

##### `valueInput`<sup>Optional</sup> <a name="valueInput" id="@cdktn/provider-awscc.amplifygen3IntegrationConfiguration.Amplifygen3IntegrationConfigurationEnvironmentVariablesOutputReference.property.valueInput"></a>

```typescript
public readonly valueInput: string;
```

- *Type:* string

---

##### `key`<sup>Required</sup> <a name="key" id="@cdktn/provider-awscc.amplifygen3IntegrationConfiguration.Amplifygen3IntegrationConfigurationEnvironmentVariablesOutputReference.property.key"></a>

```typescript
public readonly key: string;
```

- *Type:* string

---

##### `keyOverride`<sup>Required</sup> <a name="keyOverride" id="@cdktn/provider-awscc.amplifygen3IntegrationConfiguration.Amplifygen3IntegrationConfigurationEnvironmentVariablesOutputReference.property.keyOverride"></a>

```typescript
public readonly keyOverride: string;
```

- *Type:* string

---

##### `type`<sup>Required</sup> <a name="type" id="@cdktn/provider-awscc.amplifygen3IntegrationConfiguration.Amplifygen3IntegrationConfigurationEnvironmentVariablesOutputReference.property.type"></a>

```typescript
public readonly type: string;
```

- *Type:* string

---

##### `value`<sup>Required</sup> <a name="value" id="@cdktn/provider-awscc.amplifygen3IntegrationConfiguration.Amplifygen3IntegrationConfigurationEnvironmentVariablesOutputReference.property.value"></a>

```typescript
public readonly value: string;
```

- *Type:* string

---

##### `internalValue`<sup>Optional</sup> <a name="internalValue" id="@cdktn/provider-awscc.amplifygen3IntegrationConfiguration.Amplifygen3IntegrationConfigurationEnvironmentVariablesOutputReference.property.internalValue"></a>

```typescript
public readonly internalValue: IResolvable | Amplifygen3IntegrationConfigurationEnvironmentVariables;
```

- *Type:* cdktn.IResolvable | <a href="#@cdktn/provider-awscc.amplifygen3IntegrationConfiguration.Amplifygen3IntegrationConfigurationEnvironmentVariables">Amplifygen3IntegrationConfigurationEnvironmentVariables</a>

---


### Amplifygen3IntegrationConfigurationResourceConfigurationBedrockOutputReference <a name="Amplifygen3IntegrationConfigurationResourceConfigurationBedrockOutputReference" id="@cdktn/provider-awscc.amplifygen3IntegrationConfiguration.Amplifygen3IntegrationConfigurationResourceConfigurationBedrockOutputReference"></a>

- *Implements:* cdktn.IInterpolatingParent, cdktn.IResolvable, cdktn.ITerraformAddressable

#### Initializers <a name="Initializers" id="@cdktn/provider-awscc.amplifygen3IntegrationConfiguration.Amplifygen3IntegrationConfigurationResourceConfigurationBedrockOutputReference.Initializer"></a>

```typescript
import { amplifygen3IntegrationConfiguration } from '@cdktn/provider-awscc'

new amplifygen3IntegrationConfiguration.Amplifygen3IntegrationConfigurationResourceConfigurationBedrockOutputReference(terraformResource: IInterpolatingParent, terraformAttribute: string)
```

| **Name** | **Type** | **Description** |
| --- | --- | --- |
| <code><a href="#@cdktn/provider-awscc.amplifygen3IntegrationConfiguration.Amplifygen3IntegrationConfigurationResourceConfigurationBedrockOutputReference.Initializer.parameter.terraformResource">terraformResource</a></code> | <code>cdktn.IInterpolatingParent</code> | The parent resource. |
| <code><a href="#@cdktn/provider-awscc.amplifygen3IntegrationConfiguration.Amplifygen3IntegrationConfigurationResourceConfigurationBedrockOutputReference.Initializer.parameter.terraformAttribute">terraformAttribute</a></code> | <code>string</code> | The attribute on the parent resource this class is referencing. |

---

##### `terraformResource`<sup>Required</sup> <a name="terraformResource" id="@cdktn/provider-awscc.amplifygen3IntegrationConfiguration.Amplifygen3IntegrationConfigurationResourceConfigurationBedrockOutputReference.Initializer.parameter.terraformResource"></a>

- *Type:* cdktn.IInterpolatingParent

The parent resource.

---

##### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-awscc.amplifygen3IntegrationConfiguration.Amplifygen3IntegrationConfigurationResourceConfigurationBedrockOutputReference.Initializer.parameter.terraformAttribute"></a>

- *Type:* string

The attribute on the parent resource this class is referencing.

---

#### Methods <a name="Methods" id="Methods"></a>

| **Name** | **Description** |
| --- | --- |
| <code><a href="#@cdktn/provider-awscc.amplifygen3IntegrationConfiguration.Amplifygen3IntegrationConfigurationResourceConfigurationBedrockOutputReference.computeFqn">computeFqn</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.amplifygen3IntegrationConfiguration.Amplifygen3IntegrationConfigurationResourceConfigurationBedrockOutputReference.getAnyMapAttribute">getAnyMapAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.amplifygen3IntegrationConfiguration.Amplifygen3IntegrationConfigurationResourceConfigurationBedrockOutputReference.getBooleanAttribute">getBooleanAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.amplifygen3IntegrationConfiguration.Amplifygen3IntegrationConfigurationResourceConfigurationBedrockOutputReference.getBooleanMapAttribute">getBooleanMapAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.amplifygen3IntegrationConfiguration.Amplifygen3IntegrationConfigurationResourceConfigurationBedrockOutputReference.getListAttribute">getListAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.amplifygen3IntegrationConfiguration.Amplifygen3IntegrationConfigurationResourceConfigurationBedrockOutputReference.getNumberAttribute">getNumberAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.amplifygen3IntegrationConfiguration.Amplifygen3IntegrationConfigurationResourceConfigurationBedrockOutputReference.getNumberListAttribute">getNumberListAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.amplifygen3IntegrationConfiguration.Amplifygen3IntegrationConfigurationResourceConfigurationBedrockOutputReference.getNumberMapAttribute">getNumberMapAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.amplifygen3IntegrationConfiguration.Amplifygen3IntegrationConfigurationResourceConfigurationBedrockOutputReference.getStringAttribute">getStringAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.amplifygen3IntegrationConfiguration.Amplifygen3IntegrationConfigurationResourceConfigurationBedrockOutputReference.getStringMapAttribute">getStringMapAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.amplifygen3IntegrationConfiguration.Amplifygen3IntegrationConfigurationResourceConfigurationBedrockOutputReference.interpolationForAttribute">interpolationForAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.amplifygen3IntegrationConfiguration.Amplifygen3IntegrationConfigurationResourceConfigurationBedrockOutputReference.resolve">resolve</a></code> | Produce the Token's value at resolution time. |
| <code><a href="#@cdktn/provider-awscc.amplifygen3IntegrationConfiguration.Amplifygen3IntegrationConfigurationResourceConfigurationBedrockOutputReference.toString">toString</a></code> | Return a string representation of this resolvable object. |
| <code><a href="#@cdktn/provider-awscc.amplifygen3IntegrationConfiguration.Amplifygen3IntegrationConfigurationResourceConfigurationBedrockOutputReference.resetModelId">resetModelId</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.amplifygen3IntegrationConfiguration.Amplifygen3IntegrationConfigurationResourceConfigurationBedrockOutputReference.resetRegionName">resetRegionName</a></code> | *No description.* |

---

##### `computeFqn` <a name="computeFqn" id="@cdktn/provider-awscc.amplifygen3IntegrationConfiguration.Amplifygen3IntegrationConfigurationResourceConfigurationBedrockOutputReference.computeFqn"></a>

```typescript
public computeFqn(): string
```

##### `getAnyMapAttribute` <a name="getAnyMapAttribute" id="@cdktn/provider-awscc.amplifygen3IntegrationConfiguration.Amplifygen3IntegrationConfigurationResourceConfigurationBedrockOutputReference.getAnyMapAttribute"></a>

```typescript
public getAnyMapAttribute(terraformAttribute: string): {[ key: string ]: any}
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-awscc.amplifygen3IntegrationConfiguration.Amplifygen3IntegrationConfigurationResourceConfigurationBedrockOutputReference.getAnyMapAttribute.parameter.terraformAttribute"></a>

- *Type:* string

---

##### `getBooleanAttribute` <a name="getBooleanAttribute" id="@cdktn/provider-awscc.amplifygen3IntegrationConfiguration.Amplifygen3IntegrationConfigurationResourceConfigurationBedrockOutputReference.getBooleanAttribute"></a>

```typescript
public getBooleanAttribute(terraformAttribute: string): IResolvable
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-awscc.amplifygen3IntegrationConfiguration.Amplifygen3IntegrationConfigurationResourceConfigurationBedrockOutputReference.getBooleanAttribute.parameter.terraformAttribute"></a>

- *Type:* string

---

##### `getBooleanMapAttribute` <a name="getBooleanMapAttribute" id="@cdktn/provider-awscc.amplifygen3IntegrationConfiguration.Amplifygen3IntegrationConfigurationResourceConfigurationBedrockOutputReference.getBooleanMapAttribute"></a>

```typescript
public getBooleanMapAttribute(terraformAttribute: string): {[ key: string ]: boolean}
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-awscc.amplifygen3IntegrationConfiguration.Amplifygen3IntegrationConfigurationResourceConfigurationBedrockOutputReference.getBooleanMapAttribute.parameter.terraformAttribute"></a>

- *Type:* string

---

##### `getListAttribute` <a name="getListAttribute" id="@cdktn/provider-awscc.amplifygen3IntegrationConfiguration.Amplifygen3IntegrationConfigurationResourceConfigurationBedrockOutputReference.getListAttribute"></a>

```typescript
public getListAttribute(terraformAttribute: string): string[]
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-awscc.amplifygen3IntegrationConfiguration.Amplifygen3IntegrationConfigurationResourceConfigurationBedrockOutputReference.getListAttribute.parameter.terraformAttribute"></a>

- *Type:* string

---

##### `getNumberAttribute` <a name="getNumberAttribute" id="@cdktn/provider-awscc.amplifygen3IntegrationConfiguration.Amplifygen3IntegrationConfigurationResourceConfigurationBedrockOutputReference.getNumberAttribute"></a>

```typescript
public getNumberAttribute(terraformAttribute: string): number
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-awscc.amplifygen3IntegrationConfiguration.Amplifygen3IntegrationConfigurationResourceConfigurationBedrockOutputReference.getNumberAttribute.parameter.terraformAttribute"></a>

- *Type:* string

---

##### `getNumberListAttribute` <a name="getNumberListAttribute" id="@cdktn/provider-awscc.amplifygen3IntegrationConfiguration.Amplifygen3IntegrationConfigurationResourceConfigurationBedrockOutputReference.getNumberListAttribute"></a>

```typescript
public getNumberListAttribute(terraformAttribute: string): number[]
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-awscc.amplifygen3IntegrationConfiguration.Amplifygen3IntegrationConfigurationResourceConfigurationBedrockOutputReference.getNumberListAttribute.parameter.terraformAttribute"></a>

- *Type:* string

---

##### `getNumberMapAttribute` <a name="getNumberMapAttribute" id="@cdktn/provider-awscc.amplifygen3IntegrationConfiguration.Amplifygen3IntegrationConfigurationResourceConfigurationBedrockOutputReference.getNumberMapAttribute"></a>

```typescript
public getNumberMapAttribute(terraformAttribute: string): {[ key: string ]: number}
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-awscc.amplifygen3IntegrationConfiguration.Amplifygen3IntegrationConfigurationResourceConfigurationBedrockOutputReference.getNumberMapAttribute.parameter.terraformAttribute"></a>

- *Type:* string

---

##### `getStringAttribute` <a name="getStringAttribute" id="@cdktn/provider-awscc.amplifygen3IntegrationConfiguration.Amplifygen3IntegrationConfigurationResourceConfigurationBedrockOutputReference.getStringAttribute"></a>

```typescript
public getStringAttribute(terraformAttribute: string): string
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-awscc.amplifygen3IntegrationConfiguration.Amplifygen3IntegrationConfigurationResourceConfigurationBedrockOutputReference.getStringAttribute.parameter.terraformAttribute"></a>

- *Type:* string

---

##### `getStringMapAttribute` <a name="getStringMapAttribute" id="@cdktn/provider-awscc.amplifygen3IntegrationConfiguration.Amplifygen3IntegrationConfigurationResourceConfigurationBedrockOutputReference.getStringMapAttribute"></a>

```typescript
public getStringMapAttribute(terraformAttribute: string): {[ key: string ]: string}
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-awscc.amplifygen3IntegrationConfiguration.Amplifygen3IntegrationConfigurationResourceConfigurationBedrockOutputReference.getStringMapAttribute.parameter.terraformAttribute"></a>

- *Type:* string

---

##### `interpolationForAttribute` <a name="interpolationForAttribute" id="@cdktn/provider-awscc.amplifygen3IntegrationConfiguration.Amplifygen3IntegrationConfigurationResourceConfigurationBedrockOutputReference.interpolationForAttribute"></a>

```typescript
public interpolationForAttribute(property: string): IResolvable
```

###### `property`<sup>Required</sup> <a name="property" id="@cdktn/provider-awscc.amplifygen3IntegrationConfiguration.Amplifygen3IntegrationConfigurationResourceConfigurationBedrockOutputReference.interpolationForAttribute.parameter.property"></a>

- *Type:* string

---

##### `resolve` <a name="resolve" id="@cdktn/provider-awscc.amplifygen3IntegrationConfiguration.Amplifygen3IntegrationConfigurationResourceConfigurationBedrockOutputReference.resolve"></a>

```typescript
public resolve(_context: IResolveContext): any
```

Produce the Token's value at resolution time.

###### `_context`<sup>Required</sup> <a name="_context" id="@cdktn/provider-awscc.amplifygen3IntegrationConfiguration.Amplifygen3IntegrationConfigurationResourceConfigurationBedrockOutputReference.resolve.parameter._context"></a>

- *Type:* cdktn.IResolveContext

---

##### `toString` <a name="toString" id="@cdktn/provider-awscc.amplifygen3IntegrationConfiguration.Amplifygen3IntegrationConfigurationResourceConfigurationBedrockOutputReference.toString"></a>

```typescript
public toString(): string
```

Return a string representation of this resolvable object.

Returns a reversible string representation.

##### `resetModelId` <a name="resetModelId" id="@cdktn/provider-awscc.amplifygen3IntegrationConfiguration.Amplifygen3IntegrationConfigurationResourceConfigurationBedrockOutputReference.resetModelId"></a>

```typescript
public resetModelId(): void
```

##### `resetRegionName` <a name="resetRegionName" id="@cdktn/provider-awscc.amplifygen3IntegrationConfiguration.Amplifygen3IntegrationConfigurationResourceConfigurationBedrockOutputReference.resetRegionName"></a>

```typescript
public resetRegionName(): void
```


#### Properties <a name="Properties" id="Properties"></a>

| **Name** | **Type** | **Description** |
| --- | --- | --- |
| <code><a href="#@cdktn/provider-awscc.amplifygen3IntegrationConfiguration.Amplifygen3IntegrationConfigurationResourceConfigurationBedrockOutputReference.property.creationStack">creationStack</a></code> | <code>string[]</code> | The creation stack of this resolvable which will be appended to errors thrown during resolution. |
| <code><a href="#@cdktn/provider-awscc.amplifygen3IntegrationConfiguration.Amplifygen3IntegrationConfigurationResourceConfigurationBedrockOutputReference.property.fqn">fqn</a></code> | <code>string</code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.amplifygen3IntegrationConfiguration.Amplifygen3IntegrationConfigurationResourceConfigurationBedrockOutputReference.property.modelIdInput">modelIdInput</a></code> | <code>string</code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.amplifygen3IntegrationConfiguration.Amplifygen3IntegrationConfigurationResourceConfigurationBedrockOutputReference.property.regionNameInput">regionNameInput</a></code> | <code>string</code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.amplifygen3IntegrationConfiguration.Amplifygen3IntegrationConfigurationResourceConfigurationBedrockOutputReference.property.modelId">modelId</a></code> | <code>string</code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.amplifygen3IntegrationConfiguration.Amplifygen3IntegrationConfigurationResourceConfigurationBedrockOutputReference.property.regionName">regionName</a></code> | <code>string</code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.amplifygen3IntegrationConfiguration.Amplifygen3IntegrationConfigurationResourceConfigurationBedrockOutputReference.property.internalValue">internalValue</a></code> | <code>cdktn.IResolvable \| <a href="#@cdktn/provider-awscc.amplifygen3IntegrationConfiguration.Amplifygen3IntegrationConfigurationResourceConfigurationBedrock">Amplifygen3IntegrationConfigurationResourceConfigurationBedrock</a></code> | *No description.* |

---

##### `creationStack`<sup>Required</sup> <a name="creationStack" id="@cdktn/provider-awscc.amplifygen3IntegrationConfiguration.Amplifygen3IntegrationConfigurationResourceConfigurationBedrockOutputReference.property.creationStack"></a>

```typescript
public readonly creationStack: string[];
```

- *Type:* string[]

The creation stack of this resolvable which will be appended to errors thrown during resolution.

If this returns an empty array the stack will not be attached.

---

##### `fqn`<sup>Required</sup> <a name="fqn" id="@cdktn/provider-awscc.amplifygen3IntegrationConfiguration.Amplifygen3IntegrationConfigurationResourceConfigurationBedrockOutputReference.property.fqn"></a>

```typescript
public readonly fqn: string;
```

- *Type:* string

---

##### `modelIdInput`<sup>Optional</sup> <a name="modelIdInput" id="@cdktn/provider-awscc.amplifygen3IntegrationConfiguration.Amplifygen3IntegrationConfigurationResourceConfigurationBedrockOutputReference.property.modelIdInput"></a>

```typescript
public readonly modelIdInput: string;
```

- *Type:* string

---

##### `regionNameInput`<sup>Optional</sup> <a name="regionNameInput" id="@cdktn/provider-awscc.amplifygen3IntegrationConfiguration.Amplifygen3IntegrationConfigurationResourceConfigurationBedrockOutputReference.property.regionNameInput"></a>

```typescript
public readonly regionNameInput: string;
```

- *Type:* string

---

##### `modelId`<sup>Required</sup> <a name="modelId" id="@cdktn/provider-awscc.amplifygen3IntegrationConfiguration.Amplifygen3IntegrationConfigurationResourceConfigurationBedrockOutputReference.property.modelId"></a>

```typescript
public readonly modelId: string;
```

- *Type:* string

---

##### `regionName`<sup>Required</sup> <a name="regionName" id="@cdktn/provider-awscc.amplifygen3IntegrationConfiguration.Amplifygen3IntegrationConfigurationResourceConfigurationBedrockOutputReference.property.regionName"></a>

```typescript
public readonly regionName: string;
```

- *Type:* string

---

##### `internalValue`<sup>Optional</sup> <a name="internalValue" id="@cdktn/provider-awscc.amplifygen3IntegrationConfiguration.Amplifygen3IntegrationConfigurationResourceConfigurationBedrockOutputReference.property.internalValue"></a>

```typescript
public readonly internalValue: IResolvable | Amplifygen3IntegrationConfigurationResourceConfigurationBedrock;
```

- *Type:* cdktn.IResolvable | <a href="#@cdktn/provider-awscc.amplifygen3IntegrationConfiguration.Amplifygen3IntegrationConfigurationResourceConfigurationBedrock">Amplifygen3IntegrationConfigurationResourceConfigurationBedrock</a>

---


### Amplifygen3IntegrationConfigurationResourceConfigurationCustomOutputReference <a name="Amplifygen3IntegrationConfigurationResourceConfigurationCustomOutputReference" id="@cdktn/provider-awscc.amplifygen3IntegrationConfiguration.Amplifygen3IntegrationConfigurationResourceConfigurationCustomOutputReference"></a>

- *Implements:* cdktn.IInterpolatingParent, cdktn.IResolvable, cdktn.ITerraformAddressable

#### Initializers <a name="Initializers" id="@cdktn/provider-awscc.amplifygen3IntegrationConfiguration.Amplifygen3IntegrationConfigurationResourceConfigurationCustomOutputReference.Initializer"></a>

```typescript
import { amplifygen3IntegrationConfiguration } from '@cdktn/provider-awscc'

new amplifygen3IntegrationConfiguration.Amplifygen3IntegrationConfigurationResourceConfigurationCustomOutputReference(terraformResource: IInterpolatingParent, terraformAttribute: string)
```

| **Name** | **Type** | **Description** |
| --- | --- | --- |
| <code><a href="#@cdktn/provider-awscc.amplifygen3IntegrationConfiguration.Amplifygen3IntegrationConfigurationResourceConfigurationCustomOutputReference.Initializer.parameter.terraformResource">terraformResource</a></code> | <code>cdktn.IInterpolatingParent</code> | The parent resource. |
| <code><a href="#@cdktn/provider-awscc.amplifygen3IntegrationConfiguration.Amplifygen3IntegrationConfigurationResourceConfigurationCustomOutputReference.Initializer.parameter.terraformAttribute">terraformAttribute</a></code> | <code>string</code> | The attribute on the parent resource this class is referencing. |

---

##### `terraformResource`<sup>Required</sup> <a name="terraformResource" id="@cdktn/provider-awscc.amplifygen3IntegrationConfiguration.Amplifygen3IntegrationConfigurationResourceConfigurationCustomOutputReference.Initializer.parameter.terraformResource"></a>

- *Type:* cdktn.IInterpolatingParent

The parent resource.

---

##### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-awscc.amplifygen3IntegrationConfiguration.Amplifygen3IntegrationConfigurationResourceConfigurationCustomOutputReference.Initializer.parameter.terraformAttribute"></a>

- *Type:* string

The attribute on the parent resource this class is referencing.

---

#### Methods <a name="Methods" id="Methods"></a>

| **Name** | **Description** |
| --- | --- |
| <code><a href="#@cdktn/provider-awscc.amplifygen3IntegrationConfiguration.Amplifygen3IntegrationConfigurationResourceConfigurationCustomOutputReference.computeFqn">computeFqn</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.amplifygen3IntegrationConfiguration.Amplifygen3IntegrationConfigurationResourceConfigurationCustomOutputReference.getAnyMapAttribute">getAnyMapAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.amplifygen3IntegrationConfiguration.Amplifygen3IntegrationConfigurationResourceConfigurationCustomOutputReference.getBooleanAttribute">getBooleanAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.amplifygen3IntegrationConfiguration.Amplifygen3IntegrationConfigurationResourceConfigurationCustomOutputReference.getBooleanMapAttribute">getBooleanMapAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.amplifygen3IntegrationConfiguration.Amplifygen3IntegrationConfigurationResourceConfigurationCustomOutputReference.getListAttribute">getListAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.amplifygen3IntegrationConfiguration.Amplifygen3IntegrationConfigurationResourceConfigurationCustomOutputReference.getNumberAttribute">getNumberAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.amplifygen3IntegrationConfiguration.Amplifygen3IntegrationConfigurationResourceConfigurationCustomOutputReference.getNumberListAttribute">getNumberListAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.amplifygen3IntegrationConfiguration.Amplifygen3IntegrationConfigurationResourceConfigurationCustomOutputReference.getNumberMapAttribute">getNumberMapAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.amplifygen3IntegrationConfiguration.Amplifygen3IntegrationConfigurationResourceConfigurationCustomOutputReference.getStringAttribute">getStringAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.amplifygen3IntegrationConfiguration.Amplifygen3IntegrationConfigurationResourceConfigurationCustomOutputReference.getStringMapAttribute">getStringMapAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.amplifygen3IntegrationConfiguration.Amplifygen3IntegrationConfigurationResourceConfigurationCustomOutputReference.interpolationForAttribute">interpolationForAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.amplifygen3IntegrationConfiguration.Amplifygen3IntegrationConfigurationResourceConfigurationCustomOutputReference.resolve">resolve</a></code> | Produce the Token's value at resolution time. |
| <code><a href="#@cdktn/provider-awscc.amplifygen3IntegrationConfiguration.Amplifygen3IntegrationConfigurationResourceConfigurationCustomOutputReference.toString">toString</a></code> | Return a string representation of this resolvable object. |
| <code><a href="#@cdktn/provider-awscc.amplifygen3IntegrationConfiguration.Amplifygen3IntegrationConfigurationResourceConfigurationCustomOutputReference.resetResourceArn">resetResourceArn</a></code> | *No description.* |

---

##### `computeFqn` <a name="computeFqn" id="@cdktn/provider-awscc.amplifygen3IntegrationConfiguration.Amplifygen3IntegrationConfigurationResourceConfigurationCustomOutputReference.computeFqn"></a>

```typescript
public computeFqn(): string
```

##### `getAnyMapAttribute` <a name="getAnyMapAttribute" id="@cdktn/provider-awscc.amplifygen3IntegrationConfiguration.Amplifygen3IntegrationConfigurationResourceConfigurationCustomOutputReference.getAnyMapAttribute"></a>

```typescript
public getAnyMapAttribute(terraformAttribute: string): {[ key: string ]: any}
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-awscc.amplifygen3IntegrationConfiguration.Amplifygen3IntegrationConfigurationResourceConfigurationCustomOutputReference.getAnyMapAttribute.parameter.terraformAttribute"></a>

- *Type:* string

---

##### `getBooleanAttribute` <a name="getBooleanAttribute" id="@cdktn/provider-awscc.amplifygen3IntegrationConfiguration.Amplifygen3IntegrationConfigurationResourceConfigurationCustomOutputReference.getBooleanAttribute"></a>

```typescript
public getBooleanAttribute(terraformAttribute: string): IResolvable
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-awscc.amplifygen3IntegrationConfiguration.Amplifygen3IntegrationConfigurationResourceConfigurationCustomOutputReference.getBooleanAttribute.parameter.terraformAttribute"></a>

- *Type:* string

---

##### `getBooleanMapAttribute` <a name="getBooleanMapAttribute" id="@cdktn/provider-awscc.amplifygen3IntegrationConfiguration.Amplifygen3IntegrationConfigurationResourceConfigurationCustomOutputReference.getBooleanMapAttribute"></a>

```typescript
public getBooleanMapAttribute(terraformAttribute: string): {[ key: string ]: boolean}
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-awscc.amplifygen3IntegrationConfiguration.Amplifygen3IntegrationConfigurationResourceConfigurationCustomOutputReference.getBooleanMapAttribute.parameter.terraformAttribute"></a>

- *Type:* string

---

##### `getListAttribute` <a name="getListAttribute" id="@cdktn/provider-awscc.amplifygen3IntegrationConfiguration.Amplifygen3IntegrationConfigurationResourceConfigurationCustomOutputReference.getListAttribute"></a>

```typescript
public getListAttribute(terraformAttribute: string): string[]
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-awscc.amplifygen3IntegrationConfiguration.Amplifygen3IntegrationConfigurationResourceConfigurationCustomOutputReference.getListAttribute.parameter.terraformAttribute"></a>

- *Type:* string

---

##### `getNumberAttribute` <a name="getNumberAttribute" id="@cdktn/provider-awscc.amplifygen3IntegrationConfiguration.Amplifygen3IntegrationConfigurationResourceConfigurationCustomOutputReference.getNumberAttribute"></a>

```typescript
public getNumberAttribute(terraformAttribute: string): number
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-awscc.amplifygen3IntegrationConfiguration.Amplifygen3IntegrationConfigurationResourceConfigurationCustomOutputReference.getNumberAttribute.parameter.terraformAttribute"></a>

- *Type:* string

---

##### `getNumberListAttribute` <a name="getNumberListAttribute" id="@cdktn/provider-awscc.amplifygen3IntegrationConfiguration.Amplifygen3IntegrationConfigurationResourceConfigurationCustomOutputReference.getNumberListAttribute"></a>

```typescript
public getNumberListAttribute(terraformAttribute: string): number[]
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-awscc.amplifygen3IntegrationConfiguration.Amplifygen3IntegrationConfigurationResourceConfigurationCustomOutputReference.getNumberListAttribute.parameter.terraformAttribute"></a>

- *Type:* string

---

##### `getNumberMapAttribute` <a name="getNumberMapAttribute" id="@cdktn/provider-awscc.amplifygen3IntegrationConfiguration.Amplifygen3IntegrationConfigurationResourceConfigurationCustomOutputReference.getNumberMapAttribute"></a>

```typescript
public getNumberMapAttribute(terraformAttribute: string): {[ key: string ]: number}
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-awscc.amplifygen3IntegrationConfiguration.Amplifygen3IntegrationConfigurationResourceConfigurationCustomOutputReference.getNumberMapAttribute.parameter.terraformAttribute"></a>

- *Type:* string

---

##### `getStringAttribute` <a name="getStringAttribute" id="@cdktn/provider-awscc.amplifygen3IntegrationConfiguration.Amplifygen3IntegrationConfigurationResourceConfigurationCustomOutputReference.getStringAttribute"></a>

```typescript
public getStringAttribute(terraformAttribute: string): string
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-awscc.amplifygen3IntegrationConfiguration.Amplifygen3IntegrationConfigurationResourceConfigurationCustomOutputReference.getStringAttribute.parameter.terraformAttribute"></a>

- *Type:* string

---

##### `getStringMapAttribute` <a name="getStringMapAttribute" id="@cdktn/provider-awscc.amplifygen3IntegrationConfiguration.Amplifygen3IntegrationConfigurationResourceConfigurationCustomOutputReference.getStringMapAttribute"></a>

```typescript
public getStringMapAttribute(terraformAttribute: string): {[ key: string ]: string}
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-awscc.amplifygen3IntegrationConfiguration.Amplifygen3IntegrationConfigurationResourceConfigurationCustomOutputReference.getStringMapAttribute.parameter.terraformAttribute"></a>

- *Type:* string

---

##### `interpolationForAttribute` <a name="interpolationForAttribute" id="@cdktn/provider-awscc.amplifygen3IntegrationConfiguration.Amplifygen3IntegrationConfigurationResourceConfigurationCustomOutputReference.interpolationForAttribute"></a>

```typescript
public interpolationForAttribute(property: string): IResolvable
```

###### `property`<sup>Required</sup> <a name="property" id="@cdktn/provider-awscc.amplifygen3IntegrationConfiguration.Amplifygen3IntegrationConfigurationResourceConfigurationCustomOutputReference.interpolationForAttribute.parameter.property"></a>

- *Type:* string

---

##### `resolve` <a name="resolve" id="@cdktn/provider-awscc.amplifygen3IntegrationConfiguration.Amplifygen3IntegrationConfigurationResourceConfigurationCustomOutputReference.resolve"></a>

```typescript
public resolve(_context: IResolveContext): any
```

Produce the Token's value at resolution time.

###### `_context`<sup>Required</sup> <a name="_context" id="@cdktn/provider-awscc.amplifygen3IntegrationConfiguration.Amplifygen3IntegrationConfigurationResourceConfigurationCustomOutputReference.resolve.parameter._context"></a>

- *Type:* cdktn.IResolveContext

---

##### `toString` <a name="toString" id="@cdktn/provider-awscc.amplifygen3IntegrationConfiguration.Amplifygen3IntegrationConfigurationResourceConfigurationCustomOutputReference.toString"></a>

```typescript
public toString(): string
```

Return a string representation of this resolvable object.

Returns a reversible string representation.

##### `resetResourceArn` <a name="resetResourceArn" id="@cdktn/provider-awscc.amplifygen3IntegrationConfiguration.Amplifygen3IntegrationConfigurationResourceConfigurationCustomOutputReference.resetResourceArn"></a>

```typescript
public resetResourceArn(): void
```


#### Properties <a name="Properties" id="Properties"></a>

| **Name** | **Type** | **Description** |
| --- | --- | --- |
| <code><a href="#@cdktn/provider-awscc.amplifygen3IntegrationConfiguration.Amplifygen3IntegrationConfigurationResourceConfigurationCustomOutputReference.property.creationStack">creationStack</a></code> | <code>string[]</code> | The creation stack of this resolvable which will be appended to errors thrown during resolution. |
| <code><a href="#@cdktn/provider-awscc.amplifygen3IntegrationConfiguration.Amplifygen3IntegrationConfigurationResourceConfigurationCustomOutputReference.property.fqn">fqn</a></code> | <code>string</code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.amplifygen3IntegrationConfiguration.Amplifygen3IntegrationConfigurationResourceConfigurationCustomOutputReference.property.resourceArnInput">resourceArnInput</a></code> | <code>string</code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.amplifygen3IntegrationConfiguration.Amplifygen3IntegrationConfigurationResourceConfigurationCustomOutputReference.property.resourceArn">resourceArn</a></code> | <code>string</code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.amplifygen3IntegrationConfiguration.Amplifygen3IntegrationConfigurationResourceConfigurationCustomOutputReference.property.internalValue">internalValue</a></code> | <code>cdktn.IResolvable \| <a href="#@cdktn/provider-awscc.amplifygen3IntegrationConfiguration.Amplifygen3IntegrationConfigurationResourceConfigurationCustom">Amplifygen3IntegrationConfigurationResourceConfigurationCustom</a></code> | *No description.* |

---

##### `creationStack`<sup>Required</sup> <a name="creationStack" id="@cdktn/provider-awscc.amplifygen3IntegrationConfiguration.Amplifygen3IntegrationConfigurationResourceConfigurationCustomOutputReference.property.creationStack"></a>

```typescript
public readonly creationStack: string[];
```

- *Type:* string[]

The creation stack of this resolvable which will be appended to errors thrown during resolution.

If this returns an empty array the stack will not be attached.

---

##### `fqn`<sup>Required</sup> <a name="fqn" id="@cdktn/provider-awscc.amplifygen3IntegrationConfiguration.Amplifygen3IntegrationConfigurationResourceConfigurationCustomOutputReference.property.fqn"></a>

```typescript
public readonly fqn: string;
```

- *Type:* string

---

##### `resourceArnInput`<sup>Optional</sup> <a name="resourceArnInput" id="@cdktn/provider-awscc.amplifygen3IntegrationConfiguration.Amplifygen3IntegrationConfigurationResourceConfigurationCustomOutputReference.property.resourceArnInput"></a>

```typescript
public readonly resourceArnInput: string;
```

- *Type:* string

---

##### `resourceArn`<sup>Required</sup> <a name="resourceArn" id="@cdktn/provider-awscc.amplifygen3IntegrationConfiguration.Amplifygen3IntegrationConfigurationResourceConfigurationCustomOutputReference.property.resourceArn"></a>

```typescript
public readonly resourceArn: string;
```

- *Type:* string

---

##### `internalValue`<sup>Optional</sup> <a name="internalValue" id="@cdktn/provider-awscc.amplifygen3IntegrationConfiguration.Amplifygen3IntegrationConfigurationResourceConfigurationCustomOutputReference.property.internalValue"></a>

```typescript
public readonly internalValue: IResolvable | Amplifygen3IntegrationConfigurationResourceConfigurationCustom;
```

- *Type:* cdktn.IResolvable | <a href="#@cdktn/provider-awscc.amplifygen3IntegrationConfiguration.Amplifygen3IntegrationConfigurationResourceConfigurationCustom">Amplifygen3IntegrationConfigurationResourceConfigurationCustom</a>

---


### Amplifygen3IntegrationConfigurationResourceConfigurationDsqlOutputReference <a name="Amplifygen3IntegrationConfigurationResourceConfigurationDsqlOutputReference" id="@cdktn/provider-awscc.amplifygen3IntegrationConfiguration.Amplifygen3IntegrationConfigurationResourceConfigurationDsqlOutputReference"></a>

- *Implements:* cdktn.IInterpolatingParent, cdktn.IResolvable, cdktn.ITerraformAddressable

#### Initializers <a name="Initializers" id="@cdktn/provider-awscc.amplifygen3IntegrationConfiguration.Amplifygen3IntegrationConfigurationResourceConfigurationDsqlOutputReference.Initializer"></a>

```typescript
import { amplifygen3IntegrationConfiguration } from '@cdktn/provider-awscc'

new amplifygen3IntegrationConfiguration.Amplifygen3IntegrationConfigurationResourceConfigurationDsqlOutputReference(terraformResource: IInterpolatingParent, terraformAttribute: string)
```

| **Name** | **Type** | **Description** |
| --- | --- | --- |
| <code><a href="#@cdktn/provider-awscc.amplifygen3IntegrationConfiguration.Amplifygen3IntegrationConfigurationResourceConfigurationDsqlOutputReference.Initializer.parameter.terraformResource">terraformResource</a></code> | <code>cdktn.IInterpolatingParent</code> | The parent resource. |
| <code><a href="#@cdktn/provider-awscc.amplifygen3IntegrationConfiguration.Amplifygen3IntegrationConfigurationResourceConfigurationDsqlOutputReference.Initializer.parameter.terraformAttribute">terraformAttribute</a></code> | <code>string</code> | The attribute on the parent resource this class is referencing. |

---

##### `terraformResource`<sup>Required</sup> <a name="terraformResource" id="@cdktn/provider-awscc.amplifygen3IntegrationConfiguration.Amplifygen3IntegrationConfigurationResourceConfigurationDsqlOutputReference.Initializer.parameter.terraformResource"></a>

- *Type:* cdktn.IInterpolatingParent

The parent resource.

---

##### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-awscc.amplifygen3IntegrationConfiguration.Amplifygen3IntegrationConfigurationResourceConfigurationDsqlOutputReference.Initializer.parameter.terraformAttribute"></a>

- *Type:* string

The attribute on the parent resource this class is referencing.

---

#### Methods <a name="Methods" id="Methods"></a>

| **Name** | **Description** |
| --- | --- |
| <code><a href="#@cdktn/provider-awscc.amplifygen3IntegrationConfiguration.Amplifygen3IntegrationConfigurationResourceConfigurationDsqlOutputReference.computeFqn">computeFqn</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.amplifygen3IntegrationConfiguration.Amplifygen3IntegrationConfigurationResourceConfigurationDsqlOutputReference.getAnyMapAttribute">getAnyMapAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.amplifygen3IntegrationConfiguration.Amplifygen3IntegrationConfigurationResourceConfigurationDsqlOutputReference.getBooleanAttribute">getBooleanAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.amplifygen3IntegrationConfiguration.Amplifygen3IntegrationConfigurationResourceConfigurationDsqlOutputReference.getBooleanMapAttribute">getBooleanMapAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.amplifygen3IntegrationConfiguration.Amplifygen3IntegrationConfigurationResourceConfigurationDsqlOutputReference.getListAttribute">getListAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.amplifygen3IntegrationConfiguration.Amplifygen3IntegrationConfigurationResourceConfigurationDsqlOutputReference.getNumberAttribute">getNumberAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.amplifygen3IntegrationConfiguration.Amplifygen3IntegrationConfigurationResourceConfigurationDsqlOutputReference.getNumberListAttribute">getNumberListAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.amplifygen3IntegrationConfiguration.Amplifygen3IntegrationConfigurationResourceConfigurationDsqlOutputReference.getNumberMapAttribute">getNumberMapAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.amplifygen3IntegrationConfiguration.Amplifygen3IntegrationConfigurationResourceConfigurationDsqlOutputReference.getStringAttribute">getStringAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.amplifygen3IntegrationConfiguration.Amplifygen3IntegrationConfigurationResourceConfigurationDsqlOutputReference.getStringMapAttribute">getStringMapAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.amplifygen3IntegrationConfiguration.Amplifygen3IntegrationConfigurationResourceConfigurationDsqlOutputReference.interpolationForAttribute">interpolationForAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.amplifygen3IntegrationConfiguration.Amplifygen3IntegrationConfigurationResourceConfigurationDsqlOutputReference.resolve">resolve</a></code> | Produce the Token's value at resolution time. |
| <code><a href="#@cdktn/provider-awscc.amplifygen3IntegrationConfiguration.Amplifygen3IntegrationConfigurationResourceConfigurationDsqlOutputReference.toString">toString</a></code> | Return a string representation of this resolvable object. |
| <code><a href="#@cdktn/provider-awscc.amplifygen3IntegrationConfiguration.Amplifygen3IntegrationConfigurationResourceConfigurationDsqlOutputReference.resetClusterArn">resetClusterArn</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.amplifygen3IntegrationConfiguration.Amplifygen3IntegrationConfigurationResourceConfigurationDsqlOutputReference.resetDatabaseUser">resetDatabaseUser</a></code> | *No description.* |

---

##### `computeFqn` <a name="computeFqn" id="@cdktn/provider-awscc.amplifygen3IntegrationConfiguration.Amplifygen3IntegrationConfigurationResourceConfigurationDsqlOutputReference.computeFqn"></a>

```typescript
public computeFqn(): string
```

##### `getAnyMapAttribute` <a name="getAnyMapAttribute" id="@cdktn/provider-awscc.amplifygen3IntegrationConfiguration.Amplifygen3IntegrationConfigurationResourceConfigurationDsqlOutputReference.getAnyMapAttribute"></a>

```typescript
public getAnyMapAttribute(terraformAttribute: string): {[ key: string ]: any}
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-awscc.amplifygen3IntegrationConfiguration.Amplifygen3IntegrationConfigurationResourceConfigurationDsqlOutputReference.getAnyMapAttribute.parameter.terraformAttribute"></a>

- *Type:* string

---

##### `getBooleanAttribute` <a name="getBooleanAttribute" id="@cdktn/provider-awscc.amplifygen3IntegrationConfiguration.Amplifygen3IntegrationConfigurationResourceConfigurationDsqlOutputReference.getBooleanAttribute"></a>

```typescript
public getBooleanAttribute(terraformAttribute: string): IResolvable
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-awscc.amplifygen3IntegrationConfiguration.Amplifygen3IntegrationConfigurationResourceConfigurationDsqlOutputReference.getBooleanAttribute.parameter.terraformAttribute"></a>

- *Type:* string

---

##### `getBooleanMapAttribute` <a name="getBooleanMapAttribute" id="@cdktn/provider-awscc.amplifygen3IntegrationConfiguration.Amplifygen3IntegrationConfigurationResourceConfigurationDsqlOutputReference.getBooleanMapAttribute"></a>

```typescript
public getBooleanMapAttribute(terraformAttribute: string): {[ key: string ]: boolean}
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-awscc.amplifygen3IntegrationConfiguration.Amplifygen3IntegrationConfigurationResourceConfigurationDsqlOutputReference.getBooleanMapAttribute.parameter.terraformAttribute"></a>

- *Type:* string

---

##### `getListAttribute` <a name="getListAttribute" id="@cdktn/provider-awscc.amplifygen3IntegrationConfiguration.Amplifygen3IntegrationConfigurationResourceConfigurationDsqlOutputReference.getListAttribute"></a>

```typescript
public getListAttribute(terraformAttribute: string): string[]
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-awscc.amplifygen3IntegrationConfiguration.Amplifygen3IntegrationConfigurationResourceConfigurationDsqlOutputReference.getListAttribute.parameter.terraformAttribute"></a>

- *Type:* string

---

##### `getNumberAttribute` <a name="getNumberAttribute" id="@cdktn/provider-awscc.amplifygen3IntegrationConfiguration.Amplifygen3IntegrationConfigurationResourceConfigurationDsqlOutputReference.getNumberAttribute"></a>

```typescript
public getNumberAttribute(terraformAttribute: string): number
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-awscc.amplifygen3IntegrationConfiguration.Amplifygen3IntegrationConfigurationResourceConfigurationDsqlOutputReference.getNumberAttribute.parameter.terraformAttribute"></a>

- *Type:* string

---

##### `getNumberListAttribute` <a name="getNumberListAttribute" id="@cdktn/provider-awscc.amplifygen3IntegrationConfiguration.Amplifygen3IntegrationConfigurationResourceConfigurationDsqlOutputReference.getNumberListAttribute"></a>

```typescript
public getNumberListAttribute(terraformAttribute: string): number[]
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-awscc.amplifygen3IntegrationConfiguration.Amplifygen3IntegrationConfigurationResourceConfigurationDsqlOutputReference.getNumberListAttribute.parameter.terraformAttribute"></a>

- *Type:* string

---

##### `getNumberMapAttribute` <a name="getNumberMapAttribute" id="@cdktn/provider-awscc.amplifygen3IntegrationConfiguration.Amplifygen3IntegrationConfigurationResourceConfigurationDsqlOutputReference.getNumberMapAttribute"></a>

```typescript
public getNumberMapAttribute(terraformAttribute: string): {[ key: string ]: number}
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-awscc.amplifygen3IntegrationConfiguration.Amplifygen3IntegrationConfigurationResourceConfigurationDsqlOutputReference.getNumberMapAttribute.parameter.terraformAttribute"></a>

- *Type:* string

---

##### `getStringAttribute` <a name="getStringAttribute" id="@cdktn/provider-awscc.amplifygen3IntegrationConfiguration.Amplifygen3IntegrationConfigurationResourceConfigurationDsqlOutputReference.getStringAttribute"></a>

```typescript
public getStringAttribute(terraformAttribute: string): string
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-awscc.amplifygen3IntegrationConfiguration.Amplifygen3IntegrationConfigurationResourceConfigurationDsqlOutputReference.getStringAttribute.parameter.terraformAttribute"></a>

- *Type:* string

---

##### `getStringMapAttribute` <a name="getStringMapAttribute" id="@cdktn/provider-awscc.amplifygen3IntegrationConfiguration.Amplifygen3IntegrationConfigurationResourceConfigurationDsqlOutputReference.getStringMapAttribute"></a>

```typescript
public getStringMapAttribute(terraformAttribute: string): {[ key: string ]: string}
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-awscc.amplifygen3IntegrationConfiguration.Amplifygen3IntegrationConfigurationResourceConfigurationDsqlOutputReference.getStringMapAttribute.parameter.terraformAttribute"></a>

- *Type:* string

---

##### `interpolationForAttribute` <a name="interpolationForAttribute" id="@cdktn/provider-awscc.amplifygen3IntegrationConfiguration.Amplifygen3IntegrationConfigurationResourceConfigurationDsqlOutputReference.interpolationForAttribute"></a>

```typescript
public interpolationForAttribute(property: string): IResolvable
```

###### `property`<sup>Required</sup> <a name="property" id="@cdktn/provider-awscc.amplifygen3IntegrationConfiguration.Amplifygen3IntegrationConfigurationResourceConfigurationDsqlOutputReference.interpolationForAttribute.parameter.property"></a>

- *Type:* string

---

##### `resolve` <a name="resolve" id="@cdktn/provider-awscc.amplifygen3IntegrationConfiguration.Amplifygen3IntegrationConfigurationResourceConfigurationDsqlOutputReference.resolve"></a>

```typescript
public resolve(_context: IResolveContext): any
```

Produce the Token's value at resolution time.

###### `_context`<sup>Required</sup> <a name="_context" id="@cdktn/provider-awscc.amplifygen3IntegrationConfiguration.Amplifygen3IntegrationConfigurationResourceConfigurationDsqlOutputReference.resolve.parameter._context"></a>

- *Type:* cdktn.IResolveContext

---

##### `toString` <a name="toString" id="@cdktn/provider-awscc.amplifygen3IntegrationConfiguration.Amplifygen3IntegrationConfigurationResourceConfigurationDsqlOutputReference.toString"></a>

```typescript
public toString(): string
```

Return a string representation of this resolvable object.

Returns a reversible string representation.

##### `resetClusterArn` <a name="resetClusterArn" id="@cdktn/provider-awscc.amplifygen3IntegrationConfiguration.Amplifygen3IntegrationConfigurationResourceConfigurationDsqlOutputReference.resetClusterArn"></a>

```typescript
public resetClusterArn(): void
```

##### `resetDatabaseUser` <a name="resetDatabaseUser" id="@cdktn/provider-awscc.amplifygen3IntegrationConfiguration.Amplifygen3IntegrationConfigurationResourceConfigurationDsqlOutputReference.resetDatabaseUser"></a>

```typescript
public resetDatabaseUser(): void
```


#### Properties <a name="Properties" id="Properties"></a>

| **Name** | **Type** | **Description** |
| --- | --- | --- |
| <code><a href="#@cdktn/provider-awscc.amplifygen3IntegrationConfiguration.Amplifygen3IntegrationConfigurationResourceConfigurationDsqlOutputReference.property.creationStack">creationStack</a></code> | <code>string[]</code> | The creation stack of this resolvable which will be appended to errors thrown during resolution. |
| <code><a href="#@cdktn/provider-awscc.amplifygen3IntegrationConfiguration.Amplifygen3IntegrationConfigurationResourceConfigurationDsqlOutputReference.property.fqn">fqn</a></code> | <code>string</code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.amplifygen3IntegrationConfiguration.Amplifygen3IntegrationConfigurationResourceConfigurationDsqlOutputReference.property.clusterArnInput">clusterArnInput</a></code> | <code>string</code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.amplifygen3IntegrationConfiguration.Amplifygen3IntegrationConfigurationResourceConfigurationDsqlOutputReference.property.databaseUserInput">databaseUserInput</a></code> | <code>string</code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.amplifygen3IntegrationConfiguration.Amplifygen3IntegrationConfigurationResourceConfigurationDsqlOutputReference.property.clusterArn">clusterArn</a></code> | <code>string</code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.amplifygen3IntegrationConfiguration.Amplifygen3IntegrationConfigurationResourceConfigurationDsqlOutputReference.property.databaseUser">databaseUser</a></code> | <code>string</code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.amplifygen3IntegrationConfiguration.Amplifygen3IntegrationConfigurationResourceConfigurationDsqlOutputReference.property.internalValue">internalValue</a></code> | <code>cdktn.IResolvable \| <a href="#@cdktn/provider-awscc.amplifygen3IntegrationConfiguration.Amplifygen3IntegrationConfigurationResourceConfigurationDsql">Amplifygen3IntegrationConfigurationResourceConfigurationDsql</a></code> | *No description.* |

---

##### `creationStack`<sup>Required</sup> <a name="creationStack" id="@cdktn/provider-awscc.amplifygen3IntegrationConfiguration.Amplifygen3IntegrationConfigurationResourceConfigurationDsqlOutputReference.property.creationStack"></a>

```typescript
public readonly creationStack: string[];
```

- *Type:* string[]

The creation stack of this resolvable which will be appended to errors thrown during resolution.

If this returns an empty array the stack will not be attached.

---

##### `fqn`<sup>Required</sup> <a name="fqn" id="@cdktn/provider-awscc.amplifygen3IntegrationConfiguration.Amplifygen3IntegrationConfigurationResourceConfigurationDsqlOutputReference.property.fqn"></a>

```typescript
public readonly fqn: string;
```

- *Type:* string

---

##### `clusterArnInput`<sup>Optional</sup> <a name="clusterArnInput" id="@cdktn/provider-awscc.amplifygen3IntegrationConfiguration.Amplifygen3IntegrationConfigurationResourceConfigurationDsqlOutputReference.property.clusterArnInput"></a>

```typescript
public readonly clusterArnInput: string;
```

- *Type:* string

---

##### `databaseUserInput`<sup>Optional</sup> <a name="databaseUserInput" id="@cdktn/provider-awscc.amplifygen3IntegrationConfiguration.Amplifygen3IntegrationConfigurationResourceConfigurationDsqlOutputReference.property.databaseUserInput"></a>

```typescript
public readonly databaseUserInput: string;
```

- *Type:* string

---

##### `clusterArn`<sup>Required</sup> <a name="clusterArn" id="@cdktn/provider-awscc.amplifygen3IntegrationConfiguration.Amplifygen3IntegrationConfigurationResourceConfigurationDsqlOutputReference.property.clusterArn"></a>

```typescript
public readonly clusterArn: string;
```

- *Type:* string

---

##### `databaseUser`<sup>Required</sup> <a name="databaseUser" id="@cdktn/provider-awscc.amplifygen3IntegrationConfiguration.Amplifygen3IntegrationConfigurationResourceConfigurationDsqlOutputReference.property.databaseUser"></a>

```typescript
public readonly databaseUser: string;
```

- *Type:* string

---

##### `internalValue`<sup>Optional</sup> <a name="internalValue" id="@cdktn/provider-awscc.amplifygen3IntegrationConfiguration.Amplifygen3IntegrationConfigurationResourceConfigurationDsqlOutputReference.property.internalValue"></a>

```typescript
public readonly internalValue: IResolvable | Amplifygen3IntegrationConfigurationResourceConfigurationDsql;
```

- *Type:* cdktn.IResolvable | <a href="#@cdktn/provider-awscc.amplifygen3IntegrationConfiguration.Amplifygen3IntegrationConfigurationResourceConfigurationDsql">Amplifygen3IntegrationConfigurationResourceConfigurationDsql</a>

---


### Amplifygen3IntegrationConfigurationResourceConfigurationOutputReference <a name="Amplifygen3IntegrationConfigurationResourceConfigurationOutputReference" id="@cdktn/provider-awscc.amplifygen3IntegrationConfiguration.Amplifygen3IntegrationConfigurationResourceConfigurationOutputReference"></a>

- *Implements:* cdktn.IInterpolatingParent, cdktn.IResolvable, cdktn.ITerraformAddressable

#### Initializers <a name="Initializers" id="@cdktn/provider-awscc.amplifygen3IntegrationConfiguration.Amplifygen3IntegrationConfigurationResourceConfigurationOutputReference.Initializer"></a>

```typescript
import { amplifygen3IntegrationConfiguration } from '@cdktn/provider-awscc'

new amplifygen3IntegrationConfiguration.Amplifygen3IntegrationConfigurationResourceConfigurationOutputReference(terraformResource: IInterpolatingParent, terraformAttribute: string)
```

| **Name** | **Type** | **Description** |
| --- | --- | --- |
| <code><a href="#@cdktn/provider-awscc.amplifygen3IntegrationConfiguration.Amplifygen3IntegrationConfigurationResourceConfigurationOutputReference.Initializer.parameter.terraformResource">terraformResource</a></code> | <code>cdktn.IInterpolatingParent</code> | The parent resource. |
| <code><a href="#@cdktn/provider-awscc.amplifygen3IntegrationConfiguration.Amplifygen3IntegrationConfigurationResourceConfigurationOutputReference.Initializer.parameter.terraformAttribute">terraformAttribute</a></code> | <code>string</code> | The attribute on the parent resource this class is referencing. |

---

##### `terraformResource`<sup>Required</sup> <a name="terraformResource" id="@cdktn/provider-awscc.amplifygen3IntegrationConfiguration.Amplifygen3IntegrationConfigurationResourceConfigurationOutputReference.Initializer.parameter.terraformResource"></a>

- *Type:* cdktn.IInterpolatingParent

The parent resource.

---

##### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-awscc.amplifygen3IntegrationConfiguration.Amplifygen3IntegrationConfigurationResourceConfigurationOutputReference.Initializer.parameter.terraformAttribute"></a>

- *Type:* string

The attribute on the parent resource this class is referencing.

---

#### Methods <a name="Methods" id="Methods"></a>

| **Name** | **Description** |
| --- | --- |
| <code><a href="#@cdktn/provider-awscc.amplifygen3IntegrationConfiguration.Amplifygen3IntegrationConfigurationResourceConfigurationOutputReference.computeFqn">computeFqn</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.amplifygen3IntegrationConfiguration.Amplifygen3IntegrationConfigurationResourceConfigurationOutputReference.getAnyMapAttribute">getAnyMapAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.amplifygen3IntegrationConfiguration.Amplifygen3IntegrationConfigurationResourceConfigurationOutputReference.getBooleanAttribute">getBooleanAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.amplifygen3IntegrationConfiguration.Amplifygen3IntegrationConfigurationResourceConfigurationOutputReference.getBooleanMapAttribute">getBooleanMapAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.amplifygen3IntegrationConfiguration.Amplifygen3IntegrationConfigurationResourceConfigurationOutputReference.getListAttribute">getListAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.amplifygen3IntegrationConfiguration.Amplifygen3IntegrationConfigurationResourceConfigurationOutputReference.getNumberAttribute">getNumberAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.amplifygen3IntegrationConfiguration.Amplifygen3IntegrationConfigurationResourceConfigurationOutputReference.getNumberListAttribute">getNumberListAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.amplifygen3IntegrationConfiguration.Amplifygen3IntegrationConfigurationResourceConfigurationOutputReference.getNumberMapAttribute">getNumberMapAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.amplifygen3IntegrationConfiguration.Amplifygen3IntegrationConfigurationResourceConfigurationOutputReference.getStringAttribute">getStringAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.amplifygen3IntegrationConfiguration.Amplifygen3IntegrationConfigurationResourceConfigurationOutputReference.getStringMapAttribute">getStringMapAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.amplifygen3IntegrationConfiguration.Amplifygen3IntegrationConfigurationResourceConfigurationOutputReference.interpolationForAttribute">interpolationForAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.amplifygen3IntegrationConfiguration.Amplifygen3IntegrationConfigurationResourceConfigurationOutputReference.resolve">resolve</a></code> | Produce the Token's value at resolution time. |
| <code><a href="#@cdktn/provider-awscc.amplifygen3IntegrationConfiguration.Amplifygen3IntegrationConfigurationResourceConfigurationOutputReference.toString">toString</a></code> | Return a string representation of this resolvable object. |
| <code><a href="#@cdktn/provider-awscc.amplifygen3IntegrationConfiguration.Amplifygen3IntegrationConfigurationResourceConfigurationOutputReference.putBedrock">putBedrock</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.amplifygen3IntegrationConfiguration.Amplifygen3IntegrationConfigurationResourceConfigurationOutputReference.putCustom">putCustom</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.amplifygen3IntegrationConfiguration.Amplifygen3IntegrationConfigurationResourceConfigurationOutputReference.putDsql">putDsql</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.amplifygen3IntegrationConfiguration.Amplifygen3IntegrationConfigurationResourceConfigurationOutputReference.putS3">putS3</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.amplifygen3IntegrationConfiguration.Amplifygen3IntegrationConfigurationResourceConfigurationOutputReference.resetBedrock">resetBedrock</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.amplifygen3IntegrationConfiguration.Amplifygen3IntegrationConfigurationResourceConfigurationOutputReference.resetCustom">resetCustom</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.amplifygen3IntegrationConfiguration.Amplifygen3IntegrationConfigurationResourceConfigurationOutputReference.resetDsql">resetDsql</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.amplifygen3IntegrationConfiguration.Amplifygen3IntegrationConfigurationResourceConfigurationOutputReference.resetS3">resetS3</a></code> | *No description.* |

---

##### `computeFqn` <a name="computeFqn" id="@cdktn/provider-awscc.amplifygen3IntegrationConfiguration.Amplifygen3IntegrationConfigurationResourceConfigurationOutputReference.computeFqn"></a>

```typescript
public computeFqn(): string
```

##### `getAnyMapAttribute` <a name="getAnyMapAttribute" id="@cdktn/provider-awscc.amplifygen3IntegrationConfiguration.Amplifygen3IntegrationConfigurationResourceConfigurationOutputReference.getAnyMapAttribute"></a>

```typescript
public getAnyMapAttribute(terraformAttribute: string): {[ key: string ]: any}
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-awscc.amplifygen3IntegrationConfiguration.Amplifygen3IntegrationConfigurationResourceConfigurationOutputReference.getAnyMapAttribute.parameter.terraformAttribute"></a>

- *Type:* string

---

##### `getBooleanAttribute` <a name="getBooleanAttribute" id="@cdktn/provider-awscc.amplifygen3IntegrationConfiguration.Amplifygen3IntegrationConfigurationResourceConfigurationOutputReference.getBooleanAttribute"></a>

```typescript
public getBooleanAttribute(terraformAttribute: string): IResolvable
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-awscc.amplifygen3IntegrationConfiguration.Amplifygen3IntegrationConfigurationResourceConfigurationOutputReference.getBooleanAttribute.parameter.terraformAttribute"></a>

- *Type:* string

---

##### `getBooleanMapAttribute` <a name="getBooleanMapAttribute" id="@cdktn/provider-awscc.amplifygen3IntegrationConfiguration.Amplifygen3IntegrationConfigurationResourceConfigurationOutputReference.getBooleanMapAttribute"></a>

```typescript
public getBooleanMapAttribute(terraformAttribute: string): {[ key: string ]: boolean}
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-awscc.amplifygen3IntegrationConfiguration.Amplifygen3IntegrationConfigurationResourceConfigurationOutputReference.getBooleanMapAttribute.parameter.terraformAttribute"></a>

- *Type:* string

---

##### `getListAttribute` <a name="getListAttribute" id="@cdktn/provider-awscc.amplifygen3IntegrationConfiguration.Amplifygen3IntegrationConfigurationResourceConfigurationOutputReference.getListAttribute"></a>

```typescript
public getListAttribute(terraformAttribute: string): string[]
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-awscc.amplifygen3IntegrationConfiguration.Amplifygen3IntegrationConfigurationResourceConfigurationOutputReference.getListAttribute.parameter.terraformAttribute"></a>

- *Type:* string

---

##### `getNumberAttribute` <a name="getNumberAttribute" id="@cdktn/provider-awscc.amplifygen3IntegrationConfiguration.Amplifygen3IntegrationConfigurationResourceConfigurationOutputReference.getNumberAttribute"></a>

```typescript
public getNumberAttribute(terraformAttribute: string): number
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-awscc.amplifygen3IntegrationConfiguration.Amplifygen3IntegrationConfigurationResourceConfigurationOutputReference.getNumberAttribute.parameter.terraformAttribute"></a>

- *Type:* string

---

##### `getNumberListAttribute` <a name="getNumberListAttribute" id="@cdktn/provider-awscc.amplifygen3IntegrationConfiguration.Amplifygen3IntegrationConfigurationResourceConfigurationOutputReference.getNumberListAttribute"></a>

```typescript
public getNumberListAttribute(terraformAttribute: string): number[]
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-awscc.amplifygen3IntegrationConfiguration.Amplifygen3IntegrationConfigurationResourceConfigurationOutputReference.getNumberListAttribute.parameter.terraformAttribute"></a>

- *Type:* string

---

##### `getNumberMapAttribute` <a name="getNumberMapAttribute" id="@cdktn/provider-awscc.amplifygen3IntegrationConfiguration.Amplifygen3IntegrationConfigurationResourceConfigurationOutputReference.getNumberMapAttribute"></a>

```typescript
public getNumberMapAttribute(terraformAttribute: string): {[ key: string ]: number}
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-awscc.amplifygen3IntegrationConfiguration.Amplifygen3IntegrationConfigurationResourceConfigurationOutputReference.getNumberMapAttribute.parameter.terraformAttribute"></a>

- *Type:* string

---

##### `getStringAttribute` <a name="getStringAttribute" id="@cdktn/provider-awscc.amplifygen3IntegrationConfiguration.Amplifygen3IntegrationConfigurationResourceConfigurationOutputReference.getStringAttribute"></a>

```typescript
public getStringAttribute(terraformAttribute: string): string
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-awscc.amplifygen3IntegrationConfiguration.Amplifygen3IntegrationConfigurationResourceConfigurationOutputReference.getStringAttribute.parameter.terraformAttribute"></a>

- *Type:* string

---

##### `getStringMapAttribute` <a name="getStringMapAttribute" id="@cdktn/provider-awscc.amplifygen3IntegrationConfiguration.Amplifygen3IntegrationConfigurationResourceConfigurationOutputReference.getStringMapAttribute"></a>

```typescript
public getStringMapAttribute(terraformAttribute: string): {[ key: string ]: string}
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-awscc.amplifygen3IntegrationConfiguration.Amplifygen3IntegrationConfigurationResourceConfigurationOutputReference.getStringMapAttribute.parameter.terraformAttribute"></a>

- *Type:* string

---

##### `interpolationForAttribute` <a name="interpolationForAttribute" id="@cdktn/provider-awscc.amplifygen3IntegrationConfiguration.Amplifygen3IntegrationConfigurationResourceConfigurationOutputReference.interpolationForAttribute"></a>

```typescript
public interpolationForAttribute(property: string): IResolvable
```

###### `property`<sup>Required</sup> <a name="property" id="@cdktn/provider-awscc.amplifygen3IntegrationConfiguration.Amplifygen3IntegrationConfigurationResourceConfigurationOutputReference.interpolationForAttribute.parameter.property"></a>

- *Type:* string

---

##### `resolve` <a name="resolve" id="@cdktn/provider-awscc.amplifygen3IntegrationConfiguration.Amplifygen3IntegrationConfigurationResourceConfigurationOutputReference.resolve"></a>

```typescript
public resolve(_context: IResolveContext): any
```

Produce the Token's value at resolution time.

###### `_context`<sup>Required</sup> <a name="_context" id="@cdktn/provider-awscc.amplifygen3IntegrationConfiguration.Amplifygen3IntegrationConfigurationResourceConfigurationOutputReference.resolve.parameter._context"></a>

- *Type:* cdktn.IResolveContext

---

##### `toString` <a name="toString" id="@cdktn/provider-awscc.amplifygen3IntegrationConfiguration.Amplifygen3IntegrationConfigurationResourceConfigurationOutputReference.toString"></a>

```typescript
public toString(): string
```

Return a string representation of this resolvable object.

Returns a reversible string representation.

##### `putBedrock` <a name="putBedrock" id="@cdktn/provider-awscc.amplifygen3IntegrationConfiguration.Amplifygen3IntegrationConfigurationResourceConfigurationOutputReference.putBedrock"></a>

```typescript
public putBedrock(value: Amplifygen3IntegrationConfigurationResourceConfigurationBedrock): void
```

###### `value`<sup>Required</sup> <a name="value" id="@cdktn/provider-awscc.amplifygen3IntegrationConfiguration.Amplifygen3IntegrationConfigurationResourceConfigurationOutputReference.putBedrock.parameter.value"></a>

- *Type:* <a href="#@cdktn/provider-awscc.amplifygen3IntegrationConfiguration.Amplifygen3IntegrationConfigurationResourceConfigurationBedrock">Amplifygen3IntegrationConfigurationResourceConfigurationBedrock</a>

---

##### `putCustom` <a name="putCustom" id="@cdktn/provider-awscc.amplifygen3IntegrationConfiguration.Amplifygen3IntegrationConfigurationResourceConfigurationOutputReference.putCustom"></a>

```typescript
public putCustom(value: Amplifygen3IntegrationConfigurationResourceConfigurationCustom): void
```

###### `value`<sup>Required</sup> <a name="value" id="@cdktn/provider-awscc.amplifygen3IntegrationConfiguration.Amplifygen3IntegrationConfigurationResourceConfigurationOutputReference.putCustom.parameter.value"></a>

- *Type:* <a href="#@cdktn/provider-awscc.amplifygen3IntegrationConfiguration.Amplifygen3IntegrationConfigurationResourceConfigurationCustom">Amplifygen3IntegrationConfigurationResourceConfigurationCustom</a>

---

##### `putDsql` <a name="putDsql" id="@cdktn/provider-awscc.amplifygen3IntegrationConfiguration.Amplifygen3IntegrationConfigurationResourceConfigurationOutputReference.putDsql"></a>

```typescript
public putDsql(value: Amplifygen3IntegrationConfigurationResourceConfigurationDsql): void
```

###### `value`<sup>Required</sup> <a name="value" id="@cdktn/provider-awscc.amplifygen3IntegrationConfiguration.Amplifygen3IntegrationConfigurationResourceConfigurationOutputReference.putDsql.parameter.value"></a>

- *Type:* <a href="#@cdktn/provider-awscc.amplifygen3IntegrationConfiguration.Amplifygen3IntegrationConfigurationResourceConfigurationDsql">Amplifygen3IntegrationConfigurationResourceConfigurationDsql</a>

---

##### `putS3` <a name="putS3" id="@cdktn/provider-awscc.amplifygen3IntegrationConfiguration.Amplifygen3IntegrationConfigurationResourceConfigurationOutputReference.putS3"></a>

```typescript
public putS3(value: Amplifygen3IntegrationConfigurationResourceConfigurationS3): void
```

###### `value`<sup>Required</sup> <a name="value" id="@cdktn/provider-awscc.amplifygen3IntegrationConfiguration.Amplifygen3IntegrationConfigurationResourceConfigurationOutputReference.putS3.parameter.value"></a>

- *Type:* <a href="#@cdktn/provider-awscc.amplifygen3IntegrationConfiguration.Amplifygen3IntegrationConfigurationResourceConfigurationS3">Amplifygen3IntegrationConfigurationResourceConfigurationS3</a>

---

##### `resetBedrock` <a name="resetBedrock" id="@cdktn/provider-awscc.amplifygen3IntegrationConfiguration.Amplifygen3IntegrationConfigurationResourceConfigurationOutputReference.resetBedrock"></a>

```typescript
public resetBedrock(): void
```

##### `resetCustom` <a name="resetCustom" id="@cdktn/provider-awscc.amplifygen3IntegrationConfiguration.Amplifygen3IntegrationConfigurationResourceConfigurationOutputReference.resetCustom"></a>

```typescript
public resetCustom(): void
```

##### `resetDsql` <a name="resetDsql" id="@cdktn/provider-awscc.amplifygen3IntegrationConfiguration.Amplifygen3IntegrationConfigurationResourceConfigurationOutputReference.resetDsql"></a>

```typescript
public resetDsql(): void
```

##### `resetS3` <a name="resetS3" id="@cdktn/provider-awscc.amplifygen3IntegrationConfiguration.Amplifygen3IntegrationConfigurationResourceConfigurationOutputReference.resetS3"></a>

```typescript
public resetS3(): void
```


#### Properties <a name="Properties" id="Properties"></a>

| **Name** | **Type** | **Description** |
| --- | --- | --- |
| <code><a href="#@cdktn/provider-awscc.amplifygen3IntegrationConfiguration.Amplifygen3IntegrationConfigurationResourceConfigurationOutputReference.property.creationStack">creationStack</a></code> | <code>string[]</code> | The creation stack of this resolvable which will be appended to errors thrown during resolution. |
| <code><a href="#@cdktn/provider-awscc.amplifygen3IntegrationConfiguration.Amplifygen3IntegrationConfigurationResourceConfigurationOutputReference.property.fqn">fqn</a></code> | <code>string</code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.amplifygen3IntegrationConfiguration.Amplifygen3IntegrationConfigurationResourceConfigurationOutputReference.property.bedrock">bedrock</a></code> | <code><a href="#@cdktn/provider-awscc.amplifygen3IntegrationConfiguration.Amplifygen3IntegrationConfigurationResourceConfigurationBedrockOutputReference">Amplifygen3IntegrationConfigurationResourceConfigurationBedrockOutputReference</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.amplifygen3IntegrationConfiguration.Amplifygen3IntegrationConfigurationResourceConfigurationOutputReference.property.custom">custom</a></code> | <code><a href="#@cdktn/provider-awscc.amplifygen3IntegrationConfiguration.Amplifygen3IntegrationConfigurationResourceConfigurationCustomOutputReference">Amplifygen3IntegrationConfigurationResourceConfigurationCustomOutputReference</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.amplifygen3IntegrationConfiguration.Amplifygen3IntegrationConfigurationResourceConfigurationOutputReference.property.dsql">dsql</a></code> | <code><a href="#@cdktn/provider-awscc.amplifygen3IntegrationConfiguration.Amplifygen3IntegrationConfigurationResourceConfigurationDsqlOutputReference">Amplifygen3IntegrationConfigurationResourceConfigurationDsqlOutputReference</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.amplifygen3IntegrationConfiguration.Amplifygen3IntegrationConfigurationResourceConfigurationOutputReference.property.s3">s3</a></code> | <code><a href="#@cdktn/provider-awscc.amplifygen3IntegrationConfiguration.Amplifygen3IntegrationConfigurationResourceConfigurationS3OutputReference">Amplifygen3IntegrationConfigurationResourceConfigurationS3OutputReference</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.amplifygen3IntegrationConfiguration.Amplifygen3IntegrationConfigurationResourceConfigurationOutputReference.property.bedrockInput">bedrockInput</a></code> | <code>cdktn.IResolvable \| <a href="#@cdktn/provider-awscc.amplifygen3IntegrationConfiguration.Amplifygen3IntegrationConfigurationResourceConfigurationBedrock">Amplifygen3IntegrationConfigurationResourceConfigurationBedrock</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.amplifygen3IntegrationConfiguration.Amplifygen3IntegrationConfigurationResourceConfigurationOutputReference.property.customInput">customInput</a></code> | <code>cdktn.IResolvable \| <a href="#@cdktn/provider-awscc.amplifygen3IntegrationConfiguration.Amplifygen3IntegrationConfigurationResourceConfigurationCustom">Amplifygen3IntegrationConfigurationResourceConfigurationCustom</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.amplifygen3IntegrationConfiguration.Amplifygen3IntegrationConfigurationResourceConfigurationOutputReference.property.dsqlInput">dsqlInput</a></code> | <code>cdktn.IResolvable \| <a href="#@cdktn/provider-awscc.amplifygen3IntegrationConfiguration.Amplifygen3IntegrationConfigurationResourceConfigurationDsql">Amplifygen3IntegrationConfigurationResourceConfigurationDsql</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.amplifygen3IntegrationConfiguration.Amplifygen3IntegrationConfigurationResourceConfigurationOutputReference.property.s3Input">s3Input</a></code> | <code>cdktn.IResolvable \| <a href="#@cdktn/provider-awscc.amplifygen3IntegrationConfiguration.Amplifygen3IntegrationConfigurationResourceConfigurationS3">Amplifygen3IntegrationConfigurationResourceConfigurationS3</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.amplifygen3IntegrationConfiguration.Amplifygen3IntegrationConfigurationResourceConfigurationOutputReference.property.internalValue">internalValue</a></code> | <code>cdktn.IResolvable \| <a href="#@cdktn/provider-awscc.amplifygen3IntegrationConfiguration.Amplifygen3IntegrationConfigurationResourceConfiguration">Amplifygen3IntegrationConfigurationResourceConfiguration</a></code> | *No description.* |

---

##### `creationStack`<sup>Required</sup> <a name="creationStack" id="@cdktn/provider-awscc.amplifygen3IntegrationConfiguration.Amplifygen3IntegrationConfigurationResourceConfigurationOutputReference.property.creationStack"></a>

```typescript
public readonly creationStack: string[];
```

- *Type:* string[]

The creation stack of this resolvable which will be appended to errors thrown during resolution.

If this returns an empty array the stack will not be attached.

---

##### `fqn`<sup>Required</sup> <a name="fqn" id="@cdktn/provider-awscc.amplifygen3IntegrationConfiguration.Amplifygen3IntegrationConfigurationResourceConfigurationOutputReference.property.fqn"></a>

```typescript
public readonly fqn: string;
```

- *Type:* string

---

##### `bedrock`<sup>Required</sup> <a name="bedrock" id="@cdktn/provider-awscc.amplifygen3IntegrationConfiguration.Amplifygen3IntegrationConfigurationResourceConfigurationOutputReference.property.bedrock"></a>

```typescript
public readonly bedrock: Amplifygen3IntegrationConfigurationResourceConfigurationBedrockOutputReference;
```

- *Type:* <a href="#@cdktn/provider-awscc.amplifygen3IntegrationConfiguration.Amplifygen3IntegrationConfigurationResourceConfigurationBedrockOutputReference">Amplifygen3IntegrationConfigurationResourceConfigurationBedrockOutputReference</a>

---

##### `custom`<sup>Required</sup> <a name="custom" id="@cdktn/provider-awscc.amplifygen3IntegrationConfiguration.Amplifygen3IntegrationConfigurationResourceConfigurationOutputReference.property.custom"></a>

```typescript
public readonly custom: Amplifygen3IntegrationConfigurationResourceConfigurationCustomOutputReference;
```

- *Type:* <a href="#@cdktn/provider-awscc.amplifygen3IntegrationConfiguration.Amplifygen3IntegrationConfigurationResourceConfigurationCustomOutputReference">Amplifygen3IntegrationConfigurationResourceConfigurationCustomOutputReference</a>

---

##### `dsql`<sup>Required</sup> <a name="dsql" id="@cdktn/provider-awscc.amplifygen3IntegrationConfiguration.Amplifygen3IntegrationConfigurationResourceConfigurationOutputReference.property.dsql"></a>

```typescript
public readonly dsql: Amplifygen3IntegrationConfigurationResourceConfigurationDsqlOutputReference;
```

- *Type:* <a href="#@cdktn/provider-awscc.amplifygen3IntegrationConfiguration.Amplifygen3IntegrationConfigurationResourceConfigurationDsqlOutputReference">Amplifygen3IntegrationConfigurationResourceConfigurationDsqlOutputReference</a>

---

##### `s3`<sup>Required</sup> <a name="s3" id="@cdktn/provider-awscc.amplifygen3IntegrationConfiguration.Amplifygen3IntegrationConfigurationResourceConfigurationOutputReference.property.s3"></a>

```typescript
public readonly s3: Amplifygen3IntegrationConfigurationResourceConfigurationS3OutputReference;
```

- *Type:* <a href="#@cdktn/provider-awscc.amplifygen3IntegrationConfiguration.Amplifygen3IntegrationConfigurationResourceConfigurationS3OutputReference">Amplifygen3IntegrationConfigurationResourceConfigurationS3OutputReference</a>

---

##### `bedrockInput`<sup>Optional</sup> <a name="bedrockInput" id="@cdktn/provider-awscc.amplifygen3IntegrationConfiguration.Amplifygen3IntegrationConfigurationResourceConfigurationOutputReference.property.bedrockInput"></a>

```typescript
public readonly bedrockInput: IResolvable | Amplifygen3IntegrationConfigurationResourceConfigurationBedrock;
```

- *Type:* cdktn.IResolvable | <a href="#@cdktn/provider-awscc.amplifygen3IntegrationConfiguration.Amplifygen3IntegrationConfigurationResourceConfigurationBedrock">Amplifygen3IntegrationConfigurationResourceConfigurationBedrock</a>

---

##### `customInput`<sup>Optional</sup> <a name="customInput" id="@cdktn/provider-awscc.amplifygen3IntegrationConfiguration.Amplifygen3IntegrationConfigurationResourceConfigurationOutputReference.property.customInput"></a>

```typescript
public readonly customInput: IResolvable | Amplifygen3IntegrationConfigurationResourceConfigurationCustom;
```

- *Type:* cdktn.IResolvable | <a href="#@cdktn/provider-awscc.amplifygen3IntegrationConfiguration.Amplifygen3IntegrationConfigurationResourceConfigurationCustom">Amplifygen3IntegrationConfigurationResourceConfigurationCustom</a>

---

##### `dsqlInput`<sup>Optional</sup> <a name="dsqlInput" id="@cdktn/provider-awscc.amplifygen3IntegrationConfiguration.Amplifygen3IntegrationConfigurationResourceConfigurationOutputReference.property.dsqlInput"></a>

```typescript
public readonly dsqlInput: IResolvable | Amplifygen3IntegrationConfigurationResourceConfigurationDsql;
```

- *Type:* cdktn.IResolvable | <a href="#@cdktn/provider-awscc.amplifygen3IntegrationConfiguration.Amplifygen3IntegrationConfigurationResourceConfigurationDsql">Amplifygen3IntegrationConfigurationResourceConfigurationDsql</a>

---

##### `s3Input`<sup>Optional</sup> <a name="s3Input" id="@cdktn/provider-awscc.amplifygen3IntegrationConfiguration.Amplifygen3IntegrationConfigurationResourceConfigurationOutputReference.property.s3Input"></a>

```typescript
public readonly s3Input: IResolvable | Amplifygen3IntegrationConfigurationResourceConfigurationS3;
```

- *Type:* cdktn.IResolvable | <a href="#@cdktn/provider-awscc.amplifygen3IntegrationConfiguration.Amplifygen3IntegrationConfigurationResourceConfigurationS3">Amplifygen3IntegrationConfigurationResourceConfigurationS3</a>

---

##### `internalValue`<sup>Optional</sup> <a name="internalValue" id="@cdktn/provider-awscc.amplifygen3IntegrationConfiguration.Amplifygen3IntegrationConfigurationResourceConfigurationOutputReference.property.internalValue"></a>

```typescript
public readonly internalValue: IResolvable | Amplifygen3IntegrationConfigurationResourceConfiguration;
```

- *Type:* cdktn.IResolvable | <a href="#@cdktn/provider-awscc.amplifygen3IntegrationConfiguration.Amplifygen3IntegrationConfigurationResourceConfiguration">Amplifygen3IntegrationConfigurationResourceConfiguration</a>

---


### Amplifygen3IntegrationConfigurationResourceConfigurationS3OutputReference <a name="Amplifygen3IntegrationConfigurationResourceConfigurationS3OutputReference" id="@cdktn/provider-awscc.amplifygen3IntegrationConfiguration.Amplifygen3IntegrationConfigurationResourceConfigurationS3OutputReference"></a>

- *Implements:* cdktn.IInterpolatingParent, cdktn.IResolvable, cdktn.ITerraformAddressable

#### Initializers <a name="Initializers" id="@cdktn/provider-awscc.amplifygen3IntegrationConfiguration.Amplifygen3IntegrationConfigurationResourceConfigurationS3OutputReference.Initializer"></a>

```typescript
import { amplifygen3IntegrationConfiguration } from '@cdktn/provider-awscc'

new amplifygen3IntegrationConfiguration.Amplifygen3IntegrationConfigurationResourceConfigurationS3OutputReference(terraformResource: IInterpolatingParent, terraformAttribute: string)
```

| **Name** | **Type** | **Description** |
| --- | --- | --- |
| <code><a href="#@cdktn/provider-awscc.amplifygen3IntegrationConfiguration.Amplifygen3IntegrationConfigurationResourceConfigurationS3OutputReference.Initializer.parameter.terraformResource">terraformResource</a></code> | <code>cdktn.IInterpolatingParent</code> | The parent resource. |
| <code><a href="#@cdktn/provider-awscc.amplifygen3IntegrationConfiguration.Amplifygen3IntegrationConfigurationResourceConfigurationS3OutputReference.Initializer.parameter.terraformAttribute">terraformAttribute</a></code> | <code>string</code> | The attribute on the parent resource this class is referencing. |

---

##### `terraformResource`<sup>Required</sup> <a name="terraformResource" id="@cdktn/provider-awscc.amplifygen3IntegrationConfiguration.Amplifygen3IntegrationConfigurationResourceConfigurationS3OutputReference.Initializer.parameter.terraformResource"></a>

- *Type:* cdktn.IInterpolatingParent

The parent resource.

---

##### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-awscc.amplifygen3IntegrationConfiguration.Amplifygen3IntegrationConfigurationResourceConfigurationS3OutputReference.Initializer.parameter.terraformAttribute"></a>

- *Type:* string

The attribute on the parent resource this class is referencing.

---

#### Methods <a name="Methods" id="Methods"></a>

| **Name** | **Description** |
| --- | --- |
| <code><a href="#@cdktn/provider-awscc.amplifygen3IntegrationConfiguration.Amplifygen3IntegrationConfigurationResourceConfigurationS3OutputReference.computeFqn">computeFqn</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.amplifygen3IntegrationConfiguration.Amplifygen3IntegrationConfigurationResourceConfigurationS3OutputReference.getAnyMapAttribute">getAnyMapAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.amplifygen3IntegrationConfiguration.Amplifygen3IntegrationConfigurationResourceConfigurationS3OutputReference.getBooleanAttribute">getBooleanAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.amplifygen3IntegrationConfiguration.Amplifygen3IntegrationConfigurationResourceConfigurationS3OutputReference.getBooleanMapAttribute">getBooleanMapAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.amplifygen3IntegrationConfiguration.Amplifygen3IntegrationConfigurationResourceConfigurationS3OutputReference.getListAttribute">getListAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.amplifygen3IntegrationConfiguration.Amplifygen3IntegrationConfigurationResourceConfigurationS3OutputReference.getNumberAttribute">getNumberAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.amplifygen3IntegrationConfiguration.Amplifygen3IntegrationConfigurationResourceConfigurationS3OutputReference.getNumberListAttribute">getNumberListAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.amplifygen3IntegrationConfiguration.Amplifygen3IntegrationConfigurationResourceConfigurationS3OutputReference.getNumberMapAttribute">getNumberMapAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.amplifygen3IntegrationConfiguration.Amplifygen3IntegrationConfigurationResourceConfigurationS3OutputReference.getStringAttribute">getStringAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.amplifygen3IntegrationConfiguration.Amplifygen3IntegrationConfigurationResourceConfigurationS3OutputReference.getStringMapAttribute">getStringMapAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.amplifygen3IntegrationConfiguration.Amplifygen3IntegrationConfigurationResourceConfigurationS3OutputReference.interpolationForAttribute">interpolationForAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.amplifygen3IntegrationConfiguration.Amplifygen3IntegrationConfigurationResourceConfigurationS3OutputReference.resolve">resolve</a></code> | Produce the Token's value at resolution time. |
| <code><a href="#@cdktn/provider-awscc.amplifygen3IntegrationConfiguration.Amplifygen3IntegrationConfigurationResourceConfigurationS3OutputReference.toString">toString</a></code> | Return a string representation of this resolvable object. |
| <code><a href="#@cdktn/provider-awscc.amplifygen3IntegrationConfiguration.Amplifygen3IntegrationConfigurationResourceConfigurationS3OutputReference.resetBucketArn">resetBucketArn</a></code> | *No description.* |

---

##### `computeFqn` <a name="computeFqn" id="@cdktn/provider-awscc.amplifygen3IntegrationConfiguration.Amplifygen3IntegrationConfigurationResourceConfigurationS3OutputReference.computeFqn"></a>

```typescript
public computeFqn(): string
```

##### `getAnyMapAttribute` <a name="getAnyMapAttribute" id="@cdktn/provider-awscc.amplifygen3IntegrationConfiguration.Amplifygen3IntegrationConfigurationResourceConfigurationS3OutputReference.getAnyMapAttribute"></a>

```typescript
public getAnyMapAttribute(terraformAttribute: string): {[ key: string ]: any}
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-awscc.amplifygen3IntegrationConfiguration.Amplifygen3IntegrationConfigurationResourceConfigurationS3OutputReference.getAnyMapAttribute.parameter.terraformAttribute"></a>

- *Type:* string

---

##### `getBooleanAttribute` <a name="getBooleanAttribute" id="@cdktn/provider-awscc.amplifygen3IntegrationConfiguration.Amplifygen3IntegrationConfigurationResourceConfigurationS3OutputReference.getBooleanAttribute"></a>

```typescript
public getBooleanAttribute(terraformAttribute: string): IResolvable
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-awscc.amplifygen3IntegrationConfiguration.Amplifygen3IntegrationConfigurationResourceConfigurationS3OutputReference.getBooleanAttribute.parameter.terraformAttribute"></a>

- *Type:* string

---

##### `getBooleanMapAttribute` <a name="getBooleanMapAttribute" id="@cdktn/provider-awscc.amplifygen3IntegrationConfiguration.Amplifygen3IntegrationConfigurationResourceConfigurationS3OutputReference.getBooleanMapAttribute"></a>

```typescript
public getBooleanMapAttribute(terraformAttribute: string): {[ key: string ]: boolean}
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-awscc.amplifygen3IntegrationConfiguration.Amplifygen3IntegrationConfigurationResourceConfigurationS3OutputReference.getBooleanMapAttribute.parameter.terraformAttribute"></a>

- *Type:* string

---

##### `getListAttribute` <a name="getListAttribute" id="@cdktn/provider-awscc.amplifygen3IntegrationConfiguration.Amplifygen3IntegrationConfigurationResourceConfigurationS3OutputReference.getListAttribute"></a>

```typescript
public getListAttribute(terraformAttribute: string): string[]
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-awscc.amplifygen3IntegrationConfiguration.Amplifygen3IntegrationConfigurationResourceConfigurationS3OutputReference.getListAttribute.parameter.terraformAttribute"></a>

- *Type:* string

---

##### `getNumberAttribute` <a name="getNumberAttribute" id="@cdktn/provider-awscc.amplifygen3IntegrationConfiguration.Amplifygen3IntegrationConfigurationResourceConfigurationS3OutputReference.getNumberAttribute"></a>

```typescript
public getNumberAttribute(terraformAttribute: string): number
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-awscc.amplifygen3IntegrationConfiguration.Amplifygen3IntegrationConfigurationResourceConfigurationS3OutputReference.getNumberAttribute.parameter.terraformAttribute"></a>

- *Type:* string

---

##### `getNumberListAttribute` <a name="getNumberListAttribute" id="@cdktn/provider-awscc.amplifygen3IntegrationConfiguration.Amplifygen3IntegrationConfigurationResourceConfigurationS3OutputReference.getNumberListAttribute"></a>

```typescript
public getNumberListAttribute(terraformAttribute: string): number[]
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-awscc.amplifygen3IntegrationConfiguration.Amplifygen3IntegrationConfigurationResourceConfigurationS3OutputReference.getNumberListAttribute.parameter.terraformAttribute"></a>

- *Type:* string

---

##### `getNumberMapAttribute` <a name="getNumberMapAttribute" id="@cdktn/provider-awscc.amplifygen3IntegrationConfiguration.Amplifygen3IntegrationConfigurationResourceConfigurationS3OutputReference.getNumberMapAttribute"></a>

```typescript
public getNumberMapAttribute(terraformAttribute: string): {[ key: string ]: number}
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-awscc.amplifygen3IntegrationConfiguration.Amplifygen3IntegrationConfigurationResourceConfigurationS3OutputReference.getNumberMapAttribute.parameter.terraformAttribute"></a>

- *Type:* string

---

##### `getStringAttribute` <a name="getStringAttribute" id="@cdktn/provider-awscc.amplifygen3IntegrationConfiguration.Amplifygen3IntegrationConfigurationResourceConfigurationS3OutputReference.getStringAttribute"></a>

```typescript
public getStringAttribute(terraformAttribute: string): string
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-awscc.amplifygen3IntegrationConfiguration.Amplifygen3IntegrationConfigurationResourceConfigurationS3OutputReference.getStringAttribute.parameter.terraformAttribute"></a>

- *Type:* string

---

##### `getStringMapAttribute` <a name="getStringMapAttribute" id="@cdktn/provider-awscc.amplifygen3IntegrationConfiguration.Amplifygen3IntegrationConfigurationResourceConfigurationS3OutputReference.getStringMapAttribute"></a>

```typescript
public getStringMapAttribute(terraformAttribute: string): {[ key: string ]: string}
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-awscc.amplifygen3IntegrationConfiguration.Amplifygen3IntegrationConfigurationResourceConfigurationS3OutputReference.getStringMapAttribute.parameter.terraformAttribute"></a>

- *Type:* string

---

##### `interpolationForAttribute` <a name="interpolationForAttribute" id="@cdktn/provider-awscc.amplifygen3IntegrationConfiguration.Amplifygen3IntegrationConfigurationResourceConfigurationS3OutputReference.interpolationForAttribute"></a>

```typescript
public interpolationForAttribute(property: string): IResolvable
```

###### `property`<sup>Required</sup> <a name="property" id="@cdktn/provider-awscc.amplifygen3IntegrationConfiguration.Amplifygen3IntegrationConfigurationResourceConfigurationS3OutputReference.interpolationForAttribute.parameter.property"></a>

- *Type:* string

---

##### `resolve` <a name="resolve" id="@cdktn/provider-awscc.amplifygen3IntegrationConfiguration.Amplifygen3IntegrationConfigurationResourceConfigurationS3OutputReference.resolve"></a>

```typescript
public resolve(_context: IResolveContext): any
```

Produce the Token's value at resolution time.

###### `_context`<sup>Required</sup> <a name="_context" id="@cdktn/provider-awscc.amplifygen3IntegrationConfiguration.Amplifygen3IntegrationConfigurationResourceConfigurationS3OutputReference.resolve.parameter._context"></a>

- *Type:* cdktn.IResolveContext

---

##### `toString` <a name="toString" id="@cdktn/provider-awscc.amplifygen3IntegrationConfiguration.Amplifygen3IntegrationConfigurationResourceConfigurationS3OutputReference.toString"></a>

```typescript
public toString(): string
```

Return a string representation of this resolvable object.

Returns a reversible string representation.

##### `resetBucketArn` <a name="resetBucketArn" id="@cdktn/provider-awscc.amplifygen3IntegrationConfiguration.Amplifygen3IntegrationConfigurationResourceConfigurationS3OutputReference.resetBucketArn"></a>

```typescript
public resetBucketArn(): void
```


#### Properties <a name="Properties" id="Properties"></a>

| **Name** | **Type** | **Description** |
| --- | --- | --- |
| <code><a href="#@cdktn/provider-awscc.amplifygen3IntegrationConfiguration.Amplifygen3IntegrationConfigurationResourceConfigurationS3OutputReference.property.creationStack">creationStack</a></code> | <code>string[]</code> | The creation stack of this resolvable which will be appended to errors thrown during resolution. |
| <code><a href="#@cdktn/provider-awscc.amplifygen3IntegrationConfiguration.Amplifygen3IntegrationConfigurationResourceConfigurationS3OutputReference.property.fqn">fqn</a></code> | <code>string</code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.amplifygen3IntegrationConfiguration.Amplifygen3IntegrationConfigurationResourceConfigurationS3OutputReference.property.bucketArnInput">bucketArnInput</a></code> | <code>string</code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.amplifygen3IntegrationConfiguration.Amplifygen3IntegrationConfigurationResourceConfigurationS3OutputReference.property.bucketArn">bucketArn</a></code> | <code>string</code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.amplifygen3IntegrationConfiguration.Amplifygen3IntegrationConfigurationResourceConfigurationS3OutputReference.property.internalValue">internalValue</a></code> | <code>cdktn.IResolvable \| <a href="#@cdktn/provider-awscc.amplifygen3IntegrationConfiguration.Amplifygen3IntegrationConfigurationResourceConfigurationS3">Amplifygen3IntegrationConfigurationResourceConfigurationS3</a></code> | *No description.* |

---

##### `creationStack`<sup>Required</sup> <a name="creationStack" id="@cdktn/provider-awscc.amplifygen3IntegrationConfiguration.Amplifygen3IntegrationConfigurationResourceConfigurationS3OutputReference.property.creationStack"></a>

```typescript
public readonly creationStack: string[];
```

- *Type:* string[]

The creation stack of this resolvable which will be appended to errors thrown during resolution.

If this returns an empty array the stack will not be attached.

---

##### `fqn`<sup>Required</sup> <a name="fqn" id="@cdktn/provider-awscc.amplifygen3IntegrationConfiguration.Amplifygen3IntegrationConfigurationResourceConfigurationS3OutputReference.property.fqn"></a>

```typescript
public readonly fqn: string;
```

- *Type:* string

---

##### `bucketArnInput`<sup>Optional</sup> <a name="bucketArnInput" id="@cdktn/provider-awscc.amplifygen3IntegrationConfiguration.Amplifygen3IntegrationConfigurationResourceConfigurationS3OutputReference.property.bucketArnInput"></a>

```typescript
public readonly bucketArnInput: string;
```

- *Type:* string

---

##### `bucketArn`<sup>Required</sup> <a name="bucketArn" id="@cdktn/provider-awscc.amplifygen3IntegrationConfiguration.Amplifygen3IntegrationConfigurationResourceConfigurationS3OutputReference.property.bucketArn"></a>

```typescript
public readonly bucketArn: string;
```

- *Type:* string

---

##### `internalValue`<sup>Optional</sup> <a name="internalValue" id="@cdktn/provider-awscc.amplifygen3IntegrationConfiguration.Amplifygen3IntegrationConfigurationResourceConfigurationS3OutputReference.property.internalValue"></a>

```typescript
public readonly internalValue: IResolvable | Amplifygen3IntegrationConfigurationResourceConfigurationS3;
```

- *Type:* cdktn.IResolvable | <a href="#@cdktn/provider-awscc.amplifygen3IntegrationConfiguration.Amplifygen3IntegrationConfigurationResourceConfigurationS3">Amplifygen3IntegrationConfigurationResourceConfigurationS3</a>

---


### Amplifygen3IntegrationConfigurationTagsList <a name="Amplifygen3IntegrationConfigurationTagsList" id="@cdktn/provider-awscc.amplifygen3IntegrationConfiguration.Amplifygen3IntegrationConfigurationTagsList"></a>

- *Implements:* cdktn.ITerraformAddressable, cdktn.IResolvable

#### Initializers <a name="Initializers" id="@cdktn/provider-awscc.amplifygen3IntegrationConfiguration.Amplifygen3IntegrationConfigurationTagsList.Initializer"></a>

```typescript
import { amplifygen3IntegrationConfiguration } from '@cdktn/provider-awscc'

new amplifygen3IntegrationConfiguration.Amplifygen3IntegrationConfigurationTagsList(terraformResource: IInterpolatingParent, terraformAttribute: string, wrapsSet: boolean)
```

| **Name** | **Type** | **Description** |
| --- | --- | --- |
| <code><a href="#@cdktn/provider-awscc.amplifygen3IntegrationConfiguration.Amplifygen3IntegrationConfigurationTagsList.Initializer.parameter.terraformResource">terraformResource</a></code> | <code>cdktn.IInterpolatingParent</code> | The parent resource. |
| <code><a href="#@cdktn/provider-awscc.amplifygen3IntegrationConfiguration.Amplifygen3IntegrationConfigurationTagsList.Initializer.parameter.terraformAttribute">terraformAttribute</a></code> | <code>string</code> | The attribute on the parent resource this class is referencing. |
| <code><a href="#@cdktn/provider-awscc.amplifygen3IntegrationConfiguration.Amplifygen3IntegrationConfigurationTagsList.Initializer.parameter.wrapsSet">wrapsSet</a></code> | <code>boolean</code> | whether the list is wrapping a set (will add tolist() to be able to access an item via an index). |

---

##### `terraformResource`<sup>Required</sup> <a name="terraformResource" id="@cdktn/provider-awscc.amplifygen3IntegrationConfiguration.Amplifygen3IntegrationConfigurationTagsList.Initializer.parameter.terraformResource"></a>

- *Type:* cdktn.IInterpolatingParent

The parent resource.

---

##### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-awscc.amplifygen3IntegrationConfiguration.Amplifygen3IntegrationConfigurationTagsList.Initializer.parameter.terraformAttribute"></a>

- *Type:* string

The attribute on the parent resource this class is referencing.

---

##### `wrapsSet`<sup>Required</sup> <a name="wrapsSet" id="@cdktn/provider-awscc.amplifygen3IntegrationConfiguration.Amplifygen3IntegrationConfigurationTagsList.Initializer.parameter.wrapsSet"></a>

- *Type:* boolean

whether the list is wrapping a set (will add tolist() to be able to access an item via an index).

---

#### Methods <a name="Methods" id="Methods"></a>

| **Name** | **Description** |
| --- | --- |
| <code><a href="#@cdktn/provider-awscc.amplifygen3IntegrationConfiguration.Amplifygen3IntegrationConfigurationTagsList.allWithMapKey">allWithMapKey</a></code> | Creating an iterator for this complex list. |
| <code><a href="#@cdktn/provider-awscc.amplifygen3IntegrationConfiguration.Amplifygen3IntegrationConfigurationTagsList.computeFqn">computeFqn</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.amplifygen3IntegrationConfiguration.Amplifygen3IntegrationConfigurationTagsList.resolve">resolve</a></code> | Produce the Token's value at resolution time. |
| <code><a href="#@cdktn/provider-awscc.amplifygen3IntegrationConfiguration.Amplifygen3IntegrationConfigurationTagsList.toString">toString</a></code> | Return a string representation of this resolvable object. |
| <code><a href="#@cdktn/provider-awscc.amplifygen3IntegrationConfiguration.Amplifygen3IntegrationConfigurationTagsList.get">get</a></code> | *No description.* |

---

##### `allWithMapKey` <a name="allWithMapKey" id="@cdktn/provider-awscc.amplifygen3IntegrationConfiguration.Amplifygen3IntegrationConfigurationTagsList.allWithMapKey"></a>

```typescript
public allWithMapKey(mapKeyAttributeName: string): DynamicListTerraformIterator
```

Creating an iterator for this complex list.

The list will be converted into a map with the mapKeyAttributeName as the key.

###### `mapKeyAttributeName`<sup>Required</sup> <a name="mapKeyAttributeName" id="@cdktn/provider-awscc.amplifygen3IntegrationConfiguration.Amplifygen3IntegrationConfigurationTagsList.allWithMapKey.parameter.mapKeyAttributeName"></a>

- *Type:* string

---

##### `computeFqn` <a name="computeFqn" id="@cdktn/provider-awscc.amplifygen3IntegrationConfiguration.Amplifygen3IntegrationConfigurationTagsList.computeFqn"></a>

```typescript
public computeFqn(): string
```

##### `resolve` <a name="resolve" id="@cdktn/provider-awscc.amplifygen3IntegrationConfiguration.Amplifygen3IntegrationConfigurationTagsList.resolve"></a>

```typescript
public resolve(_context: IResolveContext): any
```

Produce the Token's value at resolution time.

###### `_context`<sup>Required</sup> <a name="_context" id="@cdktn/provider-awscc.amplifygen3IntegrationConfiguration.Amplifygen3IntegrationConfigurationTagsList.resolve.parameter._context"></a>

- *Type:* cdktn.IResolveContext

---

##### `toString` <a name="toString" id="@cdktn/provider-awscc.amplifygen3IntegrationConfiguration.Amplifygen3IntegrationConfigurationTagsList.toString"></a>

```typescript
public toString(): string
```

Return a string representation of this resolvable object.

Returns a reversible string representation.

##### `get` <a name="get" id="@cdktn/provider-awscc.amplifygen3IntegrationConfiguration.Amplifygen3IntegrationConfigurationTagsList.get"></a>

```typescript
public get(index: number): Amplifygen3IntegrationConfigurationTagsOutputReference
```

###### `index`<sup>Required</sup> <a name="index" id="@cdktn/provider-awscc.amplifygen3IntegrationConfiguration.Amplifygen3IntegrationConfigurationTagsList.get.parameter.index"></a>

- *Type:* number

the index of the item to return.

---


#### Properties <a name="Properties" id="Properties"></a>

| **Name** | **Type** | **Description** |
| --- | --- | --- |
| <code><a href="#@cdktn/provider-awscc.amplifygen3IntegrationConfiguration.Amplifygen3IntegrationConfigurationTagsList.property.creationStack">creationStack</a></code> | <code>string[]</code> | The creation stack of this resolvable which will be appended to errors thrown during resolution. |
| <code><a href="#@cdktn/provider-awscc.amplifygen3IntegrationConfiguration.Amplifygen3IntegrationConfigurationTagsList.property.fqn">fqn</a></code> | <code>string</code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.amplifygen3IntegrationConfiguration.Amplifygen3IntegrationConfigurationTagsList.property.internalValue">internalValue</a></code> | <code>cdktn.IResolvable \| <a href="#@cdktn/provider-awscc.amplifygen3IntegrationConfiguration.Amplifygen3IntegrationConfigurationTags">Amplifygen3IntegrationConfigurationTags</a>[]</code> | *No description.* |

---

##### `creationStack`<sup>Required</sup> <a name="creationStack" id="@cdktn/provider-awscc.amplifygen3IntegrationConfiguration.Amplifygen3IntegrationConfigurationTagsList.property.creationStack"></a>

```typescript
public readonly creationStack: string[];
```

- *Type:* string[]

The creation stack of this resolvable which will be appended to errors thrown during resolution.

If this returns an empty array the stack will not be attached.

---

##### `fqn`<sup>Required</sup> <a name="fqn" id="@cdktn/provider-awscc.amplifygen3IntegrationConfiguration.Amplifygen3IntegrationConfigurationTagsList.property.fqn"></a>

```typescript
public readonly fqn: string;
```

- *Type:* string

---

##### `internalValue`<sup>Optional</sup> <a name="internalValue" id="@cdktn/provider-awscc.amplifygen3IntegrationConfiguration.Amplifygen3IntegrationConfigurationTagsList.property.internalValue"></a>

```typescript
public readonly internalValue: IResolvable | Amplifygen3IntegrationConfigurationTags[];
```

- *Type:* cdktn.IResolvable | <a href="#@cdktn/provider-awscc.amplifygen3IntegrationConfiguration.Amplifygen3IntegrationConfigurationTags">Amplifygen3IntegrationConfigurationTags</a>[]

---


### Amplifygen3IntegrationConfigurationTagsOutputReference <a name="Amplifygen3IntegrationConfigurationTagsOutputReference" id="@cdktn/provider-awscc.amplifygen3IntegrationConfiguration.Amplifygen3IntegrationConfigurationTagsOutputReference"></a>

- *Implements:* cdktn.IInterpolatingParent, cdktn.IResolvable, cdktn.ITerraformAddressable

#### Initializers <a name="Initializers" id="@cdktn/provider-awscc.amplifygen3IntegrationConfiguration.Amplifygen3IntegrationConfigurationTagsOutputReference.Initializer"></a>

```typescript
import { amplifygen3IntegrationConfiguration } from '@cdktn/provider-awscc'

new amplifygen3IntegrationConfiguration.Amplifygen3IntegrationConfigurationTagsOutputReference(terraformResource: IInterpolatingParent, terraformAttribute: string, complexObjectIndex: number, complexObjectIsFromSet: boolean)
```

| **Name** | **Type** | **Description** |
| --- | --- | --- |
| <code><a href="#@cdktn/provider-awscc.amplifygen3IntegrationConfiguration.Amplifygen3IntegrationConfigurationTagsOutputReference.Initializer.parameter.terraformResource">terraformResource</a></code> | <code>cdktn.IInterpolatingParent</code> | The parent resource. |
| <code><a href="#@cdktn/provider-awscc.amplifygen3IntegrationConfiguration.Amplifygen3IntegrationConfigurationTagsOutputReference.Initializer.parameter.terraformAttribute">terraformAttribute</a></code> | <code>string</code> | The attribute on the parent resource this class is referencing. |
| <code><a href="#@cdktn/provider-awscc.amplifygen3IntegrationConfiguration.Amplifygen3IntegrationConfigurationTagsOutputReference.Initializer.parameter.complexObjectIndex">complexObjectIndex</a></code> | <code>number</code> | the index of this item in the list. |
| <code><a href="#@cdktn/provider-awscc.amplifygen3IntegrationConfiguration.Amplifygen3IntegrationConfigurationTagsOutputReference.Initializer.parameter.complexObjectIsFromSet">complexObjectIsFromSet</a></code> | <code>boolean</code> | whether the list is wrapping a set (will add tolist() to be able to access an item via an index). |

---

##### `terraformResource`<sup>Required</sup> <a name="terraformResource" id="@cdktn/provider-awscc.amplifygen3IntegrationConfiguration.Amplifygen3IntegrationConfigurationTagsOutputReference.Initializer.parameter.terraformResource"></a>

- *Type:* cdktn.IInterpolatingParent

The parent resource.

---

##### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-awscc.amplifygen3IntegrationConfiguration.Amplifygen3IntegrationConfigurationTagsOutputReference.Initializer.parameter.terraformAttribute"></a>

- *Type:* string

The attribute on the parent resource this class is referencing.

---

##### `complexObjectIndex`<sup>Required</sup> <a name="complexObjectIndex" id="@cdktn/provider-awscc.amplifygen3IntegrationConfiguration.Amplifygen3IntegrationConfigurationTagsOutputReference.Initializer.parameter.complexObjectIndex"></a>

- *Type:* number

the index of this item in the list.

---

##### `complexObjectIsFromSet`<sup>Required</sup> <a name="complexObjectIsFromSet" id="@cdktn/provider-awscc.amplifygen3IntegrationConfiguration.Amplifygen3IntegrationConfigurationTagsOutputReference.Initializer.parameter.complexObjectIsFromSet"></a>

- *Type:* boolean

whether the list is wrapping a set (will add tolist() to be able to access an item via an index).

---

#### Methods <a name="Methods" id="Methods"></a>

| **Name** | **Description** |
| --- | --- |
| <code><a href="#@cdktn/provider-awscc.amplifygen3IntegrationConfiguration.Amplifygen3IntegrationConfigurationTagsOutputReference.computeFqn">computeFqn</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.amplifygen3IntegrationConfiguration.Amplifygen3IntegrationConfigurationTagsOutputReference.getAnyMapAttribute">getAnyMapAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.amplifygen3IntegrationConfiguration.Amplifygen3IntegrationConfigurationTagsOutputReference.getBooleanAttribute">getBooleanAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.amplifygen3IntegrationConfiguration.Amplifygen3IntegrationConfigurationTagsOutputReference.getBooleanMapAttribute">getBooleanMapAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.amplifygen3IntegrationConfiguration.Amplifygen3IntegrationConfigurationTagsOutputReference.getListAttribute">getListAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.amplifygen3IntegrationConfiguration.Amplifygen3IntegrationConfigurationTagsOutputReference.getNumberAttribute">getNumberAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.amplifygen3IntegrationConfiguration.Amplifygen3IntegrationConfigurationTagsOutputReference.getNumberListAttribute">getNumberListAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.amplifygen3IntegrationConfiguration.Amplifygen3IntegrationConfigurationTagsOutputReference.getNumberMapAttribute">getNumberMapAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.amplifygen3IntegrationConfiguration.Amplifygen3IntegrationConfigurationTagsOutputReference.getStringAttribute">getStringAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.amplifygen3IntegrationConfiguration.Amplifygen3IntegrationConfigurationTagsOutputReference.getStringMapAttribute">getStringMapAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.amplifygen3IntegrationConfiguration.Amplifygen3IntegrationConfigurationTagsOutputReference.interpolationForAttribute">interpolationForAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.amplifygen3IntegrationConfiguration.Amplifygen3IntegrationConfigurationTagsOutputReference.resolve">resolve</a></code> | Produce the Token's value at resolution time. |
| <code><a href="#@cdktn/provider-awscc.amplifygen3IntegrationConfiguration.Amplifygen3IntegrationConfigurationTagsOutputReference.toString">toString</a></code> | Return a string representation of this resolvable object. |
| <code><a href="#@cdktn/provider-awscc.amplifygen3IntegrationConfiguration.Amplifygen3IntegrationConfigurationTagsOutputReference.resetKey">resetKey</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.amplifygen3IntegrationConfiguration.Amplifygen3IntegrationConfigurationTagsOutputReference.resetValue">resetValue</a></code> | *No description.* |

---

##### `computeFqn` <a name="computeFqn" id="@cdktn/provider-awscc.amplifygen3IntegrationConfiguration.Amplifygen3IntegrationConfigurationTagsOutputReference.computeFqn"></a>

```typescript
public computeFqn(): string
```

##### `getAnyMapAttribute` <a name="getAnyMapAttribute" id="@cdktn/provider-awscc.amplifygen3IntegrationConfiguration.Amplifygen3IntegrationConfigurationTagsOutputReference.getAnyMapAttribute"></a>

```typescript
public getAnyMapAttribute(terraformAttribute: string): {[ key: string ]: any}
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-awscc.amplifygen3IntegrationConfiguration.Amplifygen3IntegrationConfigurationTagsOutputReference.getAnyMapAttribute.parameter.terraformAttribute"></a>

- *Type:* string

---

##### `getBooleanAttribute` <a name="getBooleanAttribute" id="@cdktn/provider-awscc.amplifygen3IntegrationConfiguration.Amplifygen3IntegrationConfigurationTagsOutputReference.getBooleanAttribute"></a>

```typescript
public getBooleanAttribute(terraformAttribute: string): IResolvable
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-awscc.amplifygen3IntegrationConfiguration.Amplifygen3IntegrationConfigurationTagsOutputReference.getBooleanAttribute.parameter.terraformAttribute"></a>

- *Type:* string

---

##### `getBooleanMapAttribute` <a name="getBooleanMapAttribute" id="@cdktn/provider-awscc.amplifygen3IntegrationConfiguration.Amplifygen3IntegrationConfigurationTagsOutputReference.getBooleanMapAttribute"></a>

```typescript
public getBooleanMapAttribute(terraformAttribute: string): {[ key: string ]: boolean}
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-awscc.amplifygen3IntegrationConfiguration.Amplifygen3IntegrationConfigurationTagsOutputReference.getBooleanMapAttribute.parameter.terraformAttribute"></a>

- *Type:* string

---

##### `getListAttribute` <a name="getListAttribute" id="@cdktn/provider-awscc.amplifygen3IntegrationConfiguration.Amplifygen3IntegrationConfigurationTagsOutputReference.getListAttribute"></a>

```typescript
public getListAttribute(terraformAttribute: string): string[]
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-awscc.amplifygen3IntegrationConfiguration.Amplifygen3IntegrationConfigurationTagsOutputReference.getListAttribute.parameter.terraformAttribute"></a>

- *Type:* string

---

##### `getNumberAttribute` <a name="getNumberAttribute" id="@cdktn/provider-awscc.amplifygen3IntegrationConfiguration.Amplifygen3IntegrationConfigurationTagsOutputReference.getNumberAttribute"></a>

```typescript
public getNumberAttribute(terraformAttribute: string): number
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-awscc.amplifygen3IntegrationConfiguration.Amplifygen3IntegrationConfigurationTagsOutputReference.getNumberAttribute.parameter.terraformAttribute"></a>

- *Type:* string

---

##### `getNumberListAttribute` <a name="getNumberListAttribute" id="@cdktn/provider-awscc.amplifygen3IntegrationConfiguration.Amplifygen3IntegrationConfigurationTagsOutputReference.getNumberListAttribute"></a>

```typescript
public getNumberListAttribute(terraformAttribute: string): number[]
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-awscc.amplifygen3IntegrationConfiguration.Amplifygen3IntegrationConfigurationTagsOutputReference.getNumberListAttribute.parameter.terraformAttribute"></a>

- *Type:* string

---

##### `getNumberMapAttribute` <a name="getNumberMapAttribute" id="@cdktn/provider-awscc.amplifygen3IntegrationConfiguration.Amplifygen3IntegrationConfigurationTagsOutputReference.getNumberMapAttribute"></a>

```typescript
public getNumberMapAttribute(terraformAttribute: string): {[ key: string ]: number}
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-awscc.amplifygen3IntegrationConfiguration.Amplifygen3IntegrationConfigurationTagsOutputReference.getNumberMapAttribute.parameter.terraformAttribute"></a>

- *Type:* string

---

##### `getStringAttribute` <a name="getStringAttribute" id="@cdktn/provider-awscc.amplifygen3IntegrationConfiguration.Amplifygen3IntegrationConfigurationTagsOutputReference.getStringAttribute"></a>

```typescript
public getStringAttribute(terraformAttribute: string): string
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-awscc.amplifygen3IntegrationConfiguration.Amplifygen3IntegrationConfigurationTagsOutputReference.getStringAttribute.parameter.terraformAttribute"></a>

- *Type:* string

---

##### `getStringMapAttribute` <a name="getStringMapAttribute" id="@cdktn/provider-awscc.amplifygen3IntegrationConfiguration.Amplifygen3IntegrationConfigurationTagsOutputReference.getStringMapAttribute"></a>

```typescript
public getStringMapAttribute(terraformAttribute: string): {[ key: string ]: string}
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-awscc.amplifygen3IntegrationConfiguration.Amplifygen3IntegrationConfigurationTagsOutputReference.getStringMapAttribute.parameter.terraformAttribute"></a>

- *Type:* string

---

##### `interpolationForAttribute` <a name="interpolationForAttribute" id="@cdktn/provider-awscc.amplifygen3IntegrationConfiguration.Amplifygen3IntegrationConfigurationTagsOutputReference.interpolationForAttribute"></a>

```typescript
public interpolationForAttribute(property: string): IResolvable
```

###### `property`<sup>Required</sup> <a name="property" id="@cdktn/provider-awscc.amplifygen3IntegrationConfiguration.Amplifygen3IntegrationConfigurationTagsOutputReference.interpolationForAttribute.parameter.property"></a>

- *Type:* string

---

##### `resolve` <a name="resolve" id="@cdktn/provider-awscc.amplifygen3IntegrationConfiguration.Amplifygen3IntegrationConfigurationTagsOutputReference.resolve"></a>

```typescript
public resolve(_context: IResolveContext): any
```

Produce the Token's value at resolution time.

###### `_context`<sup>Required</sup> <a name="_context" id="@cdktn/provider-awscc.amplifygen3IntegrationConfiguration.Amplifygen3IntegrationConfigurationTagsOutputReference.resolve.parameter._context"></a>

- *Type:* cdktn.IResolveContext

---

##### `toString` <a name="toString" id="@cdktn/provider-awscc.amplifygen3IntegrationConfiguration.Amplifygen3IntegrationConfigurationTagsOutputReference.toString"></a>

```typescript
public toString(): string
```

Return a string representation of this resolvable object.

Returns a reversible string representation.

##### `resetKey` <a name="resetKey" id="@cdktn/provider-awscc.amplifygen3IntegrationConfiguration.Amplifygen3IntegrationConfigurationTagsOutputReference.resetKey"></a>

```typescript
public resetKey(): void
```

##### `resetValue` <a name="resetValue" id="@cdktn/provider-awscc.amplifygen3IntegrationConfiguration.Amplifygen3IntegrationConfigurationTagsOutputReference.resetValue"></a>

```typescript
public resetValue(): void
```


#### Properties <a name="Properties" id="Properties"></a>

| **Name** | **Type** | **Description** |
| --- | --- | --- |
| <code><a href="#@cdktn/provider-awscc.amplifygen3IntegrationConfiguration.Amplifygen3IntegrationConfigurationTagsOutputReference.property.creationStack">creationStack</a></code> | <code>string[]</code> | The creation stack of this resolvable which will be appended to errors thrown during resolution. |
| <code><a href="#@cdktn/provider-awscc.amplifygen3IntegrationConfiguration.Amplifygen3IntegrationConfigurationTagsOutputReference.property.fqn">fqn</a></code> | <code>string</code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.amplifygen3IntegrationConfiguration.Amplifygen3IntegrationConfigurationTagsOutputReference.property.keyInput">keyInput</a></code> | <code>string</code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.amplifygen3IntegrationConfiguration.Amplifygen3IntegrationConfigurationTagsOutputReference.property.valueInput">valueInput</a></code> | <code>string</code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.amplifygen3IntegrationConfiguration.Amplifygen3IntegrationConfigurationTagsOutputReference.property.key">key</a></code> | <code>string</code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.amplifygen3IntegrationConfiguration.Amplifygen3IntegrationConfigurationTagsOutputReference.property.value">value</a></code> | <code>string</code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.amplifygen3IntegrationConfiguration.Amplifygen3IntegrationConfigurationTagsOutputReference.property.internalValue">internalValue</a></code> | <code>cdktn.IResolvable \| <a href="#@cdktn/provider-awscc.amplifygen3IntegrationConfiguration.Amplifygen3IntegrationConfigurationTags">Amplifygen3IntegrationConfigurationTags</a></code> | *No description.* |

---

##### `creationStack`<sup>Required</sup> <a name="creationStack" id="@cdktn/provider-awscc.amplifygen3IntegrationConfiguration.Amplifygen3IntegrationConfigurationTagsOutputReference.property.creationStack"></a>

```typescript
public readonly creationStack: string[];
```

- *Type:* string[]

The creation stack of this resolvable which will be appended to errors thrown during resolution.

If this returns an empty array the stack will not be attached.

---

##### `fqn`<sup>Required</sup> <a name="fqn" id="@cdktn/provider-awscc.amplifygen3IntegrationConfiguration.Amplifygen3IntegrationConfigurationTagsOutputReference.property.fqn"></a>

```typescript
public readonly fqn: string;
```

- *Type:* string

---

##### `keyInput`<sup>Optional</sup> <a name="keyInput" id="@cdktn/provider-awscc.amplifygen3IntegrationConfiguration.Amplifygen3IntegrationConfigurationTagsOutputReference.property.keyInput"></a>

```typescript
public readonly keyInput: string;
```

- *Type:* string

---

##### `valueInput`<sup>Optional</sup> <a name="valueInput" id="@cdktn/provider-awscc.amplifygen3IntegrationConfiguration.Amplifygen3IntegrationConfigurationTagsOutputReference.property.valueInput"></a>

```typescript
public readonly valueInput: string;
```

- *Type:* string

---

##### `key`<sup>Required</sup> <a name="key" id="@cdktn/provider-awscc.amplifygen3IntegrationConfiguration.Amplifygen3IntegrationConfigurationTagsOutputReference.property.key"></a>

```typescript
public readonly key: string;
```

- *Type:* string

---

##### `value`<sup>Required</sup> <a name="value" id="@cdktn/provider-awscc.amplifygen3IntegrationConfiguration.Amplifygen3IntegrationConfigurationTagsOutputReference.property.value"></a>

```typescript
public readonly value: string;
```

- *Type:* string

---

##### `internalValue`<sup>Optional</sup> <a name="internalValue" id="@cdktn/provider-awscc.amplifygen3IntegrationConfiguration.Amplifygen3IntegrationConfigurationTagsOutputReference.property.internalValue"></a>

```typescript
public readonly internalValue: IResolvable | Amplifygen3IntegrationConfigurationTags;
```

- *Type:* cdktn.IResolvable | <a href="#@cdktn/provider-awscc.amplifygen3IntegrationConfiguration.Amplifygen3IntegrationConfigurationTags">Amplifygen3IntegrationConfigurationTags</a>

---



