# `amplifygen3Environment` Submodule <a name="`amplifygen3Environment` Submodule" id="@cdktn/provider-awscc.amplifygen3Environment"></a>

## Constructs <a name="Constructs" id="Constructs"></a>

### Amplifygen3Environment <a name="Amplifygen3Environment" id="@cdktn/provider-awscc.amplifygen3Environment.Amplifygen3Environment"></a>

Represents a {@link https://registry.terraform.io/providers/hashicorp/awscc/1.112.0/docs/resources/amplifygen3_environment awscc_amplifygen3_environment}.

#### Initializers <a name="Initializers" id="@cdktn/provider-awscc.amplifygen3Environment.Amplifygen3Environment.Initializer"></a>

```typescript
import { amplifygen3Environment } from '@cdktn/provider-awscc'

new amplifygen3Environment.Amplifygen3Environment(scope: Construct, id: string, config: Amplifygen3EnvironmentConfig)
```

| **Name** | **Type** | **Description** |
| --- | --- | --- |
| <code><a href="#@cdktn/provider-awscc.amplifygen3Environment.Amplifygen3Environment.Initializer.parameter.scope">scope</a></code> | <code>constructs.Construct</code> | The scope in which to define this construct. |
| <code><a href="#@cdktn/provider-awscc.amplifygen3Environment.Amplifygen3Environment.Initializer.parameter.id">id</a></code> | <code>string</code> | The scoped construct ID. |
| <code><a href="#@cdktn/provider-awscc.amplifygen3Environment.Amplifygen3Environment.Initializer.parameter.config">config</a></code> | <code><a href="#@cdktn/provider-awscc.amplifygen3Environment.Amplifygen3EnvironmentConfig">Amplifygen3EnvironmentConfig</a></code> | *No description.* |

---

##### `scope`<sup>Required</sup> <a name="scope" id="@cdktn/provider-awscc.amplifygen3Environment.Amplifygen3Environment.Initializer.parameter.scope"></a>

- *Type:* constructs.Construct

The scope in which to define this construct.

---

##### `id`<sup>Required</sup> <a name="id" id="@cdktn/provider-awscc.amplifygen3Environment.Amplifygen3Environment.Initializer.parameter.id"></a>

- *Type:* string

The scoped construct ID.

Must be unique amongst siblings in the same scope

---

##### `config`<sup>Required</sup> <a name="config" id="@cdktn/provider-awscc.amplifygen3Environment.Amplifygen3Environment.Initializer.parameter.config"></a>

- *Type:* <a href="#@cdktn/provider-awscc.amplifygen3Environment.Amplifygen3EnvironmentConfig">Amplifygen3EnvironmentConfig</a>

---

#### Methods <a name="Methods" id="Methods"></a>

| **Name** | **Description** |
| --- | --- |
| <code><a href="#@cdktn/provider-awscc.amplifygen3Environment.Amplifygen3Environment.toString">toString</a></code> | Returns a string representation of this construct. |
| <code><a href="#@cdktn/provider-awscc.amplifygen3Environment.Amplifygen3Environment.with">with</a></code> | Applies one or more mixins to this construct. |
| <code><a href="#@cdktn/provider-awscc.amplifygen3Environment.Amplifygen3Environment.addOverride">addOverride</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.amplifygen3Environment.Amplifygen3Environment.overrideLogicalId">overrideLogicalId</a></code> | Overrides the auto-generated logical ID with a specific ID. |
| <code><a href="#@cdktn/provider-awscc.amplifygen3Environment.Amplifygen3Environment.resetOverrideLogicalId">resetOverrideLogicalId</a></code> | Resets a previously passed logical Id to use the auto-generated logical id again. |
| <code><a href="#@cdktn/provider-awscc.amplifygen3Environment.Amplifygen3Environment.toHclTerraform">toHclTerraform</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.amplifygen3Environment.Amplifygen3Environment.toMetadata">toMetadata</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.amplifygen3Environment.Amplifygen3Environment.toTerraform">toTerraform</a></code> | Adds this resource to the terraform JSON output. |
| <code><a href="#@cdktn/provider-awscc.amplifygen3Environment.Amplifygen3Environment.addDependsOn">addDependsOn</a></code> | Adds a dependency on another element, rendered in `depends_on` after the existing entries of `dependsOn`. |
| <code><a href="#@cdktn/provider-awscc.amplifygen3Environment.Amplifygen3Environment.addMoveTarget">addMoveTarget</a></code> | Adds a user defined moveTarget string to this resource to be later used in .moveTo(moveTarget) to resolve the location of the move. |
| <code><a href="#@cdktn/provider-awscc.amplifygen3Environment.Amplifygen3Environment.getAnyMapAttribute">getAnyMapAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.amplifygen3Environment.Amplifygen3Environment.getBooleanAttribute">getBooleanAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.amplifygen3Environment.Amplifygen3Environment.getBooleanMapAttribute">getBooleanMapAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.amplifygen3Environment.Amplifygen3Environment.getListAttribute">getListAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.amplifygen3Environment.Amplifygen3Environment.getNumberAttribute">getNumberAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.amplifygen3Environment.Amplifygen3Environment.getNumberListAttribute">getNumberListAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.amplifygen3Environment.Amplifygen3Environment.getNumberMapAttribute">getNumberMapAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.amplifygen3Environment.Amplifygen3Environment.getStringAttribute">getStringAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.amplifygen3Environment.Amplifygen3Environment.getStringMapAttribute">getStringMapAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.amplifygen3Environment.Amplifygen3Environment.hasResourceMove">hasResourceMove</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.amplifygen3Environment.Amplifygen3Environment.importFrom">importFrom</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.amplifygen3Environment.Amplifygen3Environment.instanceFqn">instanceFqn</a></code> | Address of one instance of this resource when it was created with `forEach` or `count`, usable wherever an `fqn` is, e.g. to reach an attribute of that instance with `Fn.lookupNested(res.instanceFqn("key"), ["attr"])`, which renders `type.id["key"].attr`. `Fn.lookupNested(res.fqn, ["key", "attr"])` would render `type.id.key.attr`, which Terraform rejects for `for_each`. |
| <code><a href="#@cdktn/provider-awscc.amplifygen3Environment.Amplifygen3Environment.interpolationForAttribute">interpolationForAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.amplifygen3Environment.Amplifygen3Environment.moveFromId">moveFromId</a></code> | Move the resource corresponding to "id" to this resource. |
| <code><a href="#@cdktn/provider-awscc.amplifygen3Environment.Amplifygen3Environment.moveTo">moveTo</a></code> | Moves this resource to the target resource given by moveTarget. |
| <code><a href="#@cdktn/provider-awscc.amplifygen3Environment.Amplifygen3Environment.moveToId">moveToId</a></code> | Moves this resource to the resource corresponding to "id". |
| <code><a href="#@cdktn/provider-awscc.amplifygen3Environment.Amplifygen3Environment.putBackend">putBackend</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.amplifygen3Environment.Amplifygen3Environment.putEnvironmentVariables">putEnvironmentVariables</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.amplifygen3Environment.Amplifygen3Environment.putGradualRolloutConfig">putGradualRolloutConfig</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.amplifygen3Environment.Amplifygen3Environment.putNetworkConfig">putNetworkConfig</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.amplifygen3Environment.Amplifygen3Environment.putSourceConfig">putSourceConfig</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.amplifygen3Environment.Amplifygen3Environment.putTags">putTags</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.amplifygen3Environment.Amplifygen3Environment.putWafLogConfigs">putWafLogConfigs</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.amplifygen3Environment.Amplifygen3Environment.putWeb">putWeb</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.amplifygen3Environment.Amplifygen3Environment.resetBackend">resetBackend</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.amplifygen3Environment.Amplifygen3Environment.resetEnvironmentRolePermissionMode">resetEnvironmentRolePermissionMode</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.amplifygen3Environment.Amplifygen3Environment.resetEnvironmentVariables">resetEnvironmentVariables</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.amplifygen3Environment.Amplifygen3Environment.resetGradualRolloutConfig">resetGradualRolloutConfig</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.amplifygen3Environment.Amplifygen3Environment.resetNetworkConfig">resetNetworkConfig</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.amplifygen3Environment.Amplifygen3Environment.resetSourceConfig">resetSourceConfig</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.amplifygen3Environment.Amplifygen3Environment.resetTags">resetTags</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.amplifygen3Environment.Amplifygen3Environment.resetWafLogConfigs">resetWafLogConfigs</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.amplifygen3Environment.Amplifygen3Environment.resetWeb">resetWeb</a></code> | *No description.* |

---

##### `toString` <a name="toString" id="@cdktn/provider-awscc.amplifygen3Environment.Amplifygen3Environment.toString"></a>

```typescript
public toString(): string
```

Returns a string representation of this construct.

##### `with` <a name="with" id="@cdktn/provider-awscc.amplifygen3Environment.Amplifygen3Environment.with"></a>

```typescript
public with(mixins: ...IMixin[]): IConstruct
```

Applies one or more mixins to this construct.

Mixins are applied in order. The list of constructs is captured at the
start of the call, so constructs added by a mixin will not be visited.
Use multiple `with()` calls if subsequent mixins should apply to added
constructs.

###### `mixins`<sup>Required</sup> <a name="mixins" id="@cdktn/provider-awscc.amplifygen3Environment.Amplifygen3Environment.with.parameter.mixins"></a>

- *Type:* ...constructs.IMixin[]

The mixins to apply.

---

##### `addOverride` <a name="addOverride" id="@cdktn/provider-awscc.amplifygen3Environment.Amplifygen3Environment.addOverride"></a>

```typescript
public addOverride(path: string, value: any): void
```

###### `path`<sup>Required</sup> <a name="path" id="@cdktn/provider-awscc.amplifygen3Environment.Amplifygen3Environment.addOverride.parameter.path"></a>

- *Type:* string

---

###### `value`<sup>Required</sup> <a name="value" id="@cdktn/provider-awscc.amplifygen3Environment.Amplifygen3Environment.addOverride.parameter.value"></a>

- *Type:* any

---

##### `overrideLogicalId` <a name="overrideLogicalId" id="@cdktn/provider-awscc.amplifygen3Environment.Amplifygen3Environment.overrideLogicalId"></a>

```typescript
public overrideLogicalId(newLogicalId: string): void
```

Overrides the auto-generated logical ID with a specific ID.

###### `newLogicalId`<sup>Required</sup> <a name="newLogicalId" id="@cdktn/provider-awscc.amplifygen3Environment.Amplifygen3Environment.overrideLogicalId.parameter.newLogicalId"></a>

- *Type:* string

The new logical ID to use for this stack element.

---

##### `resetOverrideLogicalId` <a name="resetOverrideLogicalId" id="@cdktn/provider-awscc.amplifygen3Environment.Amplifygen3Environment.resetOverrideLogicalId"></a>

```typescript
public resetOverrideLogicalId(): void
```

Resets a previously passed logical Id to use the auto-generated logical id again.

##### `toHclTerraform` <a name="toHclTerraform" id="@cdktn/provider-awscc.amplifygen3Environment.Amplifygen3Environment.toHclTerraform"></a>

```typescript
public toHclTerraform(): any
```

##### `toMetadata` <a name="toMetadata" id="@cdktn/provider-awscc.amplifygen3Environment.Amplifygen3Environment.toMetadata"></a>

```typescript
public toMetadata(): any
```

##### `toTerraform` <a name="toTerraform" id="@cdktn/provider-awscc.amplifygen3Environment.Amplifygen3Environment.toTerraform"></a>

```typescript
public toTerraform(): any
```

Adds this resource to the terraform JSON output.

##### `addDependsOn` <a name="addDependsOn" id="@cdktn/provider-awscc.amplifygen3Environment.Amplifygen3Environment.addDependsOn"></a>

```typescript
public addDependsOn(dependency: ITerraformDependable): void
```

Adds a dependency on another element, rendered in `depends_on` after the existing entries of `dependsOn`.

###### `dependency`<sup>Required</sup> <a name="dependency" id="@cdktn/provider-awscc.amplifygen3Environment.Amplifygen3Environment.addDependsOn.parameter.dependency"></a>

- *Type:* cdktn.ITerraformDependable

---

##### `addMoveTarget` <a name="addMoveTarget" id="@cdktn/provider-awscc.amplifygen3Environment.Amplifygen3Environment.addMoveTarget"></a>

```typescript
public addMoveTarget(moveTarget: string): void
```

Adds a user defined moveTarget string to this resource to be later used in .moveTo(moveTarget) to resolve the location of the move.

###### `moveTarget`<sup>Required</sup> <a name="moveTarget" id="@cdktn/provider-awscc.amplifygen3Environment.Amplifygen3Environment.addMoveTarget.parameter.moveTarget"></a>

- *Type:* string

The string move target that will correspond to this resource.

---

##### `getAnyMapAttribute` <a name="getAnyMapAttribute" id="@cdktn/provider-awscc.amplifygen3Environment.Amplifygen3Environment.getAnyMapAttribute"></a>

```typescript
public getAnyMapAttribute(terraformAttribute: string): {[ key: string ]: any}
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-awscc.amplifygen3Environment.Amplifygen3Environment.getAnyMapAttribute.parameter.terraformAttribute"></a>

- *Type:* string

---

##### `getBooleanAttribute` <a name="getBooleanAttribute" id="@cdktn/provider-awscc.amplifygen3Environment.Amplifygen3Environment.getBooleanAttribute"></a>

```typescript
public getBooleanAttribute(terraformAttribute: string): IResolvable
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-awscc.amplifygen3Environment.Amplifygen3Environment.getBooleanAttribute.parameter.terraformAttribute"></a>

- *Type:* string

---

##### `getBooleanMapAttribute` <a name="getBooleanMapAttribute" id="@cdktn/provider-awscc.amplifygen3Environment.Amplifygen3Environment.getBooleanMapAttribute"></a>

```typescript
public getBooleanMapAttribute(terraformAttribute: string): {[ key: string ]: boolean}
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-awscc.amplifygen3Environment.Amplifygen3Environment.getBooleanMapAttribute.parameter.terraformAttribute"></a>

- *Type:* string

---

##### `getListAttribute` <a name="getListAttribute" id="@cdktn/provider-awscc.amplifygen3Environment.Amplifygen3Environment.getListAttribute"></a>

```typescript
public getListAttribute(terraformAttribute: string): string[]
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-awscc.amplifygen3Environment.Amplifygen3Environment.getListAttribute.parameter.terraformAttribute"></a>

- *Type:* string

---

##### `getNumberAttribute` <a name="getNumberAttribute" id="@cdktn/provider-awscc.amplifygen3Environment.Amplifygen3Environment.getNumberAttribute"></a>

```typescript
public getNumberAttribute(terraformAttribute: string): number
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-awscc.amplifygen3Environment.Amplifygen3Environment.getNumberAttribute.parameter.terraformAttribute"></a>

- *Type:* string

---

##### `getNumberListAttribute` <a name="getNumberListAttribute" id="@cdktn/provider-awscc.amplifygen3Environment.Amplifygen3Environment.getNumberListAttribute"></a>

```typescript
public getNumberListAttribute(terraformAttribute: string): number[]
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-awscc.amplifygen3Environment.Amplifygen3Environment.getNumberListAttribute.parameter.terraformAttribute"></a>

- *Type:* string

---

##### `getNumberMapAttribute` <a name="getNumberMapAttribute" id="@cdktn/provider-awscc.amplifygen3Environment.Amplifygen3Environment.getNumberMapAttribute"></a>

```typescript
public getNumberMapAttribute(terraformAttribute: string): {[ key: string ]: number}
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-awscc.amplifygen3Environment.Amplifygen3Environment.getNumberMapAttribute.parameter.terraformAttribute"></a>

- *Type:* string

---

##### `getStringAttribute` <a name="getStringAttribute" id="@cdktn/provider-awscc.amplifygen3Environment.Amplifygen3Environment.getStringAttribute"></a>

```typescript
public getStringAttribute(terraformAttribute: string): string
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-awscc.amplifygen3Environment.Amplifygen3Environment.getStringAttribute.parameter.terraformAttribute"></a>

- *Type:* string

---

##### `getStringMapAttribute` <a name="getStringMapAttribute" id="@cdktn/provider-awscc.amplifygen3Environment.Amplifygen3Environment.getStringMapAttribute"></a>

```typescript
public getStringMapAttribute(terraformAttribute: string): {[ key: string ]: string}
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-awscc.amplifygen3Environment.Amplifygen3Environment.getStringMapAttribute.parameter.terraformAttribute"></a>

- *Type:* string

---

##### `hasResourceMove` <a name="hasResourceMove" id="@cdktn/provider-awscc.amplifygen3Environment.Amplifygen3Environment.hasResourceMove"></a>

```typescript
public hasResourceMove(): TerraformResourceMoveByTarget | TerraformResourceMoveById
```

##### `importFrom` <a name="importFrom" id="@cdktn/provider-awscc.amplifygen3Environment.Amplifygen3Environment.importFrom"></a>

```typescript
public importFrom(id: string, provider?: TerraformProvider): void
```

###### `id`<sup>Required</sup> <a name="id" id="@cdktn/provider-awscc.amplifygen3Environment.Amplifygen3Environment.importFrom.parameter.id"></a>

- *Type:* string

---

###### `provider`<sup>Optional</sup> <a name="provider" id="@cdktn/provider-awscc.amplifygen3Environment.Amplifygen3Environment.importFrom.parameter.provider"></a>

- *Type:* cdktn.TerraformProvider

---

##### `instanceFqn` <a name="instanceFqn" id="@cdktn/provider-awscc.amplifygen3Environment.Amplifygen3Environment.instanceFqn"></a>

```typescript
public instanceFqn(key: string | number): string
```

Address of one instance of this resource when it was created with `forEach` or `count`, usable wherever an `fqn` is, e.g. to reach an attribute of that instance with `Fn.lookupNested(res.instanceFqn("key"), ["attr"])`, which renders `type.id["key"].attr`. `Fn.lookupNested(res.fqn, ["key", "attr"])` would render `type.id.key.attr`, which Terraform rejects for `for_each`.

###### `key`<sup>Required</sup> <a name="key" id="@cdktn/provider-awscc.amplifygen3Environment.Amplifygen3Environment.instanceFqn.parameter.key"></a>

- *Type:* string | number

the `for_each` key (string) or `count` index (number);

may be a
token, in which case it renders as `type.id[<expression>]`

---

##### `interpolationForAttribute` <a name="interpolationForAttribute" id="@cdktn/provider-awscc.amplifygen3Environment.Amplifygen3Environment.interpolationForAttribute"></a>

```typescript
public interpolationForAttribute(terraformAttribute: string): IResolvable
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-awscc.amplifygen3Environment.Amplifygen3Environment.interpolationForAttribute.parameter.terraformAttribute"></a>

- *Type:* string

---

##### `moveFromId` <a name="moveFromId" id="@cdktn/provider-awscc.amplifygen3Environment.Amplifygen3Environment.moveFromId"></a>

```typescript
public moveFromId(id: string): void
```

Move the resource corresponding to "id" to this resource.

Note that the resource being moved from must be marked as moved using its instance function.

###### `id`<sup>Required</sup> <a name="id" id="@cdktn/provider-awscc.amplifygen3Environment.Amplifygen3Environment.moveFromId.parameter.id"></a>

- *Type:* string

Full id of resource being moved from, e.g. "aws_s3_bucket.example".

---

##### `moveTo` <a name="moveTo" id="@cdktn/provider-awscc.amplifygen3Environment.Amplifygen3Environment.moveTo"></a>

```typescript
public moveTo(moveTarget: string, index?: string | number): void
```

Moves this resource to the target resource given by moveTarget.

###### `moveTarget`<sup>Required</sup> <a name="moveTarget" id="@cdktn/provider-awscc.amplifygen3Environment.Amplifygen3Environment.moveTo.parameter.moveTarget"></a>

- *Type:* string

The previously set user defined string set by .addMoveTarget() corresponding to the resource to move to.

---

###### `index`<sup>Optional</sup> <a name="index" id="@cdktn/provider-awscc.amplifygen3Environment.Amplifygen3Environment.moveTo.parameter.index"></a>

- *Type:* string | number

Optional The index corresponding to the key the resource is to appear in the foreach of a resource to move to.

---

##### `moveToId` <a name="moveToId" id="@cdktn/provider-awscc.amplifygen3Environment.Amplifygen3Environment.moveToId"></a>

```typescript
public moveToId(id: string): void
```

Moves this resource to the resource corresponding to "id".

###### `id`<sup>Required</sup> <a name="id" id="@cdktn/provider-awscc.amplifygen3Environment.Amplifygen3Environment.moveToId.parameter.id"></a>

- *Type:* string

Full id of resource to move to, e.g. "aws_s3_bucket.example".

---

##### `putBackend` <a name="putBackend" id="@cdktn/provider-awscc.amplifygen3Environment.Amplifygen3Environment.putBackend"></a>

```typescript
public putBackend(value: Amplifygen3EnvironmentBackend): void
```

###### `value`<sup>Required</sup> <a name="value" id="@cdktn/provider-awscc.amplifygen3Environment.Amplifygen3Environment.putBackend.parameter.value"></a>

- *Type:* <a href="#@cdktn/provider-awscc.amplifygen3Environment.Amplifygen3EnvironmentBackend">Amplifygen3EnvironmentBackend</a>

---

##### `putEnvironmentVariables` <a name="putEnvironmentVariables" id="@cdktn/provider-awscc.amplifygen3Environment.Amplifygen3Environment.putEnvironmentVariables"></a>

```typescript
public putEnvironmentVariables(value: IResolvable | Amplifygen3EnvironmentEnvironmentVariables[]): void
```

###### `value`<sup>Required</sup> <a name="value" id="@cdktn/provider-awscc.amplifygen3Environment.Amplifygen3Environment.putEnvironmentVariables.parameter.value"></a>

- *Type:* cdktn.IResolvable | <a href="#@cdktn/provider-awscc.amplifygen3Environment.Amplifygen3EnvironmentEnvironmentVariables">Amplifygen3EnvironmentEnvironmentVariables</a>[]

---

##### `putGradualRolloutConfig` <a name="putGradualRolloutConfig" id="@cdktn/provider-awscc.amplifygen3Environment.Amplifygen3Environment.putGradualRolloutConfig"></a>

```typescript
public putGradualRolloutConfig(value: Amplifygen3EnvironmentGradualRolloutConfig): void
```

###### `value`<sup>Required</sup> <a name="value" id="@cdktn/provider-awscc.amplifygen3Environment.Amplifygen3Environment.putGradualRolloutConfig.parameter.value"></a>

- *Type:* <a href="#@cdktn/provider-awscc.amplifygen3Environment.Amplifygen3EnvironmentGradualRolloutConfig">Amplifygen3EnvironmentGradualRolloutConfig</a>

---

##### `putNetworkConfig` <a name="putNetworkConfig" id="@cdktn/provider-awscc.amplifygen3Environment.Amplifygen3Environment.putNetworkConfig"></a>

```typescript
public putNetworkConfig(value: Amplifygen3EnvironmentNetworkConfig): void
```

###### `value`<sup>Required</sup> <a name="value" id="@cdktn/provider-awscc.amplifygen3Environment.Amplifygen3Environment.putNetworkConfig.parameter.value"></a>

- *Type:* <a href="#@cdktn/provider-awscc.amplifygen3Environment.Amplifygen3EnvironmentNetworkConfig">Amplifygen3EnvironmentNetworkConfig</a>

---

##### `putSourceConfig` <a name="putSourceConfig" id="@cdktn/provider-awscc.amplifygen3Environment.Amplifygen3Environment.putSourceConfig"></a>

```typescript
public putSourceConfig(value: Amplifygen3EnvironmentSourceConfig): void
```

###### `value`<sup>Required</sup> <a name="value" id="@cdktn/provider-awscc.amplifygen3Environment.Amplifygen3Environment.putSourceConfig.parameter.value"></a>

- *Type:* <a href="#@cdktn/provider-awscc.amplifygen3Environment.Amplifygen3EnvironmentSourceConfig">Amplifygen3EnvironmentSourceConfig</a>

---

##### `putTags` <a name="putTags" id="@cdktn/provider-awscc.amplifygen3Environment.Amplifygen3Environment.putTags"></a>

```typescript
public putTags(value: IResolvable | Amplifygen3EnvironmentTags[]): void
```

###### `value`<sup>Required</sup> <a name="value" id="@cdktn/provider-awscc.amplifygen3Environment.Amplifygen3Environment.putTags.parameter.value"></a>

- *Type:* cdktn.IResolvable | <a href="#@cdktn/provider-awscc.amplifygen3Environment.Amplifygen3EnvironmentTags">Amplifygen3EnvironmentTags</a>[]

---

##### `putWafLogConfigs` <a name="putWafLogConfigs" id="@cdktn/provider-awscc.amplifygen3Environment.Amplifygen3Environment.putWafLogConfigs"></a>

```typescript
public putWafLogConfigs(value: IResolvable | Amplifygen3EnvironmentWafLogConfigs[]): void
```

###### `value`<sup>Required</sup> <a name="value" id="@cdktn/provider-awscc.amplifygen3Environment.Amplifygen3Environment.putWafLogConfigs.parameter.value"></a>

- *Type:* cdktn.IResolvable | <a href="#@cdktn/provider-awscc.amplifygen3Environment.Amplifygen3EnvironmentWafLogConfigs">Amplifygen3EnvironmentWafLogConfigs</a>[]

---

##### `putWeb` <a name="putWeb" id="@cdktn/provider-awscc.amplifygen3Environment.Amplifygen3Environment.putWeb"></a>

```typescript
public putWeb(value: Amplifygen3EnvironmentWeb): void
```

###### `value`<sup>Required</sup> <a name="value" id="@cdktn/provider-awscc.amplifygen3Environment.Amplifygen3Environment.putWeb.parameter.value"></a>

- *Type:* <a href="#@cdktn/provider-awscc.amplifygen3Environment.Amplifygen3EnvironmentWeb">Amplifygen3EnvironmentWeb</a>

---

##### `resetBackend` <a name="resetBackend" id="@cdktn/provider-awscc.amplifygen3Environment.Amplifygen3Environment.resetBackend"></a>

```typescript
public resetBackend(): void
```

##### `resetEnvironmentRolePermissionMode` <a name="resetEnvironmentRolePermissionMode" id="@cdktn/provider-awscc.amplifygen3Environment.Amplifygen3Environment.resetEnvironmentRolePermissionMode"></a>

```typescript
public resetEnvironmentRolePermissionMode(): void
```

##### `resetEnvironmentVariables` <a name="resetEnvironmentVariables" id="@cdktn/provider-awscc.amplifygen3Environment.Amplifygen3Environment.resetEnvironmentVariables"></a>

```typescript
public resetEnvironmentVariables(): void
```

##### `resetGradualRolloutConfig` <a name="resetGradualRolloutConfig" id="@cdktn/provider-awscc.amplifygen3Environment.Amplifygen3Environment.resetGradualRolloutConfig"></a>

```typescript
public resetGradualRolloutConfig(): void
```

##### `resetNetworkConfig` <a name="resetNetworkConfig" id="@cdktn/provider-awscc.amplifygen3Environment.Amplifygen3Environment.resetNetworkConfig"></a>

```typescript
public resetNetworkConfig(): void
```

##### `resetSourceConfig` <a name="resetSourceConfig" id="@cdktn/provider-awscc.amplifygen3Environment.Amplifygen3Environment.resetSourceConfig"></a>

```typescript
public resetSourceConfig(): void
```

##### `resetTags` <a name="resetTags" id="@cdktn/provider-awscc.amplifygen3Environment.Amplifygen3Environment.resetTags"></a>

```typescript
public resetTags(): void
```

##### `resetWafLogConfigs` <a name="resetWafLogConfigs" id="@cdktn/provider-awscc.amplifygen3Environment.Amplifygen3Environment.resetWafLogConfigs"></a>

```typescript
public resetWafLogConfigs(): void
```

##### `resetWeb` <a name="resetWeb" id="@cdktn/provider-awscc.amplifygen3Environment.Amplifygen3Environment.resetWeb"></a>

```typescript
public resetWeb(): void
```

#### Static Functions <a name="Static Functions" id="Static Functions"></a>

| **Name** | **Description** |
| --- | --- |
| <code><a href="#@cdktn/provider-awscc.amplifygen3Environment.Amplifygen3Environment.isConstruct">isConstruct</a></code> | Checks if `x` is a construct. |
| <code><a href="#@cdktn/provider-awscc.amplifygen3Environment.Amplifygen3Environment.isTerraformElement">isTerraformElement</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.amplifygen3Environment.Amplifygen3Environment.isTerraformResource">isTerraformResource</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.amplifygen3Environment.Amplifygen3Environment.generateConfigForImport">generateConfigForImport</a></code> | Generates CDKTN code for importing a Amplifygen3Environment resource upon running "cdktn plan <stack-name>". |

---

##### `isConstruct` <a name="isConstruct" id="@cdktn/provider-awscc.amplifygen3Environment.Amplifygen3Environment.isConstruct"></a>

```typescript
import { amplifygen3Environment } from '@cdktn/provider-awscc'

amplifygen3Environment.Amplifygen3Environment.isConstruct(x: any)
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

###### `x`<sup>Required</sup> <a name="x" id="@cdktn/provider-awscc.amplifygen3Environment.Amplifygen3Environment.isConstruct.parameter.x"></a>

- *Type:* any

Any object.

---

##### `isTerraformElement` <a name="isTerraformElement" id="@cdktn/provider-awscc.amplifygen3Environment.Amplifygen3Environment.isTerraformElement"></a>

```typescript
import { amplifygen3Environment } from '@cdktn/provider-awscc'

amplifygen3Environment.Amplifygen3Environment.isTerraformElement(x: any)
```

###### `x`<sup>Required</sup> <a name="x" id="@cdktn/provider-awscc.amplifygen3Environment.Amplifygen3Environment.isTerraformElement.parameter.x"></a>

- *Type:* any

---

##### `isTerraformResource` <a name="isTerraformResource" id="@cdktn/provider-awscc.amplifygen3Environment.Amplifygen3Environment.isTerraformResource"></a>

```typescript
import { amplifygen3Environment } from '@cdktn/provider-awscc'

amplifygen3Environment.Amplifygen3Environment.isTerraformResource(x: any)
```

###### `x`<sup>Required</sup> <a name="x" id="@cdktn/provider-awscc.amplifygen3Environment.Amplifygen3Environment.isTerraformResource.parameter.x"></a>

- *Type:* any

---

##### `generateConfigForImport` <a name="generateConfigForImport" id="@cdktn/provider-awscc.amplifygen3Environment.Amplifygen3Environment.generateConfigForImport"></a>

```typescript
import { amplifygen3Environment } from '@cdktn/provider-awscc'

amplifygen3Environment.Amplifygen3Environment.generateConfigForImport(scope: Construct, importToId: string, importFromId: string, provider?: TerraformProvider)
```

Generates CDKTN code for importing a Amplifygen3Environment resource upon running "cdktn plan <stack-name>".

###### `scope`<sup>Required</sup> <a name="scope" id="@cdktn/provider-awscc.amplifygen3Environment.Amplifygen3Environment.generateConfigForImport.parameter.scope"></a>

- *Type:* constructs.Construct

The scope in which to define this construct.

---

###### `importToId`<sup>Required</sup> <a name="importToId" id="@cdktn/provider-awscc.amplifygen3Environment.Amplifygen3Environment.generateConfigForImport.parameter.importToId"></a>

- *Type:* string

The construct id used in the generated config for the Amplifygen3Environment to import.

---

###### `importFromId`<sup>Required</sup> <a name="importFromId" id="@cdktn/provider-awscc.amplifygen3Environment.Amplifygen3Environment.generateConfigForImport.parameter.importFromId"></a>

- *Type:* string

The id of the existing Amplifygen3Environment that should be imported.

Refer to the {@link https://registry.terraform.io/providers/hashicorp/awscc/1.112.0/docs/resources/amplifygen3_environment#import import section} in the documentation of this resource for the id to use

---

###### `provider`<sup>Optional</sup> <a name="provider" id="@cdktn/provider-awscc.amplifygen3Environment.Amplifygen3Environment.generateConfigForImport.parameter.provider"></a>

- *Type:* cdktn.TerraformProvider

? Optional instance of the provider where the Amplifygen3Environment to import is found.

---

#### Properties <a name="Properties" id="Properties"></a>

| **Name** | **Type** | **Description** |
| --- | --- | --- |
| <code><a href="#@cdktn/provider-awscc.amplifygen3Environment.Amplifygen3Environment.property.node">node</a></code> | <code>constructs.Node</code> | The tree node. |
| <code><a href="#@cdktn/provider-awscc.amplifygen3Environment.Amplifygen3Environment.property.cdktfStack">cdktfStack</a></code> | <code>cdktn.TerraformStack</code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.amplifygen3Environment.Amplifygen3Environment.property.fqn">fqn</a></code> | <code>string</code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.amplifygen3Environment.Amplifygen3Environment.property.friendlyUniqueId">friendlyUniqueId</a></code> | <code>string</code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.amplifygen3Environment.Amplifygen3Environment.property.terraformMetaArguments">terraformMetaArguments</a></code> | <code>{[ key: string ]: any}</code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.amplifygen3Environment.Amplifygen3Environment.property.terraformResourceType">terraformResourceType</a></code> | <code>string</code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.amplifygen3Environment.Amplifygen3Environment.property.terraformGeneratorMetadata">terraformGeneratorMetadata</a></code> | <code>cdktn.TerraformProviderGeneratorMetadata</code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.amplifygen3Environment.Amplifygen3Environment.property.connection">connection</a></code> | <code>cdktn.SSHProvisionerConnection \| cdktn.WinrmProvisionerConnection</code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.amplifygen3Environment.Amplifygen3Environment.property.count">count</a></code> | <code>number \| cdktn.TerraformCount</code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.amplifygen3Environment.Amplifygen3Environment.property.dependsOn">dependsOn</a></code> | <code>string[]</code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.amplifygen3Environment.Amplifygen3Environment.property.forEach">forEach</a></code> | <code>cdktn.ITerraformIterator</code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.amplifygen3Environment.Amplifygen3Environment.property.lifecycle">lifecycle</a></code> | <code>cdktn.TerraformResourceLifecycle</code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.amplifygen3Environment.Amplifygen3Environment.property.provider">provider</a></code> | <code>cdktn.TerraformProvider</code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.amplifygen3Environment.Amplifygen3Environment.property.provisioners">provisioners</a></code> | <code>cdktn.FileProvisioner \| cdktn.LocalExecProvisioner \| cdktn.RemoteExecProvisioner[]</code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.amplifygen3Environment.Amplifygen3Environment.property.backend">backend</a></code> | <code><a href="#@cdktn/provider-awscc.amplifygen3Environment.Amplifygen3EnvironmentBackendOutputReference">Amplifygen3EnvironmentBackendOutputReference</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.amplifygen3Environment.Amplifygen3Environment.property.createdAt">createdAt</a></code> | <code>string</code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.amplifygen3Environment.Amplifygen3Environment.property.environmentArn">environmentArn</a></code> | <code>string</code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.amplifygen3Environment.Amplifygen3Environment.property.environmentVariables">environmentVariables</a></code> | <code><a href="#@cdktn/provider-awscc.amplifygen3Environment.Amplifygen3EnvironmentEnvironmentVariablesList">Amplifygen3EnvironmentEnvironmentVariablesList</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.amplifygen3Environment.Amplifygen3Environment.property.gradualRolloutConfig">gradualRolloutConfig</a></code> | <code><a href="#@cdktn/provider-awscc.amplifygen3Environment.Amplifygen3EnvironmentGradualRolloutConfigOutputReference">Amplifygen3EnvironmentGradualRolloutConfigOutputReference</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.amplifygen3Environment.Amplifygen3Environment.property.id">id</a></code> | <code>string</code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.amplifygen3Environment.Amplifygen3Environment.property.networkConfig">networkConfig</a></code> | <code><a href="#@cdktn/provider-awscc.amplifygen3Environment.Amplifygen3EnvironmentNetworkConfigOutputReference">Amplifygen3EnvironmentNetworkConfigOutputReference</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.amplifygen3Environment.Amplifygen3Environment.property.sourceConfig">sourceConfig</a></code> | <code><a href="#@cdktn/provider-awscc.amplifygen3Environment.Amplifygen3EnvironmentSourceConfigOutputReference">Amplifygen3EnvironmentSourceConfigOutputReference</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.amplifygen3Environment.Amplifygen3Environment.property.tags">tags</a></code> | <code><a href="#@cdktn/provider-awscc.amplifygen3Environment.Amplifygen3EnvironmentTagsList">Amplifygen3EnvironmentTagsList</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.amplifygen3Environment.Amplifygen3Environment.property.type">type</a></code> | <code>string</code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.amplifygen3Environment.Amplifygen3Environment.property.wafLogConfigs">wafLogConfigs</a></code> | <code><a href="#@cdktn/provider-awscc.amplifygen3Environment.Amplifygen3EnvironmentWafLogConfigsList">Amplifygen3EnvironmentWafLogConfigsList</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.amplifygen3Environment.Amplifygen3Environment.property.web">web</a></code> | <code><a href="#@cdktn/provider-awscc.amplifygen3Environment.Amplifygen3EnvironmentWebOutputReference">Amplifygen3EnvironmentWebOutputReference</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.amplifygen3Environment.Amplifygen3Environment.property.appNameInput">appNameInput</a></code> | <code>string</code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.amplifygen3Environment.Amplifygen3Environment.property.backendInput">backendInput</a></code> | <code>cdktn.IResolvable \| <a href="#@cdktn/provider-awscc.amplifygen3Environment.Amplifygen3EnvironmentBackend">Amplifygen3EnvironmentBackend</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.amplifygen3Environment.Amplifygen3Environment.property.environmentNameInput">environmentNameInput</a></code> | <code>string</code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.amplifygen3Environment.Amplifygen3Environment.property.environmentRoleArnInput">environmentRoleArnInput</a></code> | <code>string</code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.amplifygen3Environment.Amplifygen3Environment.property.environmentRolePermissionModeInput">environmentRolePermissionModeInput</a></code> | <code>string</code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.amplifygen3Environment.Amplifygen3Environment.property.environmentVariablesInput">environmentVariablesInput</a></code> | <code>cdktn.IResolvable \| <a href="#@cdktn/provider-awscc.amplifygen3Environment.Amplifygen3EnvironmentEnvironmentVariables">Amplifygen3EnvironmentEnvironmentVariables</a>[]</code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.amplifygen3Environment.Amplifygen3Environment.property.gradualRolloutConfigInput">gradualRolloutConfigInput</a></code> | <code>cdktn.IResolvable \| <a href="#@cdktn/provider-awscc.amplifygen3Environment.Amplifygen3EnvironmentGradualRolloutConfig">Amplifygen3EnvironmentGradualRolloutConfig</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.amplifygen3Environment.Amplifygen3Environment.property.networkConfigInput">networkConfigInput</a></code> | <code>cdktn.IResolvable \| <a href="#@cdktn/provider-awscc.amplifygen3Environment.Amplifygen3EnvironmentNetworkConfig">Amplifygen3EnvironmentNetworkConfig</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.amplifygen3Environment.Amplifygen3Environment.property.sourceConfigInput">sourceConfigInput</a></code> | <code>cdktn.IResolvable \| <a href="#@cdktn/provider-awscc.amplifygen3Environment.Amplifygen3EnvironmentSourceConfig">Amplifygen3EnvironmentSourceConfig</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.amplifygen3Environment.Amplifygen3Environment.property.tagsInput">tagsInput</a></code> | <code>cdktn.IResolvable \| <a href="#@cdktn/provider-awscc.amplifygen3Environment.Amplifygen3EnvironmentTags">Amplifygen3EnvironmentTags</a>[]</code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.amplifygen3Environment.Amplifygen3Environment.property.wafLogConfigsInput">wafLogConfigsInput</a></code> | <code>cdktn.IResolvable \| <a href="#@cdktn/provider-awscc.amplifygen3Environment.Amplifygen3EnvironmentWafLogConfigs">Amplifygen3EnvironmentWafLogConfigs</a>[]</code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.amplifygen3Environment.Amplifygen3Environment.property.webInput">webInput</a></code> | <code>cdktn.IResolvable \| <a href="#@cdktn/provider-awscc.amplifygen3Environment.Amplifygen3EnvironmentWeb">Amplifygen3EnvironmentWeb</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.amplifygen3Environment.Amplifygen3Environment.property.appName">appName</a></code> | <code>string</code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.amplifygen3Environment.Amplifygen3Environment.property.environmentName">environmentName</a></code> | <code>string</code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.amplifygen3Environment.Amplifygen3Environment.property.environmentRoleArn">environmentRoleArn</a></code> | <code>string</code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.amplifygen3Environment.Amplifygen3Environment.property.environmentRolePermissionMode">environmentRolePermissionMode</a></code> | <code>string</code> | *No description.* |

---

##### `node`<sup>Required</sup> <a name="node" id="@cdktn/provider-awscc.amplifygen3Environment.Amplifygen3Environment.property.node"></a>

```typescript
public readonly node: Node;
```

- *Type:* constructs.Node

The tree node.

---

##### `cdktfStack`<sup>Required</sup> <a name="cdktfStack" id="@cdktn/provider-awscc.amplifygen3Environment.Amplifygen3Environment.property.cdktfStack"></a>

```typescript
public readonly cdktfStack: TerraformStack;
```

- *Type:* cdktn.TerraformStack

---

##### `fqn`<sup>Required</sup> <a name="fqn" id="@cdktn/provider-awscc.amplifygen3Environment.Amplifygen3Environment.property.fqn"></a>

```typescript
public readonly fqn: string;
```

- *Type:* string

---

##### `friendlyUniqueId`<sup>Required</sup> <a name="friendlyUniqueId" id="@cdktn/provider-awscc.amplifygen3Environment.Amplifygen3Environment.property.friendlyUniqueId"></a>

```typescript
public readonly friendlyUniqueId: string;
```

- *Type:* string

---

##### `terraformMetaArguments`<sup>Required</sup> <a name="terraformMetaArguments" id="@cdktn/provider-awscc.amplifygen3Environment.Amplifygen3Environment.property.terraformMetaArguments"></a>

```typescript
public readonly terraformMetaArguments: {[ key: string ]: any};
```

- *Type:* {[ key: string ]: any}

---

##### `terraformResourceType`<sup>Required</sup> <a name="terraformResourceType" id="@cdktn/provider-awscc.amplifygen3Environment.Amplifygen3Environment.property.terraformResourceType"></a>

```typescript
public readonly terraformResourceType: string;
```

- *Type:* string

---

##### `terraformGeneratorMetadata`<sup>Optional</sup> <a name="terraformGeneratorMetadata" id="@cdktn/provider-awscc.amplifygen3Environment.Amplifygen3Environment.property.terraformGeneratorMetadata"></a>

```typescript
public readonly terraformGeneratorMetadata: TerraformProviderGeneratorMetadata;
```

- *Type:* cdktn.TerraformProviderGeneratorMetadata

---

##### `connection`<sup>Optional</sup> <a name="connection" id="@cdktn/provider-awscc.amplifygen3Environment.Amplifygen3Environment.property.connection"></a>

```typescript
public readonly connection: SSHProvisionerConnection | WinrmProvisionerConnection;
```

- *Type:* cdktn.SSHProvisionerConnection | cdktn.WinrmProvisionerConnection

---

##### `count`<sup>Optional</sup> <a name="count" id="@cdktn/provider-awscc.amplifygen3Environment.Amplifygen3Environment.property.count"></a>

```typescript
public readonly count: number | TerraformCount;
```

- *Type:* number | cdktn.TerraformCount

---

##### `dependsOn`<sup>Optional</sup> <a name="dependsOn" id="@cdktn/provider-awscc.amplifygen3Environment.Amplifygen3Environment.property.dependsOn"></a>

```typescript
public readonly dependsOn: string[];
```

- *Type:* string[]

---

##### `forEach`<sup>Optional</sup> <a name="forEach" id="@cdktn/provider-awscc.amplifygen3Environment.Amplifygen3Environment.property.forEach"></a>

```typescript
public readonly forEach: ITerraformIterator;
```

- *Type:* cdktn.ITerraformIterator

---

##### `lifecycle`<sup>Optional</sup> <a name="lifecycle" id="@cdktn/provider-awscc.amplifygen3Environment.Amplifygen3Environment.property.lifecycle"></a>

```typescript
public readonly lifecycle: TerraformResourceLifecycle;
```

- *Type:* cdktn.TerraformResourceLifecycle

---

##### `provider`<sup>Optional</sup> <a name="provider" id="@cdktn/provider-awscc.amplifygen3Environment.Amplifygen3Environment.property.provider"></a>

```typescript
public readonly provider: TerraformProvider;
```

- *Type:* cdktn.TerraformProvider

---

##### `provisioners`<sup>Optional</sup> <a name="provisioners" id="@cdktn/provider-awscc.amplifygen3Environment.Amplifygen3Environment.property.provisioners"></a>

```typescript
public readonly provisioners: (FileProvisioner | LocalExecProvisioner | RemoteExecProvisioner)[];
```

- *Type:* cdktn.FileProvisioner | cdktn.LocalExecProvisioner | cdktn.RemoteExecProvisioner[]

---

##### `backend`<sup>Required</sup> <a name="backend" id="@cdktn/provider-awscc.amplifygen3Environment.Amplifygen3Environment.property.backend"></a>

```typescript
public readonly backend: Amplifygen3EnvironmentBackendOutputReference;
```

- *Type:* <a href="#@cdktn/provider-awscc.amplifygen3Environment.Amplifygen3EnvironmentBackendOutputReference">Amplifygen3EnvironmentBackendOutputReference</a>

---

##### `createdAt`<sup>Required</sup> <a name="createdAt" id="@cdktn/provider-awscc.amplifygen3Environment.Amplifygen3Environment.property.createdAt"></a>

```typescript
public readonly createdAt: string;
```

- *Type:* string

---

##### `environmentArn`<sup>Required</sup> <a name="environmentArn" id="@cdktn/provider-awscc.amplifygen3Environment.Amplifygen3Environment.property.environmentArn"></a>

```typescript
public readonly environmentArn: string;
```

- *Type:* string

---

##### `environmentVariables`<sup>Required</sup> <a name="environmentVariables" id="@cdktn/provider-awscc.amplifygen3Environment.Amplifygen3Environment.property.environmentVariables"></a>

```typescript
public readonly environmentVariables: Amplifygen3EnvironmentEnvironmentVariablesList;
```

- *Type:* <a href="#@cdktn/provider-awscc.amplifygen3Environment.Amplifygen3EnvironmentEnvironmentVariablesList">Amplifygen3EnvironmentEnvironmentVariablesList</a>

---

##### `gradualRolloutConfig`<sup>Required</sup> <a name="gradualRolloutConfig" id="@cdktn/provider-awscc.amplifygen3Environment.Amplifygen3Environment.property.gradualRolloutConfig"></a>

```typescript
public readonly gradualRolloutConfig: Amplifygen3EnvironmentGradualRolloutConfigOutputReference;
```

- *Type:* <a href="#@cdktn/provider-awscc.amplifygen3Environment.Amplifygen3EnvironmentGradualRolloutConfigOutputReference">Amplifygen3EnvironmentGradualRolloutConfigOutputReference</a>

---

##### `id`<sup>Required</sup> <a name="id" id="@cdktn/provider-awscc.amplifygen3Environment.Amplifygen3Environment.property.id"></a>

```typescript
public readonly id: string;
```

- *Type:* string

---

##### `networkConfig`<sup>Required</sup> <a name="networkConfig" id="@cdktn/provider-awscc.amplifygen3Environment.Amplifygen3Environment.property.networkConfig"></a>

```typescript
public readonly networkConfig: Amplifygen3EnvironmentNetworkConfigOutputReference;
```

- *Type:* <a href="#@cdktn/provider-awscc.amplifygen3Environment.Amplifygen3EnvironmentNetworkConfigOutputReference">Amplifygen3EnvironmentNetworkConfigOutputReference</a>

---

##### `sourceConfig`<sup>Required</sup> <a name="sourceConfig" id="@cdktn/provider-awscc.amplifygen3Environment.Amplifygen3Environment.property.sourceConfig"></a>

```typescript
public readonly sourceConfig: Amplifygen3EnvironmentSourceConfigOutputReference;
```

- *Type:* <a href="#@cdktn/provider-awscc.amplifygen3Environment.Amplifygen3EnvironmentSourceConfigOutputReference">Amplifygen3EnvironmentSourceConfigOutputReference</a>

---

##### `tags`<sup>Required</sup> <a name="tags" id="@cdktn/provider-awscc.amplifygen3Environment.Amplifygen3Environment.property.tags"></a>

```typescript
public readonly tags: Amplifygen3EnvironmentTagsList;
```

- *Type:* <a href="#@cdktn/provider-awscc.amplifygen3Environment.Amplifygen3EnvironmentTagsList">Amplifygen3EnvironmentTagsList</a>

---

##### `type`<sup>Required</sup> <a name="type" id="@cdktn/provider-awscc.amplifygen3Environment.Amplifygen3Environment.property.type"></a>

```typescript
public readonly type: string;
```

- *Type:* string

---

##### `wafLogConfigs`<sup>Required</sup> <a name="wafLogConfigs" id="@cdktn/provider-awscc.amplifygen3Environment.Amplifygen3Environment.property.wafLogConfigs"></a>

```typescript
public readonly wafLogConfigs: Amplifygen3EnvironmentWafLogConfigsList;
```

- *Type:* <a href="#@cdktn/provider-awscc.amplifygen3Environment.Amplifygen3EnvironmentWafLogConfigsList">Amplifygen3EnvironmentWafLogConfigsList</a>

---

##### `web`<sup>Required</sup> <a name="web" id="@cdktn/provider-awscc.amplifygen3Environment.Amplifygen3Environment.property.web"></a>

```typescript
public readonly web: Amplifygen3EnvironmentWebOutputReference;
```

- *Type:* <a href="#@cdktn/provider-awscc.amplifygen3Environment.Amplifygen3EnvironmentWebOutputReference">Amplifygen3EnvironmentWebOutputReference</a>

---

##### `appNameInput`<sup>Optional</sup> <a name="appNameInput" id="@cdktn/provider-awscc.amplifygen3Environment.Amplifygen3Environment.property.appNameInput"></a>

```typescript
public readonly appNameInput: string;
```

- *Type:* string

---

##### `backendInput`<sup>Optional</sup> <a name="backendInput" id="@cdktn/provider-awscc.amplifygen3Environment.Amplifygen3Environment.property.backendInput"></a>

```typescript
public readonly backendInput: IResolvable | Amplifygen3EnvironmentBackend;
```

- *Type:* cdktn.IResolvable | <a href="#@cdktn/provider-awscc.amplifygen3Environment.Amplifygen3EnvironmentBackend">Amplifygen3EnvironmentBackend</a>

---

##### `environmentNameInput`<sup>Optional</sup> <a name="environmentNameInput" id="@cdktn/provider-awscc.amplifygen3Environment.Amplifygen3Environment.property.environmentNameInput"></a>

```typescript
public readonly environmentNameInput: string;
```

- *Type:* string

---

##### `environmentRoleArnInput`<sup>Optional</sup> <a name="environmentRoleArnInput" id="@cdktn/provider-awscc.amplifygen3Environment.Amplifygen3Environment.property.environmentRoleArnInput"></a>

```typescript
public readonly environmentRoleArnInput: string;
```

- *Type:* string

---

##### `environmentRolePermissionModeInput`<sup>Optional</sup> <a name="environmentRolePermissionModeInput" id="@cdktn/provider-awscc.amplifygen3Environment.Amplifygen3Environment.property.environmentRolePermissionModeInput"></a>

```typescript
public readonly environmentRolePermissionModeInput: string;
```

- *Type:* string

---

##### `environmentVariablesInput`<sup>Optional</sup> <a name="environmentVariablesInput" id="@cdktn/provider-awscc.amplifygen3Environment.Amplifygen3Environment.property.environmentVariablesInput"></a>

```typescript
public readonly environmentVariablesInput: IResolvable | Amplifygen3EnvironmentEnvironmentVariables[];
```

- *Type:* cdktn.IResolvable | <a href="#@cdktn/provider-awscc.amplifygen3Environment.Amplifygen3EnvironmentEnvironmentVariables">Amplifygen3EnvironmentEnvironmentVariables</a>[]

---

##### `gradualRolloutConfigInput`<sup>Optional</sup> <a name="gradualRolloutConfigInput" id="@cdktn/provider-awscc.amplifygen3Environment.Amplifygen3Environment.property.gradualRolloutConfigInput"></a>

```typescript
public readonly gradualRolloutConfigInput: IResolvable | Amplifygen3EnvironmentGradualRolloutConfig;
```

- *Type:* cdktn.IResolvable | <a href="#@cdktn/provider-awscc.amplifygen3Environment.Amplifygen3EnvironmentGradualRolloutConfig">Amplifygen3EnvironmentGradualRolloutConfig</a>

---

##### `networkConfigInput`<sup>Optional</sup> <a name="networkConfigInput" id="@cdktn/provider-awscc.amplifygen3Environment.Amplifygen3Environment.property.networkConfigInput"></a>

```typescript
public readonly networkConfigInput: IResolvable | Amplifygen3EnvironmentNetworkConfig;
```

- *Type:* cdktn.IResolvable | <a href="#@cdktn/provider-awscc.amplifygen3Environment.Amplifygen3EnvironmentNetworkConfig">Amplifygen3EnvironmentNetworkConfig</a>

---

##### `sourceConfigInput`<sup>Optional</sup> <a name="sourceConfigInput" id="@cdktn/provider-awscc.amplifygen3Environment.Amplifygen3Environment.property.sourceConfigInput"></a>

```typescript
public readonly sourceConfigInput: IResolvable | Amplifygen3EnvironmentSourceConfig;
```

- *Type:* cdktn.IResolvable | <a href="#@cdktn/provider-awscc.amplifygen3Environment.Amplifygen3EnvironmentSourceConfig">Amplifygen3EnvironmentSourceConfig</a>

---

##### `tagsInput`<sup>Optional</sup> <a name="tagsInput" id="@cdktn/provider-awscc.amplifygen3Environment.Amplifygen3Environment.property.tagsInput"></a>

```typescript
public readonly tagsInput: IResolvable | Amplifygen3EnvironmentTags[];
```

- *Type:* cdktn.IResolvable | <a href="#@cdktn/provider-awscc.amplifygen3Environment.Amplifygen3EnvironmentTags">Amplifygen3EnvironmentTags</a>[]

---

##### `wafLogConfigsInput`<sup>Optional</sup> <a name="wafLogConfigsInput" id="@cdktn/provider-awscc.amplifygen3Environment.Amplifygen3Environment.property.wafLogConfigsInput"></a>

```typescript
public readonly wafLogConfigsInput: IResolvable | Amplifygen3EnvironmentWafLogConfigs[];
```

- *Type:* cdktn.IResolvable | <a href="#@cdktn/provider-awscc.amplifygen3Environment.Amplifygen3EnvironmentWafLogConfigs">Amplifygen3EnvironmentWafLogConfigs</a>[]

---

##### `webInput`<sup>Optional</sup> <a name="webInput" id="@cdktn/provider-awscc.amplifygen3Environment.Amplifygen3Environment.property.webInput"></a>

```typescript
public readonly webInput: IResolvable | Amplifygen3EnvironmentWeb;
```

- *Type:* cdktn.IResolvable | <a href="#@cdktn/provider-awscc.amplifygen3Environment.Amplifygen3EnvironmentWeb">Amplifygen3EnvironmentWeb</a>

---

##### `appName`<sup>Required</sup> <a name="appName" id="@cdktn/provider-awscc.amplifygen3Environment.Amplifygen3Environment.property.appName"></a>

```typescript
public readonly appName: string;
```

- *Type:* string

---

##### `environmentName`<sup>Required</sup> <a name="environmentName" id="@cdktn/provider-awscc.amplifygen3Environment.Amplifygen3Environment.property.environmentName"></a>

```typescript
public readonly environmentName: string;
```

- *Type:* string

---

##### `environmentRoleArn`<sup>Required</sup> <a name="environmentRoleArn" id="@cdktn/provider-awscc.amplifygen3Environment.Amplifygen3Environment.property.environmentRoleArn"></a>

```typescript
public readonly environmentRoleArn: string;
```

- *Type:* string

---

##### `environmentRolePermissionMode`<sup>Required</sup> <a name="environmentRolePermissionMode" id="@cdktn/provider-awscc.amplifygen3Environment.Amplifygen3Environment.property.environmentRolePermissionMode"></a>

```typescript
public readonly environmentRolePermissionMode: string;
```

- *Type:* string

---

#### Constants <a name="Constants" id="Constants"></a>

| **Name** | **Type** | **Description** |
| --- | --- | --- |
| <code><a href="#@cdktn/provider-awscc.amplifygen3Environment.Amplifygen3Environment.property.tfResourceType">tfResourceType</a></code> | <code>string</code> | *No description.* |

---

##### `tfResourceType`<sup>Required</sup> <a name="tfResourceType" id="@cdktn/provider-awscc.amplifygen3Environment.Amplifygen3Environment.property.tfResourceType"></a>

```typescript
public readonly tfResourceType: string;
```

- *Type:* string

---

## Structs <a name="Structs" id="Structs"></a>

### Amplifygen3EnvironmentBackend <a name="Amplifygen3EnvironmentBackend" id="@cdktn/provider-awscc.amplifygen3Environment.Amplifygen3EnvironmentBackend"></a>

#### Initializer <a name="Initializer" id="@cdktn/provider-awscc.amplifygen3Environment.Amplifygen3EnvironmentBackend.Initializer"></a>

```typescript
import { amplifygen3Environment } from '@cdktn/provider-awscc'

const amplifygen3EnvironmentBackend: amplifygen3Environment.Amplifygen3EnvironmentBackend = { ... }
```

#### Properties <a name="Properties" id="Properties"></a>

| **Name** | **Type** | **Description** |
| --- | --- | --- |
| <code><a href="#@cdktn/provider-awscc.amplifygen3Environment.Amplifygen3EnvironmentBackend.property.auth">auth</a></code> | <code>string</code> | The authentication configuration document. |
| <code><a href="#@cdktn/provider-awscc.amplifygen3Environment.Amplifygen3EnvironmentBackend.property.database">database</a></code> | <code><a href="#@cdktn/provider-awscc.amplifygen3Environment.Amplifygen3EnvironmentBackendDatabase">Amplifygen3EnvironmentBackendDatabase</a></code> | Database settings for the environment's backend. |
| <code><a href="#@cdktn/provider-awscc.amplifygen3Environment.Amplifygen3EnvironmentBackend.property.databaseLogConfig">databaseLogConfig</a></code> | <code><a href="#@cdktn/provider-awscc.amplifygen3Environment.Amplifygen3EnvironmentBackendDatabaseLogConfig">Amplifygen3EnvironmentBackendDatabaseLogConfig</a></code> | Database log delivery settings. |

---

##### `auth`<sup>Optional</sup> <a name="auth" id="@cdktn/provider-awscc.amplifygen3Environment.Amplifygen3EnvironmentBackend.property.auth"></a>

```typescript
public readonly auth: string;
```

- *Type:* string

The authentication configuration document.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/awscc/1.112.0/docs/resources/amplifygen3_environment#auth Amplifygen3Environment#auth}

---

##### `database`<sup>Optional</sup> <a name="database" id="@cdktn/provider-awscc.amplifygen3Environment.Amplifygen3EnvironmentBackend.property.database"></a>

```typescript
public readonly database: Amplifygen3EnvironmentBackendDatabase;
```

- *Type:* <a href="#@cdktn/provider-awscc.amplifygen3Environment.Amplifygen3EnvironmentBackendDatabase">Amplifygen3EnvironmentBackendDatabase</a>

Database settings for the environment's backend.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/awscc/1.112.0/docs/resources/amplifygen3_environment#database Amplifygen3Environment#database}

---

##### `databaseLogConfig`<sup>Optional</sup> <a name="databaseLogConfig" id="@cdktn/provider-awscc.amplifygen3Environment.Amplifygen3EnvironmentBackend.property.databaseLogConfig"></a>

```typescript
public readonly databaseLogConfig: Amplifygen3EnvironmentBackendDatabaseLogConfig;
```

- *Type:* <a href="#@cdktn/provider-awscc.amplifygen3Environment.Amplifygen3EnvironmentBackendDatabaseLogConfig">Amplifygen3EnvironmentBackendDatabaseLogConfig</a>

Database log delivery settings.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/awscc/1.112.0/docs/resources/amplifygen3_environment#database_log_config Amplifygen3Environment#database_log_config}

---

### Amplifygen3EnvironmentBackendDatabase <a name="Amplifygen3EnvironmentBackendDatabase" id="@cdktn/provider-awscc.amplifygen3Environment.Amplifygen3EnvironmentBackendDatabase"></a>

#### Initializer <a name="Initializer" id="@cdktn/provider-awscc.amplifygen3Environment.Amplifygen3EnvironmentBackendDatabase.Initializer"></a>

```typescript
import { amplifygen3Environment } from '@cdktn/provider-awscc'

const amplifygen3EnvironmentBackendDatabase: amplifygen3Environment.Amplifygen3EnvironmentBackendDatabase = { ... }
```

#### Properties <a name="Properties" id="Properties"></a>

| **Name** | **Type** | **Description** |
| --- | --- | --- |
| <code><a href="#@cdktn/provider-awscc.amplifygen3Environment.Amplifygen3EnvironmentBackendDatabase.property.backupRetentionDays">backupRetentionDays</a></code> | <code>number</code> | The number of days to keep database backups. |
| <code><a href="#@cdktn/provider-awscc.amplifygen3Environment.Amplifygen3EnvironmentBackendDatabase.property.maxBackendCapacityUnits">maxBackendCapacityUnits</a></code> | <code>number</code> | The maximum backend capacity units. |

---

##### `backupRetentionDays`<sup>Optional</sup> <a name="backupRetentionDays" id="@cdktn/provider-awscc.amplifygen3Environment.Amplifygen3EnvironmentBackendDatabase.property.backupRetentionDays"></a>

```typescript
public readonly backupRetentionDays: number;
```

- *Type:* number

The number of days to keep database backups.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/awscc/1.112.0/docs/resources/amplifygen3_environment#backup_retention_days Amplifygen3Environment#backup_retention_days}

---

##### `maxBackendCapacityUnits`<sup>Optional</sup> <a name="maxBackendCapacityUnits" id="@cdktn/provider-awscc.amplifygen3Environment.Amplifygen3EnvironmentBackendDatabase.property.maxBackendCapacityUnits"></a>

```typescript
public readonly maxBackendCapacityUnits: number;
```

- *Type:* number

The maximum backend capacity units.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/awscc/1.112.0/docs/resources/amplifygen3_environment#max_backend_capacity_units Amplifygen3Environment#max_backend_capacity_units}

---

### Amplifygen3EnvironmentBackendDatabaseLogConfig <a name="Amplifygen3EnvironmentBackendDatabaseLogConfig" id="@cdktn/provider-awscc.amplifygen3Environment.Amplifygen3EnvironmentBackendDatabaseLogConfig"></a>

#### Initializer <a name="Initializer" id="@cdktn/provider-awscc.amplifygen3Environment.Amplifygen3EnvironmentBackendDatabaseLogConfig.Initializer"></a>

```typescript
import { amplifygen3Environment } from '@cdktn/provider-awscc'

const amplifygen3EnvironmentBackendDatabaseLogConfig: amplifygen3Environment.Amplifygen3EnvironmentBackendDatabaseLogConfig = { ... }
```

#### Properties <a name="Properties" id="Properties"></a>

| **Name** | **Type** | **Description** |
| --- | --- | --- |
| <code><a href="#@cdktn/provider-awscc.amplifygen3Environment.Amplifygen3EnvironmentBackendDatabaseLogConfig.property.cloudwatchLogsConfig">cloudwatchLogsConfig</a></code> | <code><a href="#@cdktn/provider-awscc.amplifygen3Environment.Amplifygen3EnvironmentBackendDatabaseLogConfigCloudwatchLogsConfig">Amplifygen3EnvironmentBackendDatabaseLogConfigCloudwatchLogsConfig</a></code> | Delivery of database logs to CloudWatch Logs. |
| <code><a href="#@cdktn/provider-awscc.amplifygen3Environment.Amplifygen3EnvironmentBackendDatabaseLogConfig.property.s3Config">s3Config</a></code> | <code><a href="#@cdktn/provider-awscc.amplifygen3Environment.Amplifygen3EnvironmentBackendDatabaseLogConfigS3Config">Amplifygen3EnvironmentBackendDatabaseLogConfigS3Config</a></code> | Delivery of database logs to Amazon S3. |

---

##### `cloudwatchLogsConfig`<sup>Optional</sup> <a name="cloudwatchLogsConfig" id="@cdktn/provider-awscc.amplifygen3Environment.Amplifygen3EnvironmentBackendDatabaseLogConfig.property.cloudwatchLogsConfig"></a>

```typescript
public readonly cloudwatchLogsConfig: Amplifygen3EnvironmentBackendDatabaseLogConfigCloudwatchLogsConfig;
```

- *Type:* <a href="#@cdktn/provider-awscc.amplifygen3Environment.Amplifygen3EnvironmentBackendDatabaseLogConfigCloudwatchLogsConfig">Amplifygen3EnvironmentBackendDatabaseLogConfigCloudwatchLogsConfig</a>

Delivery of database logs to CloudWatch Logs.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/awscc/1.112.0/docs/resources/amplifygen3_environment#cloudwatch_logs_config Amplifygen3Environment#cloudwatch_logs_config}

---

##### `s3Config`<sup>Optional</sup> <a name="s3Config" id="@cdktn/provider-awscc.amplifygen3Environment.Amplifygen3EnvironmentBackendDatabaseLogConfig.property.s3Config"></a>

```typescript
public readonly s3Config: Amplifygen3EnvironmentBackendDatabaseLogConfigS3Config;
```

- *Type:* <a href="#@cdktn/provider-awscc.amplifygen3Environment.Amplifygen3EnvironmentBackendDatabaseLogConfigS3Config">Amplifygen3EnvironmentBackendDatabaseLogConfigS3Config</a>

Delivery of database logs to Amazon S3.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/awscc/1.112.0/docs/resources/amplifygen3_environment#s3_config Amplifygen3Environment#s3_config}

---

### Amplifygen3EnvironmentBackendDatabaseLogConfigCloudwatchLogsConfig <a name="Amplifygen3EnvironmentBackendDatabaseLogConfigCloudwatchLogsConfig" id="@cdktn/provider-awscc.amplifygen3Environment.Amplifygen3EnvironmentBackendDatabaseLogConfigCloudwatchLogsConfig"></a>

#### Initializer <a name="Initializer" id="@cdktn/provider-awscc.amplifygen3Environment.Amplifygen3EnvironmentBackendDatabaseLogConfigCloudwatchLogsConfig.Initializer"></a>

```typescript
import { amplifygen3Environment } from '@cdktn/provider-awscc'

const amplifygen3EnvironmentBackendDatabaseLogConfigCloudwatchLogsConfig: amplifygen3Environment.Amplifygen3EnvironmentBackendDatabaseLogConfigCloudwatchLogsConfig = { ... }
```

#### Properties <a name="Properties" id="Properties"></a>

| **Name** | **Type** | **Description** |
| --- | --- | --- |
| <code><a href="#@cdktn/provider-awscc.amplifygen3Environment.Amplifygen3EnvironmentBackendDatabaseLogConfigCloudwatchLogsConfig.property.samplingRate">samplingRate</a></code> | <code>number</code> | The percentage of requests to log, from 0 to 100. |
| <code><a href="#@cdktn/provider-awscc.amplifygen3Environment.Amplifygen3EnvironmentBackendDatabaseLogConfigCloudwatchLogsConfig.property.status">status</a></code> | <code>string</code> | Whether delivery is enabled. |

---

##### `samplingRate`<sup>Optional</sup> <a name="samplingRate" id="@cdktn/provider-awscc.amplifygen3Environment.Amplifygen3EnvironmentBackendDatabaseLogConfigCloudwatchLogsConfig.property.samplingRate"></a>

```typescript
public readonly samplingRate: number;
```

- *Type:* number

The percentage of requests to log, from 0 to 100.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/awscc/1.112.0/docs/resources/amplifygen3_environment#sampling_rate Amplifygen3Environment#sampling_rate}

---

##### `status`<sup>Optional</sup> <a name="status" id="@cdktn/provider-awscc.amplifygen3Environment.Amplifygen3EnvironmentBackendDatabaseLogConfigCloudwatchLogsConfig.property.status"></a>

```typescript
public readonly status: string;
```

- *Type:* string

Whether delivery is enabled.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/awscc/1.112.0/docs/resources/amplifygen3_environment#status Amplifygen3Environment#status}

---

### Amplifygen3EnvironmentBackendDatabaseLogConfigS3Config <a name="Amplifygen3EnvironmentBackendDatabaseLogConfigS3Config" id="@cdktn/provider-awscc.amplifygen3Environment.Amplifygen3EnvironmentBackendDatabaseLogConfigS3Config"></a>

#### Initializer <a name="Initializer" id="@cdktn/provider-awscc.amplifygen3Environment.Amplifygen3EnvironmentBackendDatabaseLogConfigS3Config.Initializer"></a>

```typescript
import { amplifygen3Environment } from '@cdktn/provider-awscc'

const amplifygen3EnvironmentBackendDatabaseLogConfigS3Config: amplifygen3Environment.Amplifygen3EnvironmentBackendDatabaseLogConfigS3Config = { ... }
```

#### Properties <a name="Properties" id="Properties"></a>

| **Name** | **Type** | **Description** |
| --- | --- | --- |
| <code><a href="#@cdktn/provider-awscc.amplifygen3Environment.Amplifygen3EnvironmentBackendDatabaseLogConfigS3Config.property.bucketArn">bucketArn</a></code> | <code>string</code> | The ARN of the bucket that receives the logs. |
| <code><a href="#@cdktn/provider-awscc.amplifygen3Environment.Amplifygen3EnvironmentBackendDatabaseLogConfigS3Config.property.samplingRate">samplingRate</a></code> | <code>number</code> | The percentage of requests to log, from 0 to 100. |
| <code><a href="#@cdktn/provider-awscc.amplifygen3Environment.Amplifygen3EnvironmentBackendDatabaseLogConfigS3Config.property.status">status</a></code> | <code>string</code> | Whether delivery is enabled. |

---

##### `bucketArn`<sup>Optional</sup> <a name="bucketArn" id="@cdktn/provider-awscc.amplifygen3Environment.Amplifygen3EnvironmentBackendDatabaseLogConfigS3Config.property.bucketArn"></a>

```typescript
public readonly bucketArn: string;
```

- *Type:* string

The ARN of the bucket that receives the logs.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/awscc/1.112.0/docs/resources/amplifygen3_environment#bucket_arn Amplifygen3Environment#bucket_arn}

---

##### `samplingRate`<sup>Optional</sup> <a name="samplingRate" id="@cdktn/provider-awscc.amplifygen3Environment.Amplifygen3EnvironmentBackendDatabaseLogConfigS3Config.property.samplingRate"></a>

```typescript
public readonly samplingRate: number;
```

- *Type:* number

The percentage of requests to log, from 0 to 100.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/awscc/1.112.0/docs/resources/amplifygen3_environment#sampling_rate Amplifygen3Environment#sampling_rate}

---

##### `status`<sup>Optional</sup> <a name="status" id="@cdktn/provider-awscc.amplifygen3Environment.Amplifygen3EnvironmentBackendDatabaseLogConfigS3Config.property.status"></a>

```typescript
public readonly status: string;
```

- *Type:* string

Whether delivery is enabled.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/awscc/1.112.0/docs/resources/amplifygen3_environment#status Amplifygen3Environment#status}

---

### Amplifygen3EnvironmentConfig <a name="Amplifygen3EnvironmentConfig" id="@cdktn/provider-awscc.amplifygen3Environment.Amplifygen3EnvironmentConfig"></a>

#### Initializer <a name="Initializer" id="@cdktn/provider-awscc.amplifygen3Environment.Amplifygen3EnvironmentConfig.Initializer"></a>

```typescript
import { amplifygen3Environment } from '@cdktn/provider-awscc'

const amplifygen3EnvironmentConfig: amplifygen3Environment.Amplifygen3EnvironmentConfig = { ... }
```

#### Properties <a name="Properties" id="Properties"></a>

| **Name** | **Type** | **Description** |
| --- | --- | --- |
| <code><a href="#@cdktn/provider-awscc.amplifygen3Environment.Amplifygen3EnvironmentConfig.property.connection">connection</a></code> | <code>cdktn.SSHProvisionerConnection \| cdktn.WinrmProvisionerConnection</code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.amplifygen3Environment.Amplifygen3EnvironmentConfig.property.count">count</a></code> | <code>number \| cdktn.TerraformCount</code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.amplifygen3Environment.Amplifygen3EnvironmentConfig.property.dependsOn">dependsOn</a></code> | <code>cdktn.ITerraformDependable[]</code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.amplifygen3Environment.Amplifygen3EnvironmentConfig.property.forEach">forEach</a></code> | <code>cdktn.ITerraformIterator</code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.amplifygen3Environment.Amplifygen3EnvironmentConfig.property.lifecycle">lifecycle</a></code> | <code>cdktn.TerraformResourceLifecycle</code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.amplifygen3Environment.Amplifygen3EnvironmentConfig.property.provider">provider</a></code> | <code>cdktn.TerraformProvider</code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.amplifygen3Environment.Amplifygen3EnvironmentConfig.property.provisioners">provisioners</a></code> | <code>cdktn.FileProvisioner \| cdktn.LocalExecProvisioner \| cdktn.RemoteExecProvisioner[]</code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.amplifygen3Environment.Amplifygen3EnvironmentConfig.property.appName">appName</a></code> | <code>string</code> | The name of the app the environment belongs to. |
| <code><a href="#@cdktn/provider-awscc.amplifygen3Environment.Amplifygen3EnvironmentConfig.property.environmentName">environmentName</a></code> | <code>string</code> | The name of the environment. |
| <code><a href="#@cdktn/provider-awscc.amplifygen3Environment.Amplifygen3EnvironmentConfig.property.environmentRoleArn">environmentRoleArn</a></code> | <code>string</code> | The ARN of the IAM role that the environment's compute assumes. |
| <code><a href="#@cdktn/provider-awscc.amplifygen3Environment.Amplifygen3EnvironmentConfig.property.backend">backend</a></code> | <code><a href="#@cdktn/provider-awscc.amplifygen3Environment.Amplifygen3EnvironmentBackend">Amplifygen3EnvironmentBackend</a></code> | Backend settings for the environment. |
| <code><a href="#@cdktn/provider-awscc.amplifygen3Environment.Amplifygen3EnvironmentConfig.property.environmentRolePermissionMode">environmentRolePermissionMode</a></code> | <code>string</code> | SCOPED limits the role with session policies; FULL assumes it with its full permissions. |
| <code><a href="#@cdktn/provider-awscc.amplifygen3Environment.Amplifygen3EnvironmentConfig.property.environmentVariables">environmentVariables</a></code> | <code>cdktn.IResolvable \| <a href="#@cdktn/provider-awscc.amplifygen3Environment.Amplifygen3EnvironmentEnvironmentVariables">Amplifygen3EnvironmentEnvironmentVariables</a>[]</code> | Environment variables for the environment. Changes take effect on the next deployment. |
| <code><a href="#@cdktn/provider-awscc.amplifygen3Environment.Amplifygen3EnvironmentConfig.property.gradualRolloutConfig">gradualRolloutConfig</a></code> | <code><a href="#@cdktn/provider-awscc.amplifygen3Environment.Amplifygen3EnvironmentGradualRolloutConfig">Amplifygen3EnvironmentGradualRolloutConfig</a></code> | How deployments roll out to the environment. |
| <code><a href="#@cdktn/provider-awscc.amplifygen3Environment.Amplifygen3EnvironmentConfig.property.networkConfig">networkConfig</a></code> | <code><a href="#@cdktn/provider-awscc.amplifygen3Environment.Amplifygen3EnvironmentNetworkConfig">Amplifygen3EnvironmentNetworkConfig</a></code> | The network connectors that the environment's build and runtime compute use. |
| <code><a href="#@cdktn/provider-awscc.amplifygen3Environment.Amplifygen3EnvironmentConfig.property.sourceConfig">sourceConfig</a></code> | <code><a href="#@cdktn/provider-awscc.amplifygen3Environment.Amplifygen3EnvironmentSourceConfig">Amplifygen3EnvironmentSourceConfig</a></code> | The source configuration of the environment. |
| <code><a href="#@cdktn/provider-awscc.amplifygen3Environment.Amplifygen3EnvironmentConfig.property.tags">tags</a></code> | <code>cdktn.IResolvable \| <a href="#@cdktn/provider-awscc.amplifygen3Environment.Amplifygen3EnvironmentTags">Amplifygen3EnvironmentTags</a>[]</code> | Tags to apply to the resource. |
| <code><a href="#@cdktn/provider-awscc.amplifygen3Environment.Amplifygen3EnvironmentConfig.property.wafLogConfigs">wafLogConfigs</a></code> | <code>cdktn.IResolvable \| <a href="#@cdktn/provider-awscc.amplifygen3Environment.Amplifygen3EnvironmentWafLogConfigs">Amplifygen3EnvironmentWafLogConfigs</a>[]</code> | WAF log delivery settings. |
| <code><a href="#@cdktn/provider-awscc.amplifygen3Environment.Amplifygen3EnvironmentConfig.property.web">web</a></code> | <code><a href="#@cdktn/provider-awscc.amplifygen3Environment.Amplifygen3EnvironmentWeb">Amplifygen3EnvironmentWeb</a></code> | Web hosting settings for the environment. |

---

##### `connection`<sup>Optional</sup> <a name="connection" id="@cdktn/provider-awscc.amplifygen3Environment.Amplifygen3EnvironmentConfig.property.connection"></a>

```typescript
public readonly connection: SSHProvisionerConnection | WinrmProvisionerConnection;
```

- *Type:* cdktn.SSHProvisionerConnection | cdktn.WinrmProvisionerConnection

---

##### `count`<sup>Optional</sup> <a name="count" id="@cdktn/provider-awscc.amplifygen3Environment.Amplifygen3EnvironmentConfig.property.count"></a>

```typescript
public readonly count: number | TerraformCount;
```

- *Type:* number | cdktn.TerraformCount

---

##### `dependsOn`<sup>Optional</sup> <a name="dependsOn" id="@cdktn/provider-awscc.amplifygen3Environment.Amplifygen3EnvironmentConfig.property.dependsOn"></a>

```typescript
public readonly dependsOn: ITerraformDependable[];
```

- *Type:* cdktn.ITerraformDependable[]

---

##### `forEach`<sup>Optional</sup> <a name="forEach" id="@cdktn/provider-awscc.amplifygen3Environment.Amplifygen3EnvironmentConfig.property.forEach"></a>

```typescript
public readonly forEach: ITerraformIterator;
```

- *Type:* cdktn.ITerraformIterator

---

##### `lifecycle`<sup>Optional</sup> <a name="lifecycle" id="@cdktn/provider-awscc.amplifygen3Environment.Amplifygen3EnvironmentConfig.property.lifecycle"></a>

```typescript
public readonly lifecycle: TerraformResourceLifecycle;
```

- *Type:* cdktn.TerraformResourceLifecycle

---

##### `provider`<sup>Optional</sup> <a name="provider" id="@cdktn/provider-awscc.amplifygen3Environment.Amplifygen3EnvironmentConfig.property.provider"></a>

```typescript
public readonly provider: TerraformProvider;
```

- *Type:* cdktn.TerraformProvider

---

##### `provisioners`<sup>Optional</sup> <a name="provisioners" id="@cdktn/provider-awscc.amplifygen3Environment.Amplifygen3EnvironmentConfig.property.provisioners"></a>

```typescript
public readonly provisioners: (FileProvisioner | LocalExecProvisioner | RemoteExecProvisioner)[];
```

- *Type:* cdktn.FileProvisioner | cdktn.LocalExecProvisioner | cdktn.RemoteExecProvisioner[]

---

##### `appName`<sup>Required</sup> <a name="appName" id="@cdktn/provider-awscc.amplifygen3Environment.Amplifygen3EnvironmentConfig.property.appName"></a>

```typescript
public readonly appName: string;
```

- *Type:* string

The name of the app the environment belongs to.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/awscc/1.112.0/docs/resources/amplifygen3_environment#app_name Amplifygen3Environment#app_name}

---

##### `environmentName`<sup>Required</sup> <a name="environmentName" id="@cdktn/provider-awscc.amplifygen3Environment.Amplifygen3EnvironmentConfig.property.environmentName"></a>

```typescript
public readonly environmentName: string;
```

- *Type:* string

The name of the environment.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/awscc/1.112.0/docs/resources/amplifygen3_environment#environment_name Amplifygen3Environment#environment_name}

---

##### `environmentRoleArn`<sup>Required</sup> <a name="environmentRoleArn" id="@cdktn/provider-awscc.amplifygen3Environment.Amplifygen3EnvironmentConfig.property.environmentRoleArn"></a>

```typescript
public readonly environmentRoleArn: string;
```

- *Type:* string

The ARN of the IAM role that the environment's compute assumes.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/awscc/1.112.0/docs/resources/amplifygen3_environment#environment_role_arn Amplifygen3Environment#environment_role_arn}

---

##### `backend`<sup>Optional</sup> <a name="backend" id="@cdktn/provider-awscc.amplifygen3Environment.Amplifygen3EnvironmentConfig.property.backend"></a>

```typescript
public readonly backend: Amplifygen3EnvironmentBackend;
```

- *Type:* <a href="#@cdktn/provider-awscc.amplifygen3Environment.Amplifygen3EnvironmentBackend">Amplifygen3EnvironmentBackend</a>

Backend settings for the environment.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/awscc/1.112.0/docs/resources/amplifygen3_environment#backend Amplifygen3Environment#backend}

---

##### `environmentRolePermissionMode`<sup>Optional</sup> <a name="environmentRolePermissionMode" id="@cdktn/provider-awscc.amplifygen3Environment.Amplifygen3EnvironmentConfig.property.environmentRolePermissionMode"></a>

```typescript
public readonly environmentRolePermissionMode: string;
```

- *Type:* string

SCOPED limits the role with session policies; FULL assumes it with its full permissions.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/awscc/1.112.0/docs/resources/amplifygen3_environment#environment_role_permission_mode Amplifygen3Environment#environment_role_permission_mode}

---

##### `environmentVariables`<sup>Optional</sup> <a name="environmentVariables" id="@cdktn/provider-awscc.amplifygen3Environment.Amplifygen3EnvironmentConfig.property.environmentVariables"></a>

```typescript
public readonly environmentVariables: IResolvable | Amplifygen3EnvironmentEnvironmentVariables[];
```

- *Type:* cdktn.IResolvable | <a href="#@cdktn/provider-awscc.amplifygen3Environment.Amplifygen3EnvironmentEnvironmentVariables">Amplifygen3EnvironmentEnvironmentVariables</a>[]

Environment variables for the environment. Changes take effect on the next deployment.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/awscc/1.112.0/docs/resources/amplifygen3_environment#environment_variables Amplifygen3Environment#environment_variables}

---

##### `gradualRolloutConfig`<sup>Optional</sup> <a name="gradualRolloutConfig" id="@cdktn/provider-awscc.amplifygen3Environment.Amplifygen3EnvironmentConfig.property.gradualRolloutConfig"></a>

```typescript
public readonly gradualRolloutConfig: Amplifygen3EnvironmentGradualRolloutConfig;
```

- *Type:* <a href="#@cdktn/provider-awscc.amplifygen3Environment.Amplifygen3EnvironmentGradualRolloutConfig">Amplifygen3EnvironmentGradualRolloutConfig</a>

How deployments roll out to the environment.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/awscc/1.112.0/docs/resources/amplifygen3_environment#gradual_rollout_config Amplifygen3Environment#gradual_rollout_config}

---

##### `networkConfig`<sup>Optional</sup> <a name="networkConfig" id="@cdktn/provider-awscc.amplifygen3Environment.Amplifygen3EnvironmentConfig.property.networkConfig"></a>

```typescript
public readonly networkConfig: Amplifygen3EnvironmentNetworkConfig;
```

- *Type:* <a href="#@cdktn/provider-awscc.amplifygen3Environment.Amplifygen3EnvironmentNetworkConfig">Amplifygen3EnvironmentNetworkConfig</a>

The network connectors that the environment's build and runtime compute use.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/awscc/1.112.0/docs/resources/amplifygen3_environment#network_config Amplifygen3Environment#network_config}

---

##### `sourceConfig`<sup>Optional</sup> <a name="sourceConfig" id="@cdktn/provider-awscc.amplifygen3Environment.Amplifygen3EnvironmentConfig.property.sourceConfig"></a>

```typescript
public readonly sourceConfig: Amplifygen3EnvironmentSourceConfig;
```

- *Type:* <a href="#@cdktn/provider-awscc.amplifygen3Environment.Amplifygen3EnvironmentSourceConfig">Amplifygen3EnvironmentSourceConfig</a>

The source configuration of the environment.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/awscc/1.112.0/docs/resources/amplifygen3_environment#source_config Amplifygen3Environment#source_config}

---

##### `tags`<sup>Optional</sup> <a name="tags" id="@cdktn/provider-awscc.amplifygen3Environment.Amplifygen3EnvironmentConfig.property.tags"></a>

```typescript
public readonly tags: IResolvable | Amplifygen3EnvironmentTags[];
```

- *Type:* cdktn.IResolvable | <a href="#@cdktn/provider-awscc.amplifygen3Environment.Amplifygen3EnvironmentTags">Amplifygen3EnvironmentTags</a>[]

Tags to apply to the resource.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/awscc/1.112.0/docs/resources/amplifygen3_environment#tags Amplifygen3Environment#tags}

---

##### `wafLogConfigs`<sup>Optional</sup> <a name="wafLogConfigs" id="@cdktn/provider-awscc.amplifygen3Environment.Amplifygen3EnvironmentConfig.property.wafLogConfigs"></a>

```typescript
public readonly wafLogConfigs: IResolvable | Amplifygen3EnvironmentWafLogConfigs[];
```

- *Type:* cdktn.IResolvable | <a href="#@cdktn/provider-awscc.amplifygen3Environment.Amplifygen3EnvironmentWafLogConfigs">Amplifygen3EnvironmentWafLogConfigs</a>[]

WAF log delivery settings.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/awscc/1.112.0/docs/resources/amplifygen3_environment#waf_log_configs Amplifygen3Environment#waf_log_configs}

---

##### `web`<sup>Optional</sup> <a name="web" id="@cdktn/provider-awscc.amplifygen3Environment.Amplifygen3EnvironmentConfig.property.web"></a>

```typescript
public readonly web: Amplifygen3EnvironmentWeb;
```

- *Type:* <a href="#@cdktn/provider-awscc.amplifygen3Environment.Amplifygen3EnvironmentWeb">Amplifygen3EnvironmentWeb</a>

Web hosting settings for the environment.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/awscc/1.112.0/docs/resources/amplifygen3_environment#web Amplifygen3Environment#web}

---

### Amplifygen3EnvironmentEnvironmentVariables <a name="Amplifygen3EnvironmentEnvironmentVariables" id="@cdktn/provider-awscc.amplifygen3Environment.Amplifygen3EnvironmentEnvironmentVariables"></a>

#### Initializer <a name="Initializer" id="@cdktn/provider-awscc.amplifygen3Environment.Amplifygen3EnvironmentEnvironmentVariables.Initializer"></a>

```typescript
import { amplifygen3Environment } from '@cdktn/provider-awscc'

const amplifygen3EnvironmentEnvironmentVariables: amplifygen3Environment.Amplifygen3EnvironmentEnvironmentVariables = { ... }
```

#### Properties <a name="Properties" id="Properties"></a>

| **Name** | **Type** | **Description** |
| --- | --- | --- |
| <code><a href="#@cdktn/provider-awscc.amplifygen3Environment.Amplifygen3EnvironmentEnvironmentVariables.property.comment">comment</a></code> | <code>string</code> | A comment about the environment variable. |
| <code><a href="#@cdktn/provider-awscc.amplifygen3Environment.Amplifygen3EnvironmentEnvironmentVariables.property.key">key</a></code> | <code>string</code> | The name of the environment variable. |
| <code><a href="#@cdktn/provider-awscc.amplifygen3Environment.Amplifygen3EnvironmentEnvironmentVariables.property.scope">scope</a></code> | <code>string</code> | Where the environment variable is available. |
| <code><a href="#@cdktn/provider-awscc.amplifygen3Environment.Amplifygen3EnvironmentEnvironmentVariables.property.type">type</a></code> | <code>string</code> | Whether the value is plaintext or sensitive. |
| <code><a href="#@cdktn/provider-awscc.amplifygen3Environment.Amplifygen3EnvironmentEnvironmentVariables.property.value">value</a></code> | <code>string</code> | The write-only value of the environment variable. |

---

##### `comment`<sup>Optional</sup> <a name="comment" id="@cdktn/provider-awscc.amplifygen3Environment.Amplifygen3EnvironmentEnvironmentVariables.property.comment"></a>

```typescript
public readonly comment: string;
```

- *Type:* string

A comment about the environment variable.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/awscc/1.112.0/docs/resources/amplifygen3_environment#comment Amplifygen3Environment#comment}

---

##### `key`<sup>Optional</sup> <a name="key" id="@cdktn/provider-awscc.amplifygen3Environment.Amplifygen3EnvironmentEnvironmentVariables.property.key"></a>

```typescript
public readonly key: string;
```

- *Type:* string

The name of the environment variable.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/awscc/1.112.0/docs/resources/amplifygen3_environment#key Amplifygen3Environment#key}

---

##### `scope`<sup>Optional</sup> <a name="scope" id="@cdktn/provider-awscc.amplifygen3Environment.Amplifygen3EnvironmentEnvironmentVariables.property.scope"></a>

```typescript
public readonly scope: string;
```

- *Type:* string

Where the environment variable is available.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/awscc/1.112.0/docs/resources/amplifygen3_environment#scope Amplifygen3Environment#scope}

---

##### `type`<sup>Optional</sup> <a name="type" id="@cdktn/provider-awscc.amplifygen3Environment.Amplifygen3EnvironmentEnvironmentVariables.property.type"></a>

```typescript
public readonly type: string;
```

- *Type:* string

Whether the value is plaintext or sensitive.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/awscc/1.112.0/docs/resources/amplifygen3_environment#type Amplifygen3Environment#type}

---

##### `value`<sup>Optional</sup> <a name="value" id="@cdktn/provider-awscc.amplifygen3Environment.Amplifygen3EnvironmentEnvironmentVariables.property.value"></a>

```typescript
public readonly value: string;
```

- *Type:* string

The write-only value of the environment variable.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/awscc/1.112.0/docs/resources/amplifygen3_environment#value Amplifygen3Environment#value}

---

### Amplifygen3EnvironmentGradualRolloutConfig <a name="Amplifygen3EnvironmentGradualRolloutConfig" id="@cdktn/provider-awscc.amplifygen3Environment.Amplifygen3EnvironmentGradualRolloutConfig"></a>

#### Initializer <a name="Initializer" id="@cdktn/provider-awscc.amplifygen3Environment.Amplifygen3EnvironmentGradualRolloutConfig.Initializer"></a>

```typescript
import { amplifygen3Environment } from '@cdktn/provider-awscc'

const amplifygen3EnvironmentGradualRolloutConfig: amplifygen3Environment.Amplifygen3EnvironmentGradualRolloutConfig = { ... }
```

#### Properties <a name="Properties" id="Properties"></a>

| **Name** | **Type** | **Description** |
| --- | --- | --- |
| <code><a href="#@cdktn/provider-awscc.amplifygen3Environment.Amplifygen3EnvironmentGradualRolloutConfig.property.presetConfig">presetConfig</a></code> | <code><a href="#@cdktn/provider-awscc.amplifygen3Environment.Amplifygen3EnvironmentGradualRolloutConfigPresetConfig">Amplifygen3EnvironmentGradualRolloutConfigPresetConfig</a></code> | A preset gradual rollout strategy. |

---

##### `presetConfig`<sup>Optional</sup> <a name="presetConfig" id="@cdktn/provider-awscc.amplifygen3Environment.Amplifygen3EnvironmentGradualRolloutConfig.property.presetConfig"></a>

```typescript
public readonly presetConfig: Amplifygen3EnvironmentGradualRolloutConfigPresetConfig;
```

- *Type:* <a href="#@cdktn/provider-awscc.amplifygen3Environment.Amplifygen3EnvironmentGradualRolloutConfigPresetConfig">Amplifygen3EnvironmentGradualRolloutConfigPresetConfig</a>

A preset gradual rollout strategy.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/awscc/1.112.0/docs/resources/amplifygen3_environment#preset_config Amplifygen3Environment#preset_config}

---

### Amplifygen3EnvironmentGradualRolloutConfigPresetConfig <a name="Amplifygen3EnvironmentGradualRolloutConfigPresetConfig" id="@cdktn/provider-awscc.amplifygen3Environment.Amplifygen3EnvironmentGradualRolloutConfigPresetConfig"></a>

#### Initializer <a name="Initializer" id="@cdktn/provider-awscc.amplifygen3Environment.Amplifygen3EnvironmentGradualRolloutConfigPresetConfig.Initializer"></a>

```typescript
import { amplifygen3Environment } from '@cdktn/provider-awscc'

const amplifygen3EnvironmentGradualRolloutConfigPresetConfig: amplifygen3Environment.Amplifygen3EnvironmentGradualRolloutConfigPresetConfig = { ... }
```

#### Properties <a name="Properties" id="Properties"></a>

| **Name** | **Type** | **Description** |
| --- | --- | --- |
| <code><a href="#@cdktn/provider-awscc.amplifygen3Environment.Amplifygen3EnvironmentGradualRolloutConfigPresetConfig.property.preset">preset</a></code> | <code>string</code> | The rollout preset. |

---

##### `preset`<sup>Optional</sup> <a name="preset" id="@cdktn/provider-awscc.amplifygen3Environment.Amplifygen3EnvironmentGradualRolloutConfigPresetConfig.property.preset"></a>

```typescript
public readonly preset: string;
```

- *Type:* string

The rollout preset.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/awscc/1.112.0/docs/resources/amplifygen3_environment#preset Amplifygen3Environment#preset}

---

### Amplifygen3EnvironmentNetworkConfig <a name="Amplifygen3EnvironmentNetworkConfig" id="@cdktn/provider-awscc.amplifygen3Environment.Amplifygen3EnvironmentNetworkConfig"></a>

#### Initializer <a name="Initializer" id="@cdktn/provider-awscc.amplifygen3Environment.Amplifygen3EnvironmentNetworkConfig.Initializer"></a>

```typescript
import { amplifygen3Environment } from '@cdktn/provider-awscc'

const amplifygen3EnvironmentNetworkConfig: amplifygen3Environment.Amplifygen3EnvironmentNetworkConfig = { ... }
```

#### Properties <a name="Properties" id="Properties"></a>

| **Name** | **Type** | **Description** |
| --- | --- | --- |
| <code><a href="#@cdktn/provider-awscc.amplifygen3Environment.Amplifygen3EnvironmentNetworkConfig.property.buildNetworkConnectorArn">buildNetworkConnectorArn</a></code> | <code>string</code> | The ARN of the network connector that builds use. |
| <code><a href="#@cdktn/provider-awscc.amplifygen3Environment.Amplifygen3EnvironmentNetworkConfig.property.computeNetworkConnectorArn">computeNetworkConnectorArn</a></code> | <code>string</code> | The ARN of the network connector that runtime compute uses. |

---

##### `buildNetworkConnectorArn`<sup>Optional</sup> <a name="buildNetworkConnectorArn" id="@cdktn/provider-awscc.amplifygen3Environment.Amplifygen3EnvironmentNetworkConfig.property.buildNetworkConnectorArn"></a>

```typescript
public readonly buildNetworkConnectorArn: string;
```

- *Type:* string

The ARN of the network connector that builds use.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/awscc/1.112.0/docs/resources/amplifygen3_environment#build_network_connector_arn Amplifygen3Environment#build_network_connector_arn}

---

##### `computeNetworkConnectorArn`<sup>Optional</sup> <a name="computeNetworkConnectorArn" id="@cdktn/provider-awscc.amplifygen3Environment.Amplifygen3EnvironmentNetworkConfig.property.computeNetworkConnectorArn"></a>

```typescript
public readonly computeNetworkConnectorArn: string;
```

- *Type:* string

The ARN of the network connector that runtime compute uses.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/awscc/1.112.0/docs/resources/amplifygen3_environment#compute_network_connector_arn Amplifygen3Environment#compute_network_connector_arn}

---

### Amplifygen3EnvironmentSourceConfig <a name="Amplifygen3EnvironmentSourceConfig" id="@cdktn/provider-awscc.amplifygen3Environment.Amplifygen3EnvironmentSourceConfig"></a>

#### Initializer <a name="Initializer" id="@cdktn/provider-awscc.amplifygen3Environment.Amplifygen3EnvironmentSourceConfig.Initializer"></a>

```typescript
import { amplifygen3Environment } from '@cdktn/provider-awscc'

const amplifygen3EnvironmentSourceConfig: amplifygen3Environment.Amplifygen3EnvironmentSourceConfig = { ... }
```

#### Properties <a name="Properties" id="Properties"></a>

| **Name** | **Type** | **Description** |
| --- | --- | --- |
| <code><a href="#@cdktn/provider-awscc.amplifygen3Environment.Amplifygen3EnvironmentSourceConfig.property.gitSource">gitSource</a></code> | <code><a href="#@cdktn/provider-awscc.amplifygen3Environment.Amplifygen3EnvironmentSourceConfigGitSource">Amplifygen3EnvironmentSourceConfigGitSource</a></code> | The Git branches the environment deploys from. |

---

##### `gitSource`<sup>Optional</sup> <a name="gitSource" id="@cdktn/provider-awscc.amplifygen3Environment.Amplifygen3EnvironmentSourceConfig.property.gitSource"></a>

```typescript
public readonly gitSource: Amplifygen3EnvironmentSourceConfigGitSource;
```

- *Type:* <a href="#@cdktn/provider-awscc.amplifygen3Environment.Amplifygen3EnvironmentSourceConfigGitSource">Amplifygen3EnvironmentSourceConfigGitSource</a>

The Git branches the environment deploys from.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/awscc/1.112.0/docs/resources/amplifygen3_environment#git_source Amplifygen3Environment#git_source}

---

### Amplifygen3EnvironmentSourceConfigGitSource <a name="Amplifygen3EnvironmentSourceConfigGitSource" id="@cdktn/provider-awscc.amplifygen3Environment.Amplifygen3EnvironmentSourceConfigGitSource"></a>

#### Initializer <a name="Initializer" id="@cdktn/provider-awscc.amplifygen3Environment.Amplifygen3EnvironmentSourceConfigGitSource.Initializer"></a>

```typescript
import { amplifygen3Environment } from '@cdktn/provider-awscc'

const amplifygen3EnvironmentSourceConfigGitSource: amplifygen3Environment.Amplifygen3EnvironmentSourceConfigGitSource = { ... }
```

#### Properties <a name="Properties" id="Properties"></a>

| **Name** | **Type** | **Description** |
| --- | --- | --- |
| <code><a href="#@cdktn/provider-awscc.amplifygen3Environment.Amplifygen3EnvironmentSourceConfigGitSource.property.branchMatchPatterns">branchMatchPatterns</a></code> | <code>string[]</code> | Patterns of the branches that the environment deploys. |
| <code><a href="#@cdktn/provider-awscc.amplifygen3Environment.Amplifygen3EnvironmentSourceConfigGitSource.property.deploymentTriggerEvents">deploymentTriggerEvents</a></code> | <code>string[]</code> | The Git events that start a deployment. |

---

##### `branchMatchPatterns`<sup>Optional</sup> <a name="branchMatchPatterns" id="@cdktn/provider-awscc.amplifygen3Environment.Amplifygen3EnvironmentSourceConfigGitSource.property.branchMatchPatterns"></a>

```typescript
public readonly branchMatchPatterns: string[];
```

- *Type:* string[]

Patterns of the branches that the environment deploys.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/awscc/1.112.0/docs/resources/amplifygen3_environment#branch_match_patterns Amplifygen3Environment#branch_match_patterns}

---

##### `deploymentTriggerEvents`<sup>Optional</sup> <a name="deploymentTriggerEvents" id="@cdktn/provider-awscc.amplifygen3Environment.Amplifygen3EnvironmentSourceConfigGitSource.property.deploymentTriggerEvents"></a>

```typescript
public readonly deploymentTriggerEvents: string[];
```

- *Type:* string[]

The Git events that start a deployment.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/awscc/1.112.0/docs/resources/amplifygen3_environment#deployment_trigger_events Amplifygen3Environment#deployment_trigger_events}

---

### Amplifygen3EnvironmentTags <a name="Amplifygen3EnvironmentTags" id="@cdktn/provider-awscc.amplifygen3Environment.Amplifygen3EnvironmentTags"></a>

#### Initializer <a name="Initializer" id="@cdktn/provider-awscc.amplifygen3Environment.Amplifygen3EnvironmentTags.Initializer"></a>

```typescript
import { amplifygen3Environment } from '@cdktn/provider-awscc'

const amplifygen3EnvironmentTags: amplifygen3Environment.Amplifygen3EnvironmentTags = { ... }
```

#### Properties <a name="Properties" id="Properties"></a>

| **Name** | **Type** | **Description** |
| --- | --- | --- |
| <code><a href="#@cdktn/provider-awscc.amplifygen3Environment.Amplifygen3EnvironmentTags.property.key">key</a></code> | <code>string</code> | The tag key. |
| <code><a href="#@cdktn/provider-awscc.amplifygen3Environment.Amplifygen3EnvironmentTags.property.value">value</a></code> | <code>string</code> | The tag value. |

---

##### `key`<sup>Optional</sup> <a name="key" id="@cdktn/provider-awscc.amplifygen3Environment.Amplifygen3EnvironmentTags.property.key"></a>

```typescript
public readonly key: string;
```

- *Type:* string

The tag key.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/awscc/1.112.0/docs/resources/amplifygen3_environment#key Amplifygen3Environment#key}

---

##### `value`<sup>Optional</sup> <a name="value" id="@cdktn/provider-awscc.amplifygen3Environment.Amplifygen3EnvironmentTags.property.value"></a>

```typescript
public readonly value: string;
```

- *Type:* string

The tag value.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/awscc/1.112.0/docs/resources/amplifygen3_environment#value Amplifygen3Environment#value}

---

### Amplifygen3EnvironmentWafLogConfigs <a name="Amplifygen3EnvironmentWafLogConfigs" id="@cdktn/provider-awscc.amplifygen3Environment.Amplifygen3EnvironmentWafLogConfigs"></a>

#### Initializer <a name="Initializer" id="@cdktn/provider-awscc.amplifygen3Environment.Amplifygen3EnvironmentWafLogConfigs.Initializer"></a>

```typescript
import { amplifygen3Environment } from '@cdktn/provider-awscc'

const amplifygen3EnvironmentWafLogConfigs: amplifygen3Environment.Amplifygen3EnvironmentWafLogConfigs = { ... }
```

#### Properties <a name="Properties" id="Properties"></a>

| **Name** | **Type** | **Description** |
| --- | --- | --- |
| <code><a href="#@cdktn/provider-awscc.amplifygen3Environment.Amplifygen3EnvironmentWafLogConfigs.property.cloudwatchLogsConfig">cloudwatchLogsConfig</a></code> | <code><a href="#@cdktn/provider-awscc.amplifygen3Environment.Amplifygen3EnvironmentWafLogConfigsCloudwatchLogsConfig">Amplifygen3EnvironmentWafLogConfigsCloudwatchLogsConfig</a></code> | Delivery of WAF logs to CloudWatch Logs. |
| <code><a href="#@cdktn/provider-awscc.amplifygen3Environment.Amplifygen3EnvironmentWafLogConfigs.property.s3Config">s3Config</a></code> | <code><a href="#@cdktn/provider-awscc.amplifygen3Environment.Amplifygen3EnvironmentWafLogConfigsS3Config">Amplifygen3EnvironmentWafLogConfigsS3Config</a></code> | Delivery of WAF logs to Amazon S3. |

---

##### `cloudwatchLogsConfig`<sup>Optional</sup> <a name="cloudwatchLogsConfig" id="@cdktn/provider-awscc.amplifygen3Environment.Amplifygen3EnvironmentWafLogConfigs.property.cloudwatchLogsConfig"></a>

```typescript
public readonly cloudwatchLogsConfig: Amplifygen3EnvironmentWafLogConfigsCloudwatchLogsConfig;
```

- *Type:* <a href="#@cdktn/provider-awscc.amplifygen3Environment.Amplifygen3EnvironmentWafLogConfigsCloudwatchLogsConfig">Amplifygen3EnvironmentWafLogConfigsCloudwatchLogsConfig</a>

Delivery of WAF logs to CloudWatch Logs.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/awscc/1.112.0/docs/resources/amplifygen3_environment#cloudwatch_logs_config Amplifygen3Environment#cloudwatch_logs_config}

---

##### `s3Config`<sup>Optional</sup> <a name="s3Config" id="@cdktn/provider-awscc.amplifygen3Environment.Amplifygen3EnvironmentWafLogConfigs.property.s3Config"></a>

```typescript
public readonly s3Config: Amplifygen3EnvironmentWafLogConfigsS3Config;
```

- *Type:* <a href="#@cdktn/provider-awscc.amplifygen3Environment.Amplifygen3EnvironmentWafLogConfigsS3Config">Amplifygen3EnvironmentWafLogConfigsS3Config</a>

Delivery of WAF logs to Amazon S3.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/awscc/1.112.0/docs/resources/amplifygen3_environment#s3_config Amplifygen3Environment#s3_config}

---

### Amplifygen3EnvironmentWafLogConfigsCloudwatchLogsConfig <a name="Amplifygen3EnvironmentWafLogConfigsCloudwatchLogsConfig" id="@cdktn/provider-awscc.amplifygen3Environment.Amplifygen3EnvironmentWafLogConfigsCloudwatchLogsConfig"></a>

#### Initializer <a name="Initializer" id="@cdktn/provider-awscc.amplifygen3Environment.Amplifygen3EnvironmentWafLogConfigsCloudwatchLogsConfig.Initializer"></a>

```typescript
import { amplifygen3Environment } from '@cdktn/provider-awscc'

const amplifygen3EnvironmentWafLogConfigsCloudwatchLogsConfig: amplifygen3Environment.Amplifygen3EnvironmentWafLogConfigsCloudwatchLogsConfig = { ... }
```

#### Properties <a name="Properties" id="Properties"></a>

| **Name** | **Type** | **Description** |
| --- | --- | --- |
| <code><a href="#@cdktn/provider-awscc.amplifygen3Environment.Amplifygen3EnvironmentWafLogConfigsCloudwatchLogsConfig.property.logGroupArn">logGroupArn</a></code> | <code>string</code> | The ARN of the log group that receives the logs. |
| <code><a href="#@cdktn/provider-awscc.amplifygen3Environment.Amplifygen3EnvironmentWafLogConfigsCloudwatchLogsConfig.property.samplingRate">samplingRate</a></code> | <code>number</code> | The percentage of requests to log, from 0 to 100. |
| <code><a href="#@cdktn/provider-awscc.amplifygen3Environment.Amplifygen3EnvironmentWafLogConfigsCloudwatchLogsConfig.property.scope">scope</a></code> | <code>string</code> | Which requests to log. |
| <code><a href="#@cdktn/provider-awscc.amplifygen3Environment.Amplifygen3EnvironmentWafLogConfigsCloudwatchLogsConfig.property.status">status</a></code> | <code>string</code> | Whether delivery is enabled. |

---

##### `logGroupArn`<sup>Optional</sup> <a name="logGroupArn" id="@cdktn/provider-awscc.amplifygen3Environment.Amplifygen3EnvironmentWafLogConfigsCloudwatchLogsConfig.property.logGroupArn"></a>

```typescript
public readonly logGroupArn: string;
```

- *Type:* string

The ARN of the log group that receives the logs.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/awscc/1.112.0/docs/resources/amplifygen3_environment#log_group_arn Amplifygen3Environment#log_group_arn}

---

##### `samplingRate`<sup>Optional</sup> <a name="samplingRate" id="@cdktn/provider-awscc.amplifygen3Environment.Amplifygen3EnvironmentWafLogConfigsCloudwatchLogsConfig.property.samplingRate"></a>

```typescript
public readonly samplingRate: number;
```

- *Type:* number

The percentage of requests to log, from 0 to 100.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/awscc/1.112.0/docs/resources/amplifygen3_environment#sampling_rate Amplifygen3Environment#sampling_rate}

---

##### `scope`<sup>Optional</sup> <a name="scope" id="@cdktn/provider-awscc.amplifygen3Environment.Amplifygen3EnvironmentWafLogConfigsCloudwatchLogsConfig.property.scope"></a>

```typescript
public readonly scope: string;
```

- *Type:* string

Which requests to log.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/awscc/1.112.0/docs/resources/amplifygen3_environment#scope Amplifygen3Environment#scope}

---

##### `status`<sup>Optional</sup> <a name="status" id="@cdktn/provider-awscc.amplifygen3Environment.Amplifygen3EnvironmentWafLogConfigsCloudwatchLogsConfig.property.status"></a>

```typescript
public readonly status: string;
```

- *Type:* string

Whether delivery is enabled.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/awscc/1.112.0/docs/resources/amplifygen3_environment#status Amplifygen3Environment#status}

---

### Amplifygen3EnvironmentWafLogConfigsS3Config <a name="Amplifygen3EnvironmentWafLogConfigsS3Config" id="@cdktn/provider-awscc.amplifygen3Environment.Amplifygen3EnvironmentWafLogConfigsS3Config"></a>

#### Initializer <a name="Initializer" id="@cdktn/provider-awscc.amplifygen3Environment.Amplifygen3EnvironmentWafLogConfigsS3Config.Initializer"></a>

```typescript
import { amplifygen3Environment } from '@cdktn/provider-awscc'

const amplifygen3EnvironmentWafLogConfigsS3Config: amplifygen3Environment.Amplifygen3EnvironmentWafLogConfigsS3Config = { ... }
```

#### Properties <a name="Properties" id="Properties"></a>

| **Name** | **Type** | **Description** |
| --- | --- | --- |
| <code><a href="#@cdktn/provider-awscc.amplifygen3Environment.Amplifygen3EnvironmentWafLogConfigsS3Config.property.bucketArn">bucketArn</a></code> | <code>string</code> | The ARN of the bucket that receives the logs. |
| <code><a href="#@cdktn/provider-awscc.amplifygen3Environment.Amplifygen3EnvironmentWafLogConfigsS3Config.property.samplingRate">samplingRate</a></code> | <code>number</code> | The percentage of requests to log, from 0 to 100. |
| <code><a href="#@cdktn/provider-awscc.amplifygen3Environment.Amplifygen3EnvironmentWafLogConfigsS3Config.property.scope">scope</a></code> | <code>string</code> | Which requests to log. |
| <code><a href="#@cdktn/provider-awscc.amplifygen3Environment.Amplifygen3EnvironmentWafLogConfigsS3Config.property.status">status</a></code> | <code>string</code> | Whether delivery is enabled. |

---

##### `bucketArn`<sup>Optional</sup> <a name="bucketArn" id="@cdktn/provider-awscc.amplifygen3Environment.Amplifygen3EnvironmentWafLogConfigsS3Config.property.bucketArn"></a>

```typescript
public readonly bucketArn: string;
```

- *Type:* string

The ARN of the bucket that receives the logs.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/awscc/1.112.0/docs/resources/amplifygen3_environment#bucket_arn Amplifygen3Environment#bucket_arn}

---

##### `samplingRate`<sup>Optional</sup> <a name="samplingRate" id="@cdktn/provider-awscc.amplifygen3Environment.Amplifygen3EnvironmentWafLogConfigsS3Config.property.samplingRate"></a>

```typescript
public readonly samplingRate: number;
```

- *Type:* number

The percentage of requests to log, from 0 to 100.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/awscc/1.112.0/docs/resources/amplifygen3_environment#sampling_rate Amplifygen3Environment#sampling_rate}

---

##### `scope`<sup>Optional</sup> <a name="scope" id="@cdktn/provider-awscc.amplifygen3Environment.Amplifygen3EnvironmentWafLogConfigsS3Config.property.scope"></a>

```typescript
public readonly scope: string;
```

- *Type:* string

Which requests to log.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/awscc/1.112.0/docs/resources/amplifygen3_environment#scope Amplifygen3Environment#scope}

---

##### `status`<sup>Optional</sup> <a name="status" id="@cdktn/provider-awscc.amplifygen3Environment.Amplifygen3EnvironmentWafLogConfigsS3Config.property.status"></a>

```typescript
public readonly status: string;
```

- *Type:* string

Whether delivery is enabled.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/awscc/1.112.0/docs/resources/amplifygen3_environment#status Amplifygen3Environment#status}

---

### Amplifygen3EnvironmentWeb <a name="Amplifygen3EnvironmentWeb" id="@cdktn/provider-awscc.amplifygen3Environment.Amplifygen3EnvironmentWeb"></a>

#### Initializer <a name="Initializer" id="@cdktn/provider-awscc.amplifygen3Environment.Amplifygen3EnvironmentWeb.Initializer"></a>

```typescript
import { amplifygen3Environment } from '@cdktn/provider-awscc'

const amplifygen3EnvironmentWeb: amplifygen3Environment.Amplifygen3EnvironmentWeb = { ... }
```

#### Properties <a name="Properties" id="Properties"></a>

| **Name** | **Type** | **Description** |
| --- | --- | --- |
| <code><a href="#@cdktn/provider-awscc.amplifygen3Environment.Amplifygen3EnvironmentWeb.property.accessLogConfig">accessLogConfig</a></code> | <code><a href="#@cdktn/provider-awscc.amplifygen3Environment.Amplifygen3EnvironmentWebAccessLogConfig">Amplifygen3EnvironmentWebAccessLogConfig</a></code> | Access log delivery settings. |
| <code><a href="#@cdktn/provider-awscc.amplifygen3Environment.Amplifygen3EnvironmentWeb.property.environmentAliasConfig">environmentAliasConfig</a></code> | <code><a href="#@cdktn/provider-awscc.amplifygen3Environment.Amplifygen3EnvironmentWebEnvironmentAliasConfig">Amplifygen3EnvironmentWebEnvironmentAliasConfig</a></code> | How the environment alias routes traffic. |
| <code><a href="#@cdktn/provider-awscc.amplifygen3Environment.Amplifygen3EnvironmentWeb.property.skewProtectionConfig">skewProtectionConfig</a></code> | <code><a href="#@cdktn/provider-awscc.amplifygen3Environment.Amplifygen3EnvironmentWebSkewProtectionConfig">Amplifygen3EnvironmentWebSkewProtectionConfig</a></code> | Skew protection settings. |

---

##### `accessLogConfig`<sup>Optional</sup> <a name="accessLogConfig" id="@cdktn/provider-awscc.amplifygen3Environment.Amplifygen3EnvironmentWeb.property.accessLogConfig"></a>

```typescript
public readonly accessLogConfig: Amplifygen3EnvironmentWebAccessLogConfig;
```

- *Type:* <a href="#@cdktn/provider-awscc.amplifygen3Environment.Amplifygen3EnvironmentWebAccessLogConfig">Amplifygen3EnvironmentWebAccessLogConfig</a>

Access log delivery settings.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/awscc/1.112.0/docs/resources/amplifygen3_environment#access_log_config Amplifygen3Environment#access_log_config}

---

##### `environmentAliasConfig`<sup>Optional</sup> <a name="environmentAliasConfig" id="@cdktn/provider-awscc.amplifygen3Environment.Amplifygen3EnvironmentWeb.property.environmentAliasConfig"></a>

```typescript
public readonly environmentAliasConfig: Amplifygen3EnvironmentWebEnvironmentAliasConfig;
```

- *Type:* <a href="#@cdktn/provider-awscc.amplifygen3Environment.Amplifygen3EnvironmentWebEnvironmentAliasConfig">Amplifygen3EnvironmentWebEnvironmentAliasConfig</a>

How the environment alias routes traffic.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/awscc/1.112.0/docs/resources/amplifygen3_environment#environment_alias_config Amplifygen3Environment#environment_alias_config}

---

##### `skewProtectionConfig`<sup>Optional</sup> <a name="skewProtectionConfig" id="@cdktn/provider-awscc.amplifygen3Environment.Amplifygen3EnvironmentWeb.property.skewProtectionConfig"></a>

```typescript
public readonly skewProtectionConfig: Amplifygen3EnvironmentWebSkewProtectionConfig;
```

- *Type:* <a href="#@cdktn/provider-awscc.amplifygen3Environment.Amplifygen3EnvironmentWebSkewProtectionConfig">Amplifygen3EnvironmentWebSkewProtectionConfig</a>

Skew protection settings.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/awscc/1.112.0/docs/resources/amplifygen3_environment#skew_protection_config Amplifygen3Environment#skew_protection_config}

---

### Amplifygen3EnvironmentWebAccessLogConfig <a name="Amplifygen3EnvironmentWebAccessLogConfig" id="@cdktn/provider-awscc.amplifygen3Environment.Amplifygen3EnvironmentWebAccessLogConfig"></a>

#### Initializer <a name="Initializer" id="@cdktn/provider-awscc.amplifygen3Environment.Amplifygen3EnvironmentWebAccessLogConfig.Initializer"></a>

```typescript
import { amplifygen3Environment } from '@cdktn/provider-awscc'

const amplifygen3EnvironmentWebAccessLogConfig: amplifygen3Environment.Amplifygen3EnvironmentWebAccessLogConfig = { ... }
```

#### Properties <a name="Properties" id="Properties"></a>

| **Name** | **Type** | **Description** |
| --- | --- | --- |
| <code><a href="#@cdktn/provider-awscc.amplifygen3Environment.Amplifygen3EnvironmentWebAccessLogConfig.property.cloudwatchLogsConfig">cloudwatchLogsConfig</a></code> | <code><a href="#@cdktn/provider-awscc.amplifygen3Environment.Amplifygen3EnvironmentWebAccessLogConfigCloudwatchLogsConfig">Amplifygen3EnvironmentWebAccessLogConfigCloudwatchLogsConfig</a></code> | Delivery of access logs to CloudWatch Logs. |
| <code><a href="#@cdktn/provider-awscc.amplifygen3Environment.Amplifygen3EnvironmentWebAccessLogConfig.property.s3Config">s3Config</a></code> | <code><a href="#@cdktn/provider-awscc.amplifygen3Environment.Amplifygen3EnvironmentWebAccessLogConfigS3Config">Amplifygen3EnvironmentWebAccessLogConfigS3Config</a></code> | Delivery of access logs to Amazon S3. |

---

##### `cloudwatchLogsConfig`<sup>Optional</sup> <a name="cloudwatchLogsConfig" id="@cdktn/provider-awscc.amplifygen3Environment.Amplifygen3EnvironmentWebAccessLogConfig.property.cloudwatchLogsConfig"></a>

```typescript
public readonly cloudwatchLogsConfig: Amplifygen3EnvironmentWebAccessLogConfigCloudwatchLogsConfig;
```

- *Type:* <a href="#@cdktn/provider-awscc.amplifygen3Environment.Amplifygen3EnvironmentWebAccessLogConfigCloudwatchLogsConfig">Amplifygen3EnvironmentWebAccessLogConfigCloudwatchLogsConfig</a>

Delivery of access logs to CloudWatch Logs.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/awscc/1.112.0/docs/resources/amplifygen3_environment#cloudwatch_logs_config Amplifygen3Environment#cloudwatch_logs_config}

---

##### `s3Config`<sup>Optional</sup> <a name="s3Config" id="@cdktn/provider-awscc.amplifygen3Environment.Amplifygen3EnvironmentWebAccessLogConfig.property.s3Config"></a>

```typescript
public readonly s3Config: Amplifygen3EnvironmentWebAccessLogConfigS3Config;
```

- *Type:* <a href="#@cdktn/provider-awscc.amplifygen3Environment.Amplifygen3EnvironmentWebAccessLogConfigS3Config">Amplifygen3EnvironmentWebAccessLogConfigS3Config</a>

Delivery of access logs to Amazon S3.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/awscc/1.112.0/docs/resources/amplifygen3_environment#s3_config Amplifygen3Environment#s3_config}

---

### Amplifygen3EnvironmentWebAccessLogConfigCloudwatchLogsConfig <a name="Amplifygen3EnvironmentWebAccessLogConfigCloudwatchLogsConfig" id="@cdktn/provider-awscc.amplifygen3Environment.Amplifygen3EnvironmentWebAccessLogConfigCloudwatchLogsConfig"></a>

#### Initializer <a name="Initializer" id="@cdktn/provider-awscc.amplifygen3Environment.Amplifygen3EnvironmentWebAccessLogConfigCloudwatchLogsConfig.Initializer"></a>

```typescript
import { amplifygen3Environment } from '@cdktn/provider-awscc'

const amplifygen3EnvironmentWebAccessLogConfigCloudwatchLogsConfig: amplifygen3Environment.Amplifygen3EnvironmentWebAccessLogConfigCloudwatchLogsConfig = { ... }
```

#### Properties <a name="Properties" id="Properties"></a>

| **Name** | **Type** | **Description** |
| --- | --- | --- |
| <code><a href="#@cdktn/provider-awscc.amplifygen3Environment.Amplifygen3EnvironmentWebAccessLogConfigCloudwatchLogsConfig.property.samplingRate">samplingRate</a></code> | <code>number</code> | The percentage of requests to log, from 0 to 100. |
| <code><a href="#@cdktn/provider-awscc.amplifygen3Environment.Amplifygen3EnvironmentWebAccessLogConfigCloudwatchLogsConfig.property.status">status</a></code> | <code>string</code> | Whether delivery is enabled. |

---

##### `samplingRate`<sup>Optional</sup> <a name="samplingRate" id="@cdktn/provider-awscc.amplifygen3Environment.Amplifygen3EnvironmentWebAccessLogConfigCloudwatchLogsConfig.property.samplingRate"></a>

```typescript
public readonly samplingRate: number;
```

- *Type:* number

The percentage of requests to log, from 0 to 100.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/awscc/1.112.0/docs/resources/amplifygen3_environment#sampling_rate Amplifygen3Environment#sampling_rate}

---

##### `status`<sup>Optional</sup> <a name="status" id="@cdktn/provider-awscc.amplifygen3Environment.Amplifygen3EnvironmentWebAccessLogConfigCloudwatchLogsConfig.property.status"></a>

```typescript
public readonly status: string;
```

- *Type:* string

Whether delivery is enabled.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/awscc/1.112.0/docs/resources/amplifygen3_environment#status Amplifygen3Environment#status}

---

### Amplifygen3EnvironmentWebAccessLogConfigS3Config <a name="Amplifygen3EnvironmentWebAccessLogConfigS3Config" id="@cdktn/provider-awscc.amplifygen3Environment.Amplifygen3EnvironmentWebAccessLogConfigS3Config"></a>

#### Initializer <a name="Initializer" id="@cdktn/provider-awscc.amplifygen3Environment.Amplifygen3EnvironmentWebAccessLogConfigS3Config.Initializer"></a>

```typescript
import { amplifygen3Environment } from '@cdktn/provider-awscc'

const amplifygen3EnvironmentWebAccessLogConfigS3Config: amplifygen3Environment.Amplifygen3EnvironmentWebAccessLogConfigS3Config = { ... }
```

#### Properties <a name="Properties" id="Properties"></a>

| **Name** | **Type** | **Description** |
| --- | --- | --- |
| <code><a href="#@cdktn/provider-awscc.amplifygen3Environment.Amplifygen3EnvironmentWebAccessLogConfigS3Config.property.bucketArn">bucketArn</a></code> | <code>string</code> | The ARN of the bucket that receives the logs. |
| <code><a href="#@cdktn/provider-awscc.amplifygen3Environment.Amplifygen3EnvironmentWebAccessLogConfigS3Config.property.samplingRate">samplingRate</a></code> | <code>number</code> | The percentage of requests to log, from 0 to 100. |
| <code><a href="#@cdktn/provider-awscc.amplifygen3Environment.Amplifygen3EnvironmentWebAccessLogConfigS3Config.property.status">status</a></code> | <code>string</code> | Whether delivery is enabled. |

---

##### `bucketArn`<sup>Optional</sup> <a name="bucketArn" id="@cdktn/provider-awscc.amplifygen3Environment.Amplifygen3EnvironmentWebAccessLogConfigS3Config.property.bucketArn"></a>

```typescript
public readonly bucketArn: string;
```

- *Type:* string

The ARN of the bucket that receives the logs.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/awscc/1.112.0/docs/resources/amplifygen3_environment#bucket_arn Amplifygen3Environment#bucket_arn}

---

##### `samplingRate`<sup>Optional</sup> <a name="samplingRate" id="@cdktn/provider-awscc.amplifygen3Environment.Amplifygen3EnvironmentWebAccessLogConfigS3Config.property.samplingRate"></a>

```typescript
public readonly samplingRate: number;
```

- *Type:* number

The percentage of requests to log, from 0 to 100.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/awscc/1.112.0/docs/resources/amplifygen3_environment#sampling_rate Amplifygen3Environment#sampling_rate}

---

##### `status`<sup>Optional</sup> <a name="status" id="@cdktn/provider-awscc.amplifygen3Environment.Amplifygen3EnvironmentWebAccessLogConfigS3Config.property.status"></a>

```typescript
public readonly status: string;
```

- *Type:* string

Whether delivery is enabled.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/awscc/1.112.0/docs/resources/amplifygen3_environment#status Amplifygen3Environment#status}

---

### Amplifygen3EnvironmentWebEnvironmentAliasConfig <a name="Amplifygen3EnvironmentWebEnvironmentAliasConfig" id="@cdktn/provider-awscc.amplifygen3Environment.Amplifygen3EnvironmentWebEnvironmentAliasConfig"></a>

#### Initializer <a name="Initializer" id="@cdktn/provider-awscc.amplifygen3Environment.Amplifygen3EnvironmentWebEnvironmentAliasConfig.Initializer"></a>

```typescript
import { amplifygen3Environment } from '@cdktn/provider-awscc'

const amplifygen3EnvironmentWebEnvironmentAliasConfig: amplifygen3Environment.Amplifygen3EnvironmentWebEnvironmentAliasConfig = { ... }
```

#### Properties <a name="Properties" id="Properties"></a>

| **Name** | **Type** | **Description** |
| --- | --- | --- |
| <code><a href="#@cdktn/provider-awscc.amplifygen3Environment.Amplifygen3EnvironmentWebEnvironmentAliasConfig.property.routingMode">routingMode</a></code> | <code>string</code> | The routing mode. |

---

##### `routingMode`<sup>Optional</sup> <a name="routingMode" id="@cdktn/provider-awscc.amplifygen3Environment.Amplifygen3EnvironmentWebEnvironmentAliasConfig.property.routingMode"></a>

```typescript
public readonly routingMode: string;
```

- *Type:* string

The routing mode.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/awscc/1.112.0/docs/resources/amplifygen3_environment#routing_mode Amplifygen3Environment#routing_mode}

---

### Amplifygen3EnvironmentWebSkewProtectionConfig <a name="Amplifygen3EnvironmentWebSkewProtectionConfig" id="@cdktn/provider-awscc.amplifygen3Environment.Amplifygen3EnvironmentWebSkewProtectionConfig"></a>

#### Initializer <a name="Initializer" id="@cdktn/provider-awscc.amplifygen3Environment.Amplifygen3EnvironmentWebSkewProtectionConfig.Initializer"></a>

```typescript
import { amplifygen3Environment } from '@cdktn/provider-awscc'

const amplifygen3EnvironmentWebSkewProtectionConfig: amplifygen3Environment.Amplifygen3EnvironmentWebSkewProtectionConfig = { ... }
```

#### Properties <a name="Properties" id="Properties"></a>

| **Name** | **Type** | **Description** |
| --- | --- | --- |
| <code><a href="#@cdktn/provider-awscc.amplifygen3Environment.Amplifygen3EnvironmentWebSkewProtectionConfig.property.cookieMaxAgeSeconds">cookieMaxAgeSeconds</a></code> | <code>number</code> | The maximum age of the skew protection cookie, in seconds. |
| <code><a href="#@cdktn/provider-awscc.amplifygen3Environment.Amplifygen3EnvironmentWebSkewProtectionConfig.property.status">status</a></code> | <code>string</code> | Whether skew protection is enabled. |

---

##### `cookieMaxAgeSeconds`<sup>Optional</sup> <a name="cookieMaxAgeSeconds" id="@cdktn/provider-awscc.amplifygen3Environment.Amplifygen3EnvironmentWebSkewProtectionConfig.property.cookieMaxAgeSeconds"></a>

```typescript
public readonly cookieMaxAgeSeconds: number;
```

- *Type:* number

The maximum age of the skew protection cookie, in seconds.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/awscc/1.112.0/docs/resources/amplifygen3_environment#cookie_max_age_seconds Amplifygen3Environment#cookie_max_age_seconds}

---

##### `status`<sup>Optional</sup> <a name="status" id="@cdktn/provider-awscc.amplifygen3Environment.Amplifygen3EnvironmentWebSkewProtectionConfig.property.status"></a>

```typescript
public readonly status: string;
```

- *Type:* string

Whether skew protection is enabled.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/awscc/1.112.0/docs/resources/amplifygen3_environment#status Amplifygen3Environment#status}

---

## Classes <a name="Classes" id="Classes"></a>

### Amplifygen3EnvironmentBackendDatabaseLogConfigCloudwatchLogsConfigOutputReference <a name="Amplifygen3EnvironmentBackendDatabaseLogConfigCloudwatchLogsConfigOutputReference" id="@cdktn/provider-awscc.amplifygen3Environment.Amplifygen3EnvironmentBackendDatabaseLogConfigCloudwatchLogsConfigOutputReference"></a>

#### Initializers <a name="Initializers" id="@cdktn/provider-awscc.amplifygen3Environment.Amplifygen3EnvironmentBackendDatabaseLogConfigCloudwatchLogsConfigOutputReference.Initializer"></a>

```typescript
import { amplifygen3Environment } from '@cdktn/provider-awscc'

new amplifygen3Environment.Amplifygen3EnvironmentBackendDatabaseLogConfigCloudwatchLogsConfigOutputReference(terraformResource: IInterpolatingParent, terraformAttribute: string)
```

| **Name** | **Type** | **Description** |
| --- | --- | --- |
| <code><a href="#@cdktn/provider-awscc.amplifygen3Environment.Amplifygen3EnvironmentBackendDatabaseLogConfigCloudwatchLogsConfigOutputReference.Initializer.parameter.terraformResource">terraformResource</a></code> | <code>cdktn.IInterpolatingParent</code> | The parent resource. |
| <code><a href="#@cdktn/provider-awscc.amplifygen3Environment.Amplifygen3EnvironmentBackendDatabaseLogConfigCloudwatchLogsConfigOutputReference.Initializer.parameter.terraformAttribute">terraformAttribute</a></code> | <code>string</code> | The attribute on the parent resource this class is referencing. |

---

##### `terraformResource`<sup>Required</sup> <a name="terraformResource" id="@cdktn/provider-awscc.amplifygen3Environment.Amplifygen3EnvironmentBackendDatabaseLogConfigCloudwatchLogsConfigOutputReference.Initializer.parameter.terraformResource"></a>

- *Type:* cdktn.IInterpolatingParent

The parent resource.

---

##### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-awscc.amplifygen3Environment.Amplifygen3EnvironmentBackendDatabaseLogConfigCloudwatchLogsConfigOutputReference.Initializer.parameter.terraformAttribute"></a>

- *Type:* string

The attribute on the parent resource this class is referencing.

---

#### Methods <a name="Methods" id="Methods"></a>

| **Name** | **Description** |
| --- | --- |
| <code><a href="#@cdktn/provider-awscc.amplifygen3Environment.Amplifygen3EnvironmentBackendDatabaseLogConfigCloudwatchLogsConfigOutputReference.computeFqn">computeFqn</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.amplifygen3Environment.Amplifygen3EnvironmentBackendDatabaseLogConfigCloudwatchLogsConfigOutputReference.getAnyMapAttribute">getAnyMapAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.amplifygen3Environment.Amplifygen3EnvironmentBackendDatabaseLogConfigCloudwatchLogsConfigOutputReference.getBooleanAttribute">getBooleanAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.amplifygen3Environment.Amplifygen3EnvironmentBackendDatabaseLogConfigCloudwatchLogsConfigOutputReference.getBooleanMapAttribute">getBooleanMapAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.amplifygen3Environment.Amplifygen3EnvironmentBackendDatabaseLogConfigCloudwatchLogsConfigOutputReference.getListAttribute">getListAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.amplifygen3Environment.Amplifygen3EnvironmentBackendDatabaseLogConfigCloudwatchLogsConfigOutputReference.getNumberAttribute">getNumberAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.amplifygen3Environment.Amplifygen3EnvironmentBackendDatabaseLogConfigCloudwatchLogsConfigOutputReference.getNumberListAttribute">getNumberListAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.amplifygen3Environment.Amplifygen3EnvironmentBackendDatabaseLogConfigCloudwatchLogsConfigOutputReference.getNumberMapAttribute">getNumberMapAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.amplifygen3Environment.Amplifygen3EnvironmentBackendDatabaseLogConfigCloudwatchLogsConfigOutputReference.getStringAttribute">getStringAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.amplifygen3Environment.Amplifygen3EnvironmentBackendDatabaseLogConfigCloudwatchLogsConfigOutputReference.getStringMapAttribute">getStringMapAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.amplifygen3Environment.Amplifygen3EnvironmentBackendDatabaseLogConfigCloudwatchLogsConfigOutputReference.interpolationForAttribute">interpolationForAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.amplifygen3Environment.Amplifygen3EnvironmentBackendDatabaseLogConfigCloudwatchLogsConfigOutputReference.resolve">resolve</a></code> | Produce the Token's value at resolution time. |
| <code><a href="#@cdktn/provider-awscc.amplifygen3Environment.Amplifygen3EnvironmentBackendDatabaseLogConfigCloudwatchLogsConfigOutputReference.toString">toString</a></code> | Return a string representation of this resolvable object. |
| <code><a href="#@cdktn/provider-awscc.amplifygen3Environment.Amplifygen3EnvironmentBackendDatabaseLogConfigCloudwatchLogsConfigOutputReference.resetSamplingRate">resetSamplingRate</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.amplifygen3Environment.Amplifygen3EnvironmentBackendDatabaseLogConfigCloudwatchLogsConfigOutputReference.resetStatus">resetStatus</a></code> | *No description.* |

---

##### `computeFqn` <a name="computeFqn" id="@cdktn/provider-awscc.amplifygen3Environment.Amplifygen3EnvironmentBackendDatabaseLogConfigCloudwatchLogsConfigOutputReference.computeFqn"></a>

```typescript
public computeFqn(): string
```

##### `getAnyMapAttribute` <a name="getAnyMapAttribute" id="@cdktn/provider-awscc.amplifygen3Environment.Amplifygen3EnvironmentBackendDatabaseLogConfigCloudwatchLogsConfigOutputReference.getAnyMapAttribute"></a>

```typescript
public getAnyMapAttribute(terraformAttribute: string): {[ key: string ]: any}
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-awscc.amplifygen3Environment.Amplifygen3EnvironmentBackendDatabaseLogConfigCloudwatchLogsConfigOutputReference.getAnyMapAttribute.parameter.terraformAttribute"></a>

- *Type:* string

---

##### `getBooleanAttribute` <a name="getBooleanAttribute" id="@cdktn/provider-awscc.amplifygen3Environment.Amplifygen3EnvironmentBackendDatabaseLogConfigCloudwatchLogsConfigOutputReference.getBooleanAttribute"></a>

```typescript
public getBooleanAttribute(terraformAttribute: string): IResolvable
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-awscc.amplifygen3Environment.Amplifygen3EnvironmentBackendDatabaseLogConfigCloudwatchLogsConfigOutputReference.getBooleanAttribute.parameter.terraformAttribute"></a>

- *Type:* string

---

##### `getBooleanMapAttribute` <a name="getBooleanMapAttribute" id="@cdktn/provider-awscc.amplifygen3Environment.Amplifygen3EnvironmentBackendDatabaseLogConfigCloudwatchLogsConfigOutputReference.getBooleanMapAttribute"></a>

```typescript
public getBooleanMapAttribute(terraformAttribute: string): {[ key: string ]: boolean}
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-awscc.amplifygen3Environment.Amplifygen3EnvironmentBackendDatabaseLogConfigCloudwatchLogsConfigOutputReference.getBooleanMapAttribute.parameter.terraformAttribute"></a>

- *Type:* string

---

##### `getListAttribute` <a name="getListAttribute" id="@cdktn/provider-awscc.amplifygen3Environment.Amplifygen3EnvironmentBackendDatabaseLogConfigCloudwatchLogsConfigOutputReference.getListAttribute"></a>

```typescript
public getListAttribute(terraformAttribute: string): string[]
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-awscc.amplifygen3Environment.Amplifygen3EnvironmentBackendDatabaseLogConfigCloudwatchLogsConfigOutputReference.getListAttribute.parameter.terraformAttribute"></a>

- *Type:* string

---

##### `getNumberAttribute` <a name="getNumberAttribute" id="@cdktn/provider-awscc.amplifygen3Environment.Amplifygen3EnvironmentBackendDatabaseLogConfigCloudwatchLogsConfigOutputReference.getNumberAttribute"></a>

```typescript
public getNumberAttribute(terraformAttribute: string): number
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-awscc.amplifygen3Environment.Amplifygen3EnvironmentBackendDatabaseLogConfigCloudwatchLogsConfigOutputReference.getNumberAttribute.parameter.terraformAttribute"></a>

- *Type:* string

---

##### `getNumberListAttribute` <a name="getNumberListAttribute" id="@cdktn/provider-awscc.amplifygen3Environment.Amplifygen3EnvironmentBackendDatabaseLogConfigCloudwatchLogsConfigOutputReference.getNumberListAttribute"></a>

```typescript
public getNumberListAttribute(terraformAttribute: string): number[]
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-awscc.amplifygen3Environment.Amplifygen3EnvironmentBackendDatabaseLogConfigCloudwatchLogsConfigOutputReference.getNumberListAttribute.parameter.terraformAttribute"></a>

- *Type:* string

---

##### `getNumberMapAttribute` <a name="getNumberMapAttribute" id="@cdktn/provider-awscc.amplifygen3Environment.Amplifygen3EnvironmentBackendDatabaseLogConfigCloudwatchLogsConfigOutputReference.getNumberMapAttribute"></a>

```typescript
public getNumberMapAttribute(terraformAttribute: string): {[ key: string ]: number}
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-awscc.amplifygen3Environment.Amplifygen3EnvironmentBackendDatabaseLogConfigCloudwatchLogsConfigOutputReference.getNumberMapAttribute.parameter.terraformAttribute"></a>

- *Type:* string

---

##### `getStringAttribute` <a name="getStringAttribute" id="@cdktn/provider-awscc.amplifygen3Environment.Amplifygen3EnvironmentBackendDatabaseLogConfigCloudwatchLogsConfigOutputReference.getStringAttribute"></a>

```typescript
public getStringAttribute(terraformAttribute: string): string
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-awscc.amplifygen3Environment.Amplifygen3EnvironmentBackendDatabaseLogConfigCloudwatchLogsConfigOutputReference.getStringAttribute.parameter.terraformAttribute"></a>

- *Type:* string

---

##### `getStringMapAttribute` <a name="getStringMapAttribute" id="@cdktn/provider-awscc.amplifygen3Environment.Amplifygen3EnvironmentBackendDatabaseLogConfigCloudwatchLogsConfigOutputReference.getStringMapAttribute"></a>

```typescript
public getStringMapAttribute(terraformAttribute: string): {[ key: string ]: string}
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-awscc.amplifygen3Environment.Amplifygen3EnvironmentBackendDatabaseLogConfigCloudwatchLogsConfigOutputReference.getStringMapAttribute.parameter.terraformAttribute"></a>

- *Type:* string

---

##### `interpolationForAttribute` <a name="interpolationForAttribute" id="@cdktn/provider-awscc.amplifygen3Environment.Amplifygen3EnvironmentBackendDatabaseLogConfigCloudwatchLogsConfigOutputReference.interpolationForAttribute"></a>

```typescript
public interpolationForAttribute(property: string): IResolvable
```

###### `property`<sup>Required</sup> <a name="property" id="@cdktn/provider-awscc.amplifygen3Environment.Amplifygen3EnvironmentBackendDatabaseLogConfigCloudwatchLogsConfigOutputReference.interpolationForAttribute.parameter.property"></a>

- *Type:* string

---

##### `resolve` <a name="resolve" id="@cdktn/provider-awscc.amplifygen3Environment.Amplifygen3EnvironmentBackendDatabaseLogConfigCloudwatchLogsConfigOutputReference.resolve"></a>

```typescript
public resolve(_context: IResolveContext): any
```

Produce the Token's value at resolution time.

###### `_context`<sup>Required</sup> <a name="_context" id="@cdktn/provider-awscc.amplifygen3Environment.Amplifygen3EnvironmentBackendDatabaseLogConfigCloudwatchLogsConfigOutputReference.resolve.parameter._context"></a>

- *Type:* cdktn.IResolveContext

---

##### `toString` <a name="toString" id="@cdktn/provider-awscc.amplifygen3Environment.Amplifygen3EnvironmentBackendDatabaseLogConfigCloudwatchLogsConfigOutputReference.toString"></a>

```typescript
public toString(): string
```

Return a string representation of this resolvable object.

Returns a reversible string representation.

##### `resetSamplingRate` <a name="resetSamplingRate" id="@cdktn/provider-awscc.amplifygen3Environment.Amplifygen3EnvironmentBackendDatabaseLogConfigCloudwatchLogsConfigOutputReference.resetSamplingRate"></a>

```typescript
public resetSamplingRate(): void
```

##### `resetStatus` <a name="resetStatus" id="@cdktn/provider-awscc.amplifygen3Environment.Amplifygen3EnvironmentBackendDatabaseLogConfigCloudwatchLogsConfigOutputReference.resetStatus"></a>

```typescript
public resetStatus(): void
```


#### Properties <a name="Properties" id="Properties"></a>

| **Name** | **Type** | **Description** |
| --- | --- | --- |
| <code><a href="#@cdktn/provider-awscc.amplifygen3Environment.Amplifygen3EnvironmentBackendDatabaseLogConfigCloudwatchLogsConfigOutputReference.property.creationStack">creationStack</a></code> | <code>string[]</code> | The creation stack of this resolvable which will be appended to errors thrown during resolution. |
| <code><a href="#@cdktn/provider-awscc.amplifygen3Environment.Amplifygen3EnvironmentBackendDatabaseLogConfigCloudwatchLogsConfigOutputReference.property.fqn">fqn</a></code> | <code>string</code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.amplifygen3Environment.Amplifygen3EnvironmentBackendDatabaseLogConfigCloudwatchLogsConfigOutputReference.property.logGroupArn">logGroupArn</a></code> | <code>string</code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.amplifygen3Environment.Amplifygen3EnvironmentBackendDatabaseLogConfigCloudwatchLogsConfigOutputReference.property.samplingRateInput">samplingRateInput</a></code> | <code>number</code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.amplifygen3Environment.Amplifygen3EnvironmentBackendDatabaseLogConfigCloudwatchLogsConfigOutputReference.property.statusInput">statusInput</a></code> | <code>string</code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.amplifygen3Environment.Amplifygen3EnvironmentBackendDatabaseLogConfigCloudwatchLogsConfigOutputReference.property.samplingRate">samplingRate</a></code> | <code>number</code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.amplifygen3Environment.Amplifygen3EnvironmentBackendDatabaseLogConfigCloudwatchLogsConfigOutputReference.property.status">status</a></code> | <code>string</code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.amplifygen3Environment.Amplifygen3EnvironmentBackendDatabaseLogConfigCloudwatchLogsConfigOutputReference.property.internalValue">internalValue</a></code> | <code>cdktn.IResolvable \| <a href="#@cdktn/provider-awscc.amplifygen3Environment.Amplifygen3EnvironmentBackendDatabaseLogConfigCloudwatchLogsConfig">Amplifygen3EnvironmentBackendDatabaseLogConfigCloudwatchLogsConfig</a></code> | *No description.* |

---

##### `creationStack`<sup>Required</sup> <a name="creationStack" id="@cdktn/provider-awscc.amplifygen3Environment.Amplifygen3EnvironmentBackendDatabaseLogConfigCloudwatchLogsConfigOutputReference.property.creationStack"></a>

```typescript
public readonly creationStack: string[];
```

- *Type:* string[]

The creation stack of this resolvable which will be appended to errors thrown during resolution.

If this returns an empty array the stack will not be attached.

---

##### `fqn`<sup>Required</sup> <a name="fqn" id="@cdktn/provider-awscc.amplifygen3Environment.Amplifygen3EnvironmentBackendDatabaseLogConfigCloudwatchLogsConfigOutputReference.property.fqn"></a>

```typescript
public readonly fqn: string;
```

- *Type:* string

---

##### `logGroupArn`<sup>Required</sup> <a name="logGroupArn" id="@cdktn/provider-awscc.amplifygen3Environment.Amplifygen3EnvironmentBackendDatabaseLogConfigCloudwatchLogsConfigOutputReference.property.logGroupArn"></a>

```typescript
public readonly logGroupArn: string;
```

- *Type:* string

---

##### `samplingRateInput`<sup>Optional</sup> <a name="samplingRateInput" id="@cdktn/provider-awscc.amplifygen3Environment.Amplifygen3EnvironmentBackendDatabaseLogConfigCloudwatchLogsConfigOutputReference.property.samplingRateInput"></a>

```typescript
public readonly samplingRateInput: number;
```

- *Type:* number

---

##### `statusInput`<sup>Optional</sup> <a name="statusInput" id="@cdktn/provider-awscc.amplifygen3Environment.Amplifygen3EnvironmentBackendDatabaseLogConfigCloudwatchLogsConfigOutputReference.property.statusInput"></a>

```typescript
public readonly statusInput: string;
```

- *Type:* string

---

##### `samplingRate`<sup>Required</sup> <a name="samplingRate" id="@cdktn/provider-awscc.amplifygen3Environment.Amplifygen3EnvironmentBackendDatabaseLogConfigCloudwatchLogsConfigOutputReference.property.samplingRate"></a>

```typescript
public readonly samplingRate: number;
```

- *Type:* number

---

##### `status`<sup>Required</sup> <a name="status" id="@cdktn/provider-awscc.amplifygen3Environment.Amplifygen3EnvironmentBackendDatabaseLogConfigCloudwatchLogsConfigOutputReference.property.status"></a>

```typescript
public readonly status: string;
```

- *Type:* string

---

##### `internalValue`<sup>Optional</sup> <a name="internalValue" id="@cdktn/provider-awscc.amplifygen3Environment.Amplifygen3EnvironmentBackendDatabaseLogConfigCloudwatchLogsConfigOutputReference.property.internalValue"></a>

```typescript
public readonly internalValue: IResolvable | Amplifygen3EnvironmentBackendDatabaseLogConfigCloudwatchLogsConfig;
```

- *Type:* cdktn.IResolvable | <a href="#@cdktn/provider-awscc.amplifygen3Environment.Amplifygen3EnvironmentBackendDatabaseLogConfigCloudwatchLogsConfig">Amplifygen3EnvironmentBackendDatabaseLogConfigCloudwatchLogsConfig</a>

---


### Amplifygen3EnvironmentBackendDatabaseLogConfigOutputReference <a name="Amplifygen3EnvironmentBackendDatabaseLogConfigOutputReference" id="@cdktn/provider-awscc.amplifygen3Environment.Amplifygen3EnvironmentBackendDatabaseLogConfigOutputReference"></a>

#### Initializers <a name="Initializers" id="@cdktn/provider-awscc.amplifygen3Environment.Amplifygen3EnvironmentBackendDatabaseLogConfigOutputReference.Initializer"></a>

```typescript
import { amplifygen3Environment } from '@cdktn/provider-awscc'

new amplifygen3Environment.Amplifygen3EnvironmentBackendDatabaseLogConfigOutputReference(terraformResource: IInterpolatingParent, terraformAttribute: string)
```

| **Name** | **Type** | **Description** |
| --- | --- | --- |
| <code><a href="#@cdktn/provider-awscc.amplifygen3Environment.Amplifygen3EnvironmentBackendDatabaseLogConfigOutputReference.Initializer.parameter.terraformResource">terraformResource</a></code> | <code>cdktn.IInterpolatingParent</code> | The parent resource. |
| <code><a href="#@cdktn/provider-awscc.amplifygen3Environment.Amplifygen3EnvironmentBackendDatabaseLogConfigOutputReference.Initializer.parameter.terraformAttribute">terraformAttribute</a></code> | <code>string</code> | The attribute on the parent resource this class is referencing. |

---

##### `terraformResource`<sup>Required</sup> <a name="terraformResource" id="@cdktn/provider-awscc.amplifygen3Environment.Amplifygen3EnvironmentBackendDatabaseLogConfigOutputReference.Initializer.parameter.terraformResource"></a>

- *Type:* cdktn.IInterpolatingParent

The parent resource.

---

##### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-awscc.amplifygen3Environment.Amplifygen3EnvironmentBackendDatabaseLogConfigOutputReference.Initializer.parameter.terraformAttribute"></a>

- *Type:* string

The attribute on the parent resource this class is referencing.

---

#### Methods <a name="Methods" id="Methods"></a>

| **Name** | **Description** |
| --- | --- |
| <code><a href="#@cdktn/provider-awscc.amplifygen3Environment.Amplifygen3EnvironmentBackendDatabaseLogConfigOutputReference.computeFqn">computeFqn</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.amplifygen3Environment.Amplifygen3EnvironmentBackendDatabaseLogConfigOutputReference.getAnyMapAttribute">getAnyMapAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.amplifygen3Environment.Amplifygen3EnvironmentBackendDatabaseLogConfigOutputReference.getBooleanAttribute">getBooleanAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.amplifygen3Environment.Amplifygen3EnvironmentBackendDatabaseLogConfigOutputReference.getBooleanMapAttribute">getBooleanMapAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.amplifygen3Environment.Amplifygen3EnvironmentBackendDatabaseLogConfigOutputReference.getListAttribute">getListAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.amplifygen3Environment.Amplifygen3EnvironmentBackendDatabaseLogConfigOutputReference.getNumberAttribute">getNumberAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.amplifygen3Environment.Amplifygen3EnvironmentBackendDatabaseLogConfigOutputReference.getNumberListAttribute">getNumberListAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.amplifygen3Environment.Amplifygen3EnvironmentBackendDatabaseLogConfigOutputReference.getNumberMapAttribute">getNumberMapAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.amplifygen3Environment.Amplifygen3EnvironmentBackendDatabaseLogConfigOutputReference.getStringAttribute">getStringAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.amplifygen3Environment.Amplifygen3EnvironmentBackendDatabaseLogConfigOutputReference.getStringMapAttribute">getStringMapAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.amplifygen3Environment.Amplifygen3EnvironmentBackendDatabaseLogConfigOutputReference.interpolationForAttribute">interpolationForAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.amplifygen3Environment.Amplifygen3EnvironmentBackendDatabaseLogConfigOutputReference.resolve">resolve</a></code> | Produce the Token's value at resolution time. |
| <code><a href="#@cdktn/provider-awscc.amplifygen3Environment.Amplifygen3EnvironmentBackendDatabaseLogConfigOutputReference.toString">toString</a></code> | Return a string representation of this resolvable object. |
| <code><a href="#@cdktn/provider-awscc.amplifygen3Environment.Amplifygen3EnvironmentBackendDatabaseLogConfigOutputReference.putCloudwatchLogsConfig">putCloudwatchLogsConfig</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.amplifygen3Environment.Amplifygen3EnvironmentBackendDatabaseLogConfigOutputReference.putS3Config">putS3Config</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.amplifygen3Environment.Amplifygen3EnvironmentBackendDatabaseLogConfigOutputReference.resetCloudwatchLogsConfig">resetCloudwatchLogsConfig</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.amplifygen3Environment.Amplifygen3EnvironmentBackendDatabaseLogConfigOutputReference.resetS3Config">resetS3Config</a></code> | *No description.* |

---

##### `computeFqn` <a name="computeFqn" id="@cdktn/provider-awscc.amplifygen3Environment.Amplifygen3EnvironmentBackendDatabaseLogConfigOutputReference.computeFqn"></a>

```typescript
public computeFqn(): string
```

##### `getAnyMapAttribute` <a name="getAnyMapAttribute" id="@cdktn/provider-awscc.amplifygen3Environment.Amplifygen3EnvironmentBackendDatabaseLogConfigOutputReference.getAnyMapAttribute"></a>

```typescript
public getAnyMapAttribute(terraformAttribute: string): {[ key: string ]: any}
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-awscc.amplifygen3Environment.Amplifygen3EnvironmentBackendDatabaseLogConfigOutputReference.getAnyMapAttribute.parameter.terraformAttribute"></a>

- *Type:* string

---

##### `getBooleanAttribute` <a name="getBooleanAttribute" id="@cdktn/provider-awscc.amplifygen3Environment.Amplifygen3EnvironmentBackendDatabaseLogConfigOutputReference.getBooleanAttribute"></a>

```typescript
public getBooleanAttribute(terraformAttribute: string): IResolvable
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-awscc.amplifygen3Environment.Amplifygen3EnvironmentBackendDatabaseLogConfigOutputReference.getBooleanAttribute.parameter.terraformAttribute"></a>

- *Type:* string

---

##### `getBooleanMapAttribute` <a name="getBooleanMapAttribute" id="@cdktn/provider-awscc.amplifygen3Environment.Amplifygen3EnvironmentBackendDatabaseLogConfigOutputReference.getBooleanMapAttribute"></a>

```typescript
public getBooleanMapAttribute(terraformAttribute: string): {[ key: string ]: boolean}
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-awscc.amplifygen3Environment.Amplifygen3EnvironmentBackendDatabaseLogConfigOutputReference.getBooleanMapAttribute.parameter.terraformAttribute"></a>

- *Type:* string

---

##### `getListAttribute` <a name="getListAttribute" id="@cdktn/provider-awscc.amplifygen3Environment.Amplifygen3EnvironmentBackendDatabaseLogConfigOutputReference.getListAttribute"></a>

```typescript
public getListAttribute(terraformAttribute: string): string[]
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-awscc.amplifygen3Environment.Amplifygen3EnvironmentBackendDatabaseLogConfigOutputReference.getListAttribute.parameter.terraformAttribute"></a>

- *Type:* string

---

##### `getNumberAttribute` <a name="getNumberAttribute" id="@cdktn/provider-awscc.amplifygen3Environment.Amplifygen3EnvironmentBackendDatabaseLogConfigOutputReference.getNumberAttribute"></a>

```typescript
public getNumberAttribute(terraformAttribute: string): number
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-awscc.amplifygen3Environment.Amplifygen3EnvironmentBackendDatabaseLogConfigOutputReference.getNumberAttribute.parameter.terraformAttribute"></a>

- *Type:* string

---

##### `getNumberListAttribute` <a name="getNumberListAttribute" id="@cdktn/provider-awscc.amplifygen3Environment.Amplifygen3EnvironmentBackendDatabaseLogConfigOutputReference.getNumberListAttribute"></a>

```typescript
public getNumberListAttribute(terraformAttribute: string): number[]
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-awscc.amplifygen3Environment.Amplifygen3EnvironmentBackendDatabaseLogConfigOutputReference.getNumberListAttribute.parameter.terraformAttribute"></a>

- *Type:* string

---

##### `getNumberMapAttribute` <a name="getNumberMapAttribute" id="@cdktn/provider-awscc.amplifygen3Environment.Amplifygen3EnvironmentBackendDatabaseLogConfigOutputReference.getNumberMapAttribute"></a>

```typescript
public getNumberMapAttribute(terraformAttribute: string): {[ key: string ]: number}
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-awscc.amplifygen3Environment.Amplifygen3EnvironmentBackendDatabaseLogConfigOutputReference.getNumberMapAttribute.parameter.terraformAttribute"></a>

- *Type:* string

---

##### `getStringAttribute` <a name="getStringAttribute" id="@cdktn/provider-awscc.amplifygen3Environment.Amplifygen3EnvironmentBackendDatabaseLogConfigOutputReference.getStringAttribute"></a>

```typescript
public getStringAttribute(terraformAttribute: string): string
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-awscc.amplifygen3Environment.Amplifygen3EnvironmentBackendDatabaseLogConfigOutputReference.getStringAttribute.parameter.terraformAttribute"></a>

- *Type:* string

---

##### `getStringMapAttribute` <a name="getStringMapAttribute" id="@cdktn/provider-awscc.amplifygen3Environment.Amplifygen3EnvironmentBackendDatabaseLogConfigOutputReference.getStringMapAttribute"></a>

```typescript
public getStringMapAttribute(terraformAttribute: string): {[ key: string ]: string}
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-awscc.amplifygen3Environment.Amplifygen3EnvironmentBackendDatabaseLogConfigOutputReference.getStringMapAttribute.parameter.terraformAttribute"></a>

- *Type:* string

---

##### `interpolationForAttribute` <a name="interpolationForAttribute" id="@cdktn/provider-awscc.amplifygen3Environment.Amplifygen3EnvironmentBackendDatabaseLogConfigOutputReference.interpolationForAttribute"></a>

```typescript
public interpolationForAttribute(property: string): IResolvable
```

###### `property`<sup>Required</sup> <a name="property" id="@cdktn/provider-awscc.amplifygen3Environment.Amplifygen3EnvironmentBackendDatabaseLogConfigOutputReference.interpolationForAttribute.parameter.property"></a>

- *Type:* string

---

##### `resolve` <a name="resolve" id="@cdktn/provider-awscc.amplifygen3Environment.Amplifygen3EnvironmentBackendDatabaseLogConfigOutputReference.resolve"></a>

```typescript
public resolve(_context: IResolveContext): any
```

Produce the Token's value at resolution time.

###### `_context`<sup>Required</sup> <a name="_context" id="@cdktn/provider-awscc.amplifygen3Environment.Amplifygen3EnvironmentBackendDatabaseLogConfigOutputReference.resolve.parameter._context"></a>

- *Type:* cdktn.IResolveContext

---

##### `toString` <a name="toString" id="@cdktn/provider-awscc.amplifygen3Environment.Amplifygen3EnvironmentBackendDatabaseLogConfigOutputReference.toString"></a>

```typescript
public toString(): string
```

Return a string representation of this resolvable object.

Returns a reversible string representation.

##### `putCloudwatchLogsConfig` <a name="putCloudwatchLogsConfig" id="@cdktn/provider-awscc.amplifygen3Environment.Amplifygen3EnvironmentBackendDatabaseLogConfigOutputReference.putCloudwatchLogsConfig"></a>

```typescript
public putCloudwatchLogsConfig(value: Amplifygen3EnvironmentBackendDatabaseLogConfigCloudwatchLogsConfig): void
```

###### `value`<sup>Required</sup> <a name="value" id="@cdktn/provider-awscc.amplifygen3Environment.Amplifygen3EnvironmentBackendDatabaseLogConfigOutputReference.putCloudwatchLogsConfig.parameter.value"></a>

- *Type:* <a href="#@cdktn/provider-awscc.amplifygen3Environment.Amplifygen3EnvironmentBackendDatabaseLogConfigCloudwatchLogsConfig">Amplifygen3EnvironmentBackendDatabaseLogConfigCloudwatchLogsConfig</a>

---

##### `putS3Config` <a name="putS3Config" id="@cdktn/provider-awscc.amplifygen3Environment.Amplifygen3EnvironmentBackendDatabaseLogConfigOutputReference.putS3Config"></a>

```typescript
public putS3Config(value: Amplifygen3EnvironmentBackendDatabaseLogConfigS3Config): void
```

###### `value`<sup>Required</sup> <a name="value" id="@cdktn/provider-awscc.amplifygen3Environment.Amplifygen3EnvironmentBackendDatabaseLogConfigOutputReference.putS3Config.parameter.value"></a>

- *Type:* <a href="#@cdktn/provider-awscc.amplifygen3Environment.Amplifygen3EnvironmentBackendDatabaseLogConfigS3Config">Amplifygen3EnvironmentBackendDatabaseLogConfigS3Config</a>

---

##### `resetCloudwatchLogsConfig` <a name="resetCloudwatchLogsConfig" id="@cdktn/provider-awscc.amplifygen3Environment.Amplifygen3EnvironmentBackendDatabaseLogConfigOutputReference.resetCloudwatchLogsConfig"></a>

```typescript
public resetCloudwatchLogsConfig(): void
```

##### `resetS3Config` <a name="resetS3Config" id="@cdktn/provider-awscc.amplifygen3Environment.Amplifygen3EnvironmentBackendDatabaseLogConfigOutputReference.resetS3Config"></a>

```typescript
public resetS3Config(): void
```


#### Properties <a name="Properties" id="Properties"></a>

| **Name** | **Type** | **Description** |
| --- | --- | --- |
| <code><a href="#@cdktn/provider-awscc.amplifygen3Environment.Amplifygen3EnvironmentBackendDatabaseLogConfigOutputReference.property.creationStack">creationStack</a></code> | <code>string[]</code> | The creation stack of this resolvable which will be appended to errors thrown during resolution. |
| <code><a href="#@cdktn/provider-awscc.amplifygen3Environment.Amplifygen3EnvironmentBackendDatabaseLogConfigOutputReference.property.fqn">fqn</a></code> | <code>string</code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.amplifygen3Environment.Amplifygen3EnvironmentBackendDatabaseLogConfigOutputReference.property.cloudwatchLogsConfig">cloudwatchLogsConfig</a></code> | <code><a href="#@cdktn/provider-awscc.amplifygen3Environment.Amplifygen3EnvironmentBackendDatabaseLogConfigCloudwatchLogsConfigOutputReference">Amplifygen3EnvironmentBackendDatabaseLogConfigCloudwatchLogsConfigOutputReference</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.amplifygen3Environment.Amplifygen3EnvironmentBackendDatabaseLogConfigOutputReference.property.s3Config">s3Config</a></code> | <code><a href="#@cdktn/provider-awscc.amplifygen3Environment.Amplifygen3EnvironmentBackendDatabaseLogConfigS3ConfigOutputReference">Amplifygen3EnvironmentBackendDatabaseLogConfigS3ConfigOutputReference</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.amplifygen3Environment.Amplifygen3EnvironmentBackendDatabaseLogConfigOutputReference.property.cloudwatchLogsConfigInput">cloudwatchLogsConfigInput</a></code> | <code>cdktn.IResolvable \| <a href="#@cdktn/provider-awscc.amplifygen3Environment.Amplifygen3EnvironmentBackendDatabaseLogConfigCloudwatchLogsConfig">Amplifygen3EnvironmentBackendDatabaseLogConfigCloudwatchLogsConfig</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.amplifygen3Environment.Amplifygen3EnvironmentBackendDatabaseLogConfigOutputReference.property.s3ConfigInput">s3ConfigInput</a></code> | <code>cdktn.IResolvable \| <a href="#@cdktn/provider-awscc.amplifygen3Environment.Amplifygen3EnvironmentBackendDatabaseLogConfigS3Config">Amplifygen3EnvironmentBackendDatabaseLogConfigS3Config</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.amplifygen3Environment.Amplifygen3EnvironmentBackendDatabaseLogConfigOutputReference.property.internalValue">internalValue</a></code> | <code>cdktn.IResolvable \| <a href="#@cdktn/provider-awscc.amplifygen3Environment.Amplifygen3EnvironmentBackendDatabaseLogConfig">Amplifygen3EnvironmentBackendDatabaseLogConfig</a></code> | *No description.* |

---

##### `creationStack`<sup>Required</sup> <a name="creationStack" id="@cdktn/provider-awscc.amplifygen3Environment.Amplifygen3EnvironmentBackendDatabaseLogConfigOutputReference.property.creationStack"></a>

```typescript
public readonly creationStack: string[];
```

- *Type:* string[]

The creation stack of this resolvable which will be appended to errors thrown during resolution.

If this returns an empty array the stack will not be attached.

---

##### `fqn`<sup>Required</sup> <a name="fqn" id="@cdktn/provider-awscc.amplifygen3Environment.Amplifygen3EnvironmentBackendDatabaseLogConfigOutputReference.property.fqn"></a>

```typescript
public readonly fqn: string;
```

- *Type:* string

---

##### `cloudwatchLogsConfig`<sup>Required</sup> <a name="cloudwatchLogsConfig" id="@cdktn/provider-awscc.amplifygen3Environment.Amplifygen3EnvironmentBackendDatabaseLogConfigOutputReference.property.cloudwatchLogsConfig"></a>

```typescript
public readonly cloudwatchLogsConfig: Amplifygen3EnvironmentBackendDatabaseLogConfigCloudwatchLogsConfigOutputReference;
```

- *Type:* <a href="#@cdktn/provider-awscc.amplifygen3Environment.Amplifygen3EnvironmentBackendDatabaseLogConfigCloudwatchLogsConfigOutputReference">Amplifygen3EnvironmentBackendDatabaseLogConfigCloudwatchLogsConfigOutputReference</a>

---

##### `s3Config`<sup>Required</sup> <a name="s3Config" id="@cdktn/provider-awscc.amplifygen3Environment.Amplifygen3EnvironmentBackendDatabaseLogConfigOutputReference.property.s3Config"></a>

```typescript
public readonly s3Config: Amplifygen3EnvironmentBackendDatabaseLogConfigS3ConfigOutputReference;
```

- *Type:* <a href="#@cdktn/provider-awscc.amplifygen3Environment.Amplifygen3EnvironmentBackendDatabaseLogConfigS3ConfigOutputReference">Amplifygen3EnvironmentBackendDatabaseLogConfigS3ConfigOutputReference</a>

---

##### `cloudwatchLogsConfigInput`<sup>Optional</sup> <a name="cloudwatchLogsConfigInput" id="@cdktn/provider-awscc.amplifygen3Environment.Amplifygen3EnvironmentBackendDatabaseLogConfigOutputReference.property.cloudwatchLogsConfigInput"></a>

```typescript
public readonly cloudwatchLogsConfigInput: IResolvable | Amplifygen3EnvironmentBackendDatabaseLogConfigCloudwatchLogsConfig;
```

- *Type:* cdktn.IResolvable | <a href="#@cdktn/provider-awscc.amplifygen3Environment.Amplifygen3EnvironmentBackendDatabaseLogConfigCloudwatchLogsConfig">Amplifygen3EnvironmentBackendDatabaseLogConfigCloudwatchLogsConfig</a>

---

##### `s3ConfigInput`<sup>Optional</sup> <a name="s3ConfigInput" id="@cdktn/provider-awscc.amplifygen3Environment.Amplifygen3EnvironmentBackendDatabaseLogConfigOutputReference.property.s3ConfigInput"></a>

```typescript
public readonly s3ConfigInput: IResolvable | Amplifygen3EnvironmentBackendDatabaseLogConfigS3Config;
```

- *Type:* cdktn.IResolvable | <a href="#@cdktn/provider-awscc.amplifygen3Environment.Amplifygen3EnvironmentBackendDatabaseLogConfigS3Config">Amplifygen3EnvironmentBackendDatabaseLogConfigS3Config</a>

---

##### `internalValue`<sup>Optional</sup> <a name="internalValue" id="@cdktn/provider-awscc.amplifygen3Environment.Amplifygen3EnvironmentBackendDatabaseLogConfigOutputReference.property.internalValue"></a>

```typescript
public readonly internalValue: IResolvable | Amplifygen3EnvironmentBackendDatabaseLogConfig;
```

- *Type:* cdktn.IResolvable | <a href="#@cdktn/provider-awscc.amplifygen3Environment.Amplifygen3EnvironmentBackendDatabaseLogConfig">Amplifygen3EnvironmentBackendDatabaseLogConfig</a>

---


### Amplifygen3EnvironmentBackendDatabaseLogConfigS3ConfigOutputReference <a name="Amplifygen3EnvironmentBackendDatabaseLogConfigS3ConfigOutputReference" id="@cdktn/provider-awscc.amplifygen3Environment.Amplifygen3EnvironmentBackendDatabaseLogConfigS3ConfigOutputReference"></a>

#### Initializers <a name="Initializers" id="@cdktn/provider-awscc.amplifygen3Environment.Amplifygen3EnvironmentBackendDatabaseLogConfigS3ConfigOutputReference.Initializer"></a>

```typescript
import { amplifygen3Environment } from '@cdktn/provider-awscc'

new amplifygen3Environment.Amplifygen3EnvironmentBackendDatabaseLogConfigS3ConfigOutputReference(terraformResource: IInterpolatingParent, terraformAttribute: string)
```

| **Name** | **Type** | **Description** |
| --- | --- | --- |
| <code><a href="#@cdktn/provider-awscc.amplifygen3Environment.Amplifygen3EnvironmentBackendDatabaseLogConfigS3ConfigOutputReference.Initializer.parameter.terraformResource">terraformResource</a></code> | <code>cdktn.IInterpolatingParent</code> | The parent resource. |
| <code><a href="#@cdktn/provider-awscc.amplifygen3Environment.Amplifygen3EnvironmentBackendDatabaseLogConfigS3ConfigOutputReference.Initializer.parameter.terraformAttribute">terraformAttribute</a></code> | <code>string</code> | The attribute on the parent resource this class is referencing. |

---

##### `terraformResource`<sup>Required</sup> <a name="terraformResource" id="@cdktn/provider-awscc.amplifygen3Environment.Amplifygen3EnvironmentBackendDatabaseLogConfigS3ConfigOutputReference.Initializer.parameter.terraformResource"></a>

- *Type:* cdktn.IInterpolatingParent

The parent resource.

---

##### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-awscc.amplifygen3Environment.Amplifygen3EnvironmentBackendDatabaseLogConfigS3ConfigOutputReference.Initializer.parameter.terraformAttribute"></a>

- *Type:* string

The attribute on the parent resource this class is referencing.

---

#### Methods <a name="Methods" id="Methods"></a>

| **Name** | **Description** |
| --- | --- |
| <code><a href="#@cdktn/provider-awscc.amplifygen3Environment.Amplifygen3EnvironmentBackendDatabaseLogConfigS3ConfigOutputReference.computeFqn">computeFqn</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.amplifygen3Environment.Amplifygen3EnvironmentBackendDatabaseLogConfigS3ConfigOutputReference.getAnyMapAttribute">getAnyMapAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.amplifygen3Environment.Amplifygen3EnvironmentBackendDatabaseLogConfigS3ConfigOutputReference.getBooleanAttribute">getBooleanAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.amplifygen3Environment.Amplifygen3EnvironmentBackendDatabaseLogConfigS3ConfigOutputReference.getBooleanMapAttribute">getBooleanMapAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.amplifygen3Environment.Amplifygen3EnvironmentBackendDatabaseLogConfigS3ConfigOutputReference.getListAttribute">getListAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.amplifygen3Environment.Amplifygen3EnvironmentBackendDatabaseLogConfigS3ConfigOutputReference.getNumberAttribute">getNumberAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.amplifygen3Environment.Amplifygen3EnvironmentBackendDatabaseLogConfigS3ConfigOutputReference.getNumberListAttribute">getNumberListAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.amplifygen3Environment.Amplifygen3EnvironmentBackendDatabaseLogConfigS3ConfigOutputReference.getNumberMapAttribute">getNumberMapAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.amplifygen3Environment.Amplifygen3EnvironmentBackendDatabaseLogConfigS3ConfigOutputReference.getStringAttribute">getStringAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.amplifygen3Environment.Amplifygen3EnvironmentBackendDatabaseLogConfigS3ConfigOutputReference.getStringMapAttribute">getStringMapAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.amplifygen3Environment.Amplifygen3EnvironmentBackendDatabaseLogConfigS3ConfigOutputReference.interpolationForAttribute">interpolationForAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.amplifygen3Environment.Amplifygen3EnvironmentBackendDatabaseLogConfigS3ConfigOutputReference.resolve">resolve</a></code> | Produce the Token's value at resolution time. |
| <code><a href="#@cdktn/provider-awscc.amplifygen3Environment.Amplifygen3EnvironmentBackendDatabaseLogConfigS3ConfigOutputReference.toString">toString</a></code> | Return a string representation of this resolvable object. |
| <code><a href="#@cdktn/provider-awscc.amplifygen3Environment.Amplifygen3EnvironmentBackendDatabaseLogConfigS3ConfigOutputReference.resetBucketArn">resetBucketArn</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.amplifygen3Environment.Amplifygen3EnvironmentBackendDatabaseLogConfigS3ConfigOutputReference.resetSamplingRate">resetSamplingRate</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.amplifygen3Environment.Amplifygen3EnvironmentBackendDatabaseLogConfigS3ConfigOutputReference.resetStatus">resetStatus</a></code> | *No description.* |

---

##### `computeFqn` <a name="computeFqn" id="@cdktn/provider-awscc.amplifygen3Environment.Amplifygen3EnvironmentBackendDatabaseLogConfigS3ConfigOutputReference.computeFqn"></a>

```typescript
public computeFqn(): string
```

##### `getAnyMapAttribute` <a name="getAnyMapAttribute" id="@cdktn/provider-awscc.amplifygen3Environment.Amplifygen3EnvironmentBackendDatabaseLogConfigS3ConfigOutputReference.getAnyMapAttribute"></a>

```typescript
public getAnyMapAttribute(terraformAttribute: string): {[ key: string ]: any}
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-awscc.amplifygen3Environment.Amplifygen3EnvironmentBackendDatabaseLogConfigS3ConfigOutputReference.getAnyMapAttribute.parameter.terraformAttribute"></a>

- *Type:* string

---

##### `getBooleanAttribute` <a name="getBooleanAttribute" id="@cdktn/provider-awscc.amplifygen3Environment.Amplifygen3EnvironmentBackendDatabaseLogConfigS3ConfigOutputReference.getBooleanAttribute"></a>

```typescript
public getBooleanAttribute(terraformAttribute: string): IResolvable
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-awscc.amplifygen3Environment.Amplifygen3EnvironmentBackendDatabaseLogConfigS3ConfigOutputReference.getBooleanAttribute.parameter.terraformAttribute"></a>

- *Type:* string

---

##### `getBooleanMapAttribute` <a name="getBooleanMapAttribute" id="@cdktn/provider-awscc.amplifygen3Environment.Amplifygen3EnvironmentBackendDatabaseLogConfigS3ConfigOutputReference.getBooleanMapAttribute"></a>

```typescript
public getBooleanMapAttribute(terraformAttribute: string): {[ key: string ]: boolean}
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-awscc.amplifygen3Environment.Amplifygen3EnvironmentBackendDatabaseLogConfigS3ConfigOutputReference.getBooleanMapAttribute.parameter.terraformAttribute"></a>

- *Type:* string

---

##### `getListAttribute` <a name="getListAttribute" id="@cdktn/provider-awscc.amplifygen3Environment.Amplifygen3EnvironmentBackendDatabaseLogConfigS3ConfigOutputReference.getListAttribute"></a>

```typescript
public getListAttribute(terraformAttribute: string): string[]
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-awscc.amplifygen3Environment.Amplifygen3EnvironmentBackendDatabaseLogConfigS3ConfigOutputReference.getListAttribute.parameter.terraformAttribute"></a>

- *Type:* string

---

##### `getNumberAttribute` <a name="getNumberAttribute" id="@cdktn/provider-awscc.amplifygen3Environment.Amplifygen3EnvironmentBackendDatabaseLogConfigS3ConfigOutputReference.getNumberAttribute"></a>

```typescript
public getNumberAttribute(terraformAttribute: string): number
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-awscc.amplifygen3Environment.Amplifygen3EnvironmentBackendDatabaseLogConfigS3ConfigOutputReference.getNumberAttribute.parameter.terraformAttribute"></a>

- *Type:* string

---

##### `getNumberListAttribute` <a name="getNumberListAttribute" id="@cdktn/provider-awscc.amplifygen3Environment.Amplifygen3EnvironmentBackendDatabaseLogConfigS3ConfigOutputReference.getNumberListAttribute"></a>

```typescript
public getNumberListAttribute(terraformAttribute: string): number[]
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-awscc.amplifygen3Environment.Amplifygen3EnvironmentBackendDatabaseLogConfigS3ConfigOutputReference.getNumberListAttribute.parameter.terraformAttribute"></a>

- *Type:* string

---

##### `getNumberMapAttribute` <a name="getNumberMapAttribute" id="@cdktn/provider-awscc.amplifygen3Environment.Amplifygen3EnvironmentBackendDatabaseLogConfigS3ConfigOutputReference.getNumberMapAttribute"></a>

```typescript
public getNumberMapAttribute(terraformAttribute: string): {[ key: string ]: number}
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-awscc.amplifygen3Environment.Amplifygen3EnvironmentBackendDatabaseLogConfigS3ConfigOutputReference.getNumberMapAttribute.parameter.terraformAttribute"></a>

- *Type:* string

---

##### `getStringAttribute` <a name="getStringAttribute" id="@cdktn/provider-awscc.amplifygen3Environment.Amplifygen3EnvironmentBackendDatabaseLogConfigS3ConfigOutputReference.getStringAttribute"></a>

```typescript
public getStringAttribute(terraformAttribute: string): string
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-awscc.amplifygen3Environment.Amplifygen3EnvironmentBackendDatabaseLogConfigS3ConfigOutputReference.getStringAttribute.parameter.terraformAttribute"></a>

- *Type:* string

---

##### `getStringMapAttribute` <a name="getStringMapAttribute" id="@cdktn/provider-awscc.amplifygen3Environment.Amplifygen3EnvironmentBackendDatabaseLogConfigS3ConfigOutputReference.getStringMapAttribute"></a>

```typescript
public getStringMapAttribute(terraformAttribute: string): {[ key: string ]: string}
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-awscc.amplifygen3Environment.Amplifygen3EnvironmentBackendDatabaseLogConfigS3ConfigOutputReference.getStringMapAttribute.parameter.terraformAttribute"></a>

- *Type:* string

---

##### `interpolationForAttribute` <a name="interpolationForAttribute" id="@cdktn/provider-awscc.amplifygen3Environment.Amplifygen3EnvironmentBackendDatabaseLogConfigS3ConfigOutputReference.interpolationForAttribute"></a>

```typescript
public interpolationForAttribute(property: string): IResolvable
```

###### `property`<sup>Required</sup> <a name="property" id="@cdktn/provider-awscc.amplifygen3Environment.Amplifygen3EnvironmentBackendDatabaseLogConfigS3ConfigOutputReference.interpolationForAttribute.parameter.property"></a>

- *Type:* string

---

##### `resolve` <a name="resolve" id="@cdktn/provider-awscc.amplifygen3Environment.Amplifygen3EnvironmentBackendDatabaseLogConfigS3ConfigOutputReference.resolve"></a>

```typescript
public resolve(_context: IResolveContext): any
```

Produce the Token's value at resolution time.

###### `_context`<sup>Required</sup> <a name="_context" id="@cdktn/provider-awscc.amplifygen3Environment.Amplifygen3EnvironmentBackendDatabaseLogConfigS3ConfigOutputReference.resolve.parameter._context"></a>

- *Type:* cdktn.IResolveContext

---

##### `toString` <a name="toString" id="@cdktn/provider-awscc.amplifygen3Environment.Amplifygen3EnvironmentBackendDatabaseLogConfigS3ConfigOutputReference.toString"></a>

```typescript
public toString(): string
```

Return a string representation of this resolvable object.

Returns a reversible string representation.

##### `resetBucketArn` <a name="resetBucketArn" id="@cdktn/provider-awscc.amplifygen3Environment.Amplifygen3EnvironmentBackendDatabaseLogConfigS3ConfigOutputReference.resetBucketArn"></a>

```typescript
public resetBucketArn(): void
```

##### `resetSamplingRate` <a name="resetSamplingRate" id="@cdktn/provider-awscc.amplifygen3Environment.Amplifygen3EnvironmentBackendDatabaseLogConfigS3ConfigOutputReference.resetSamplingRate"></a>

```typescript
public resetSamplingRate(): void
```

##### `resetStatus` <a name="resetStatus" id="@cdktn/provider-awscc.amplifygen3Environment.Amplifygen3EnvironmentBackendDatabaseLogConfigS3ConfigOutputReference.resetStatus"></a>

```typescript
public resetStatus(): void
```


#### Properties <a name="Properties" id="Properties"></a>

| **Name** | **Type** | **Description** |
| --- | --- | --- |
| <code><a href="#@cdktn/provider-awscc.amplifygen3Environment.Amplifygen3EnvironmentBackendDatabaseLogConfigS3ConfigOutputReference.property.creationStack">creationStack</a></code> | <code>string[]</code> | The creation stack of this resolvable which will be appended to errors thrown during resolution. |
| <code><a href="#@cdktn/provider-awscc.amplifygen3Environment.Amplifygen3EnvironmentBackendDatabaseLogConfigS3ConfigOutputReference.property.fqn">fqn</a></code> | <code>string</code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.amplifygen3Environment.Amplifygen3EnvironmentBackendDatabaseLogConfigS3ConfigOutputReference.property.bucketArnInput">bucketArnInput</a></code> | <code>string</code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.amplifygen3Environment.Amplifygen3EnvironmentBackendDatabaseLogConfigS3ConfigOutputReference.property.samplingRateInput">samplingRateInput</a></code> | <code>number</code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.amplifygen3Environment.Amplifygen3EnvironmentBackendDatabaseLogConfigS3ConfigOutputReference.property.statusInput">statusInput</a></code> | <code>string</code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.amplifygen3Environment.Amplifygen3EnvironmentBackendDatabaseLogConfigS3ConfigOutputReference.property.bucketArn">bucketArn</a></code> | <code>string</code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.amplifygen3Environment.Amplifygen3EnvironmentBackendDatabaseLogConfigS3ConfigOutputReference.property.samplingRate">samplingRate</a></code> | <code>number</code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.amplifygen3Environment.Amplifygen3EnvironmentBackendDatabaseLogConfigS3ConfigOutputReference.property.status">status</a></code> | <code>string</code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.amplifygen3Environment.Amplifygen3EnvironmentBackendDatabaseLogConfigS3ConfigOutputReference.property.internalValue">internalValue</a></code> | <code>cdktn.IResolvable \| <a href="#@cdktn/provider-awscc.amplifygen3Environment.Amplifygen3EnvironmentBackendDatabaseLogConfigS3Config">Amplifygen3EnvironmentBackendDatabaseLogConfigS3Config</a></code> | *No description.* |

---

##### `creationStack`<sup>Required</sup> <a name="creationStack" id="@cdktn/provider-awscc.amplifygen3Environment.Amplifygen3EnvironmentBackendDatabaseLogConfigS3ConfigOutputReference.property.creationStack"></a>

```typescript
public readonly creationStack: string[];
```

- *Type:* string[]

The creation stack of this resolvable which will be appended to errors thrown during resolution.

If this returns an empty array the stack will not be attached.

---

##### `fqn`<sup>Required</sup> <a name="fqn" id="@cdktn/provider-awscc.amplifygen3Environment.Amplifygen3EnvironmentBackendDatabaseLogConfigS3ConfigOutputReference.property.fqn"></a>

```typescript
public readonly fqn: string;
```

- *Type:* string

---

##### `bucketArnInput`<sup>Optional</sup> <a name="bucketArnInput" id="@cdktn/provider-awscc.amplifygen3Environment.Amplifygen3EnvironmentBackendDatabaseLogConfigS3ConfigOutputReference.property.bucketArnInput"></a>

```typescript
public readonly bucketArnInput: string;
```

- *Type:* string

---

##### `samplingRateInput`<sup>Optional</sup> <a name="samplingRateInput" id="@cdktn/provider-awscc.amplifygen3Environment.Amplifygen3EnvironmentBackendDatabaseLogConfigS3ConfigOutputReference.property.samplingRateInput"></a>

```typescript
public readonly samplingRateInput: number;
```

- *Type:* number

---

##### `statusInput`<sup>Optional</sup> <a name="statusInput" id="@cdktn/provider-awscc.amplifygen3Environment.Amplifygen3EnvironmentBackendDatabaseLogConfigS3ConfigOutputReference.property.statusInput"></a>

```typescript
public readonly statusInput: string;
```

- *Type:* string

---

##### `bucketArn`<sup>Required</sup> <a name="bucketArn" id="@cdktn/provider-awscc.amplifygen3Environment.Amplifygen3EnvironmentBackendDatabaseLogConfigS3ConfigOutputReference.property.bucketArn"></a>

```typescript
public readonly bucketArn: string;
```

- *Type:* string

---

##### `samplingRate`<sup>Required</sup> <a name="samplingRate" id="@cdktn/provider-awscc.amplifygen3Environment.Amplifygen3EnvironmentBackendDatabaseLogConfigS3ConfigOutputReference.property.samplingRate"></a>

```typescript
public readonly samplingRate: number;
```

- *Type:* number

---

##### `status`<sup>Required</sup> <a name="status" id="@cdktn/provider-awscc.amplifygen3Environment.Amplifygen3EnvironmentBackendDatabaseLogConfigS3ConfigOutputReference.property.status"></a>

```typescript
public readonly status: string;
```

- *Type:* string

---

##### `internalValue`<sup>Optional</sup> <a name="internalValue" id="@cdktn/provider-awscc.amplifygen3Environment.Amplifygen3EnvironmentBackendDatabaseLogConfigS3ConfigOutputReference.property.internalValue"></a>

```typescript
public readonly internalValue: IResolvable | Amplifygen3EnvironmentBackendDatabaseLogConfigS3Config;
```

- *Type:* cdktn.IResolvable | <a href="#@cdktn/provider-awscc.amplifygen3Environment.Amplifygen3EnvironmentBackendDatabaseLogConfigS3Config">Amplifygen3EnvironmentBackendDatabaseLogConfigS3Config</a>

---


### Amplifygen3EnvironmentBackendDatabaseOutputReference <a name="Amplifygen3EnvironmentBackendDatabaseOutputReference" id="@cdktn/provider-awscc.amplifygen3Environment.Amplifygen3EnvironmentBackendDatabaseOutputReference"></a>

#### Initializers <a name="Initializers" id="@cdktn/provider-awscc.amplifygen3Environment.Amplifygen3EnvironmentBackendDatabaseOutputReference.Initializer"></a>

```typescript
import { amplifygen3Environment } from '@cdktn/provider-awscc'

new amplifygen3Environment.Amplifygen3EnvironmentBackendDatabaseOutputReference(terraformResource: IInterpolatingParent, terraformAttribute: string)
```

| **Name** | **Type** | **Description** |
| --- | --- | --- |
| <code><a href="#@cdktn/provider-awscc.amplifygen3Environment.Amplifygen3EnvironmentBackendDatabaseOutputReference.Initializer.parameter.terraformResource">terraformResource</a></code> | <code>cdktn.IInterpolatingParent</code> | The parent resource. |
| <code><a href="#@cdktn/provider-awscc.amplifygen3Environment.Amplifygen3EnvironmentBackendDatabaseOutputReference.Initializer.parameter.terraformAttribute">terraformAttribute</a></code> | <code>string</code> | The attribute on the parent resource this class is referencing. |

---

##### `terraformResource`<sup>Required</sup> <a name="terraformResource" id="@cdktn/provider-awscc.amplifygen3Environment.Amplifygen3EnvironmentBackendDatabaseOutputReference.Initializer.parameter.terraformResource"></a>

- *Type:* cdktn.IInterpolatingParent

The parent resource.

---

##### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-awscc.amplifygen3Environment.Amplifygen3EnvironmentBackendDatabaseOutputReference.Initializer.parameter.terraformAttribute"></a>

- *Type:* string

The attribute on the parent resource this class is referencing.

---

#### Methods <a name="Methods" id="Methods"></a>

| **Name** | **Description** |
| --- | --- |
| <code><a href="#@cdktn/provider-awscc.amplifygen3Environment.Amplifygen3EnvironmentBackendDatabaseOutputReference.computeFqn">computeFqn</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.amplifygen3Environment.Amplifygen3EnvironmentBackendDatabaseOutputReference.getAnyMapAttribute">getAnyMapAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.amplifygen3Environment.Amplifygen3EnvironmentBackendDatabaseOutputReference.getBooleanAttribute">getBooleanAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.amplifygen3Environment.Amplifygen3EnvironmentBackendDatabaseOutputReference.getBooleanMapAttribute">getBooleanMapAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.amplifygen3Environment.Amplifygen3EnvironmentBackendDatabaseOutputReference.getListAttribute">getListAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.amplifygen3Environment.Amplifygen3EnvironmentBackendDatabaseOutputReference.getNumberAttribute">getNumberAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.amplifygen3Environment.Amplifygen3EnvironmentBackendDatabaseOutputReference.getNumberListAttribute">getNumberListAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.amplifygen3Environment.Amplifygen3EnvironmentBackendDatabaseOutputReference.getNumberMapAttribute">getNumberMapAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.amplifygen3Environment.Amplifygen3EnvironmentBackendDatabaseOutputReference.getStringAttribute">getStringAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.amplifygen3Environment.Amplifygen3EnvironmentBackendDatabaseOutputReference.getStringMapAttribute">getStringMapAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.amplifygen3Environment.Amplifygen3EnvironmentBackendDatabaseOutputReference.interpolationForAttribute">interpolationForAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.amplifygen3Environment.Amplifygen3EnvironmentBackendDatabaseOutputReference.resolve">resolve</a></code> | Produce the Token's value at resolution time. |
| <code><a href="#@cdktn/provider-awscc.amplifygen3Environment.Amplifygen3EnvironmentBackendDatabaseOutputReference.toString">toString</a></code> | Return a string representation of this resolvable object. |
| <code><a href="#@cdktn/provider-awscc.amplifygen3Environment.Amplifygen3EnvironmentBackendDatabaseOutputReference.resetBackupRetentionDays">resetBackupRetentionDays</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.amplifygen3Environment.Amplifygen3EnvironmentBackendDatabaseOutputReference.resetMaxBackendCapacityUnits">resetMaxBackendCapacityUnits</a></code> | *No description.* |

---

##### `computeFqn` <a name="computeFqn" id="@cdktn/provider-awscc.amplifygen3Environment.Amplifygen3EnvironmentBackendDatabaseOutputReference.computeFqn"></a>

```typescript
public computeFqn(): string
```

##### `getAnyMapAttribute` <a name="getAnyMapAttribute" id="@cdktn/provider-awscc.amplifygen3Environment.Amplifygen3EnvironmentBackendDatabaseOutputReference.getAnyMapAttribute"></a>

```typescript
public getAnyMapAttribute(terraformAttribute: string): {[ key: string ]: any}
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-awscc.amplifygen3Environment.Amplifygen3EnvironmentBackendDatabaseOutputReference.getAnyMapAttribute.parameter.terraformAttribute"></a>

- *Type:* string

---

##### `getBooleanAttribute` <a name="getBooleanAttribute" id="@cdktn/provider-awscc.amplifygen3Environment.Amplifygen3EnvironmentBackendDatabaseOutputReference.getBooleanAttribute"></a>

```typescript
public getBooleanAttribute(terraformAttribute: string): IResolvable
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-awscc.amplifygen3Environment.Amplifygen3EnvironmentBackendDatabaseOutputReference.getBooleanAttribute.parameter.terraformAttribute"></a>

- *Type:* string

---

##### `getBooleanMapAttribute` <a name="getBooleanMapAttribute" id="@cdktn/provider-awscc.amplifygen3Environment.Amplifygen3EnvironmentBackendDatabaseOutputReference.getBooleanMapAttribute"></a>

```typescript
public getBooleanMapAttribute(terraformAttribute: string): {[ key: string ]: boolean}
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-awscc.amplifygen3Environment.Amplifygen3EnvironmentBackendDatabaseOutputReference.getBooleanMapAttribute.parameter.terraformAttribute"></a>

- *Type:* string

---

##### `getListAttribute` <a name="getListAttribute" id="@cdktn/provider-awscc.amplifygen3Environment.Amplifygen3EnvironmentBackendDatabaseOutputReference.getListAttribute"></a>

```typescript
public getListAttribute(terraformAttribute: string): string[]
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-awscc.amplifygen3Environment.Amplifygen3EnvironmentBackendDatabaseOutputReference.getListAttribute.parameter.terraformAttribute"></a>

- *Type:* string

---

##### `getNumberAttribute` <a name="getNumberAttribute" id="@cdktn/provider-awscc.amplifygen3Environment.Amplifygen3EnvironmentBackendDatabaseOutputReference.getNumberAttribute"></a>

```typescript
public getNumberAttribute(terraformAttribute: string): number
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-awscc.amplifygen3Environment.Amplifygen3EnvironmentBackendDatabaseOutputReference.getNumberAttribute.parameter.terraformAttribute"></a>

- *Type:* string

---

##### `getNumberListAttribute` <a name="getNumberListAttribute" id="@cdktn/provider-awscc.amplifygen3Environment.Amplifygen3EnvironmentBackendDatabaseOutputReference.getNumberListAttribute"></a>

```typescript
public getNumberListAttribute(terraformAttribute: string): number[]
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-awscc.amplifygen3Environment.Amplifygen3EnvironmentBackendDatabaseOutputReference.getNumberListAttribute.parameter.terraformAttribute"></a>

- *Type:* string

---

##### `getNumberMapAttribute` <a name="getNumberMapAttribute" id="@cdktn/provider-awscc.amplifygen3Environment.Amplifygen3EnvironmentBackendDatabaseOutputReference.getNumberMapAttribute"></a>

```typescript
public getNumberMapAttribute(terraformAttribute: string): {[ key: string ]: number}
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-awscc.amplifygen3Environment.Amplifygen3EnvironmentBackendDatabaseOutputReference.getNumberMapAttribute.parameter.terraformAttribute"></a>

- *Type:* string

---

##### `getStringAttribute` <a name="getStringAttribute" id="@cdktn/provider-awscc.amplifygen3Environment.Amplifygen3EnvironmentBackendDatabaseOutputReference.getStringAttribute"></a>

```typescript
public getStringAttribute(terraformAttribute: string): string
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-awscc.amplifygen3Environment.Amplifygen3EnvironmentBackendDatabaseOutputReference.getStringAttribute.parameter.terraformAttribute"></a>

- *Type:* string

---

##### `getStringMapAttribute` <a name="getStringMapAttribute" id="@cdktn/provider-awscc.amplifygen3Environment.Amplifygen3EnvironmentBackendDatabaseOutputReference.getStringMapAttribute"></a>

```typescript
public getStringMapAttribute(terraformAttribute: string): {[ key: string ]: string}
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-awscc.amplifygen3Environment.Amplifygen3EnvironmentBackendDatabaseOutputReference.getStringMapAttribute.parameter.terraformAttribute"></a>

- *Type:* string

---

##### `interpolationForAttribute` <a name="interpolationForAttribute" id="@cdktn/provider-awscc.amplifygen3Environment.Amplifygen3EnvironmentBackendDatabaseOutputReference.interpolationForAttribute"></a>

```typescript
public interpolationForAttribute(property: string): IResolvable
```

###### `property`<sup>Required</sup> <a name="property" id="@cdktn/provider-awscc.amplifygen3Environment.Amplifygen3EnvironmentBackendDatabaseOutputReference.interpolationForAttribute.parameter.property"></a>

- *Type:* string

---

##### `resolve` <a name="resolve" id="@cdktn/provider-awscc.amplifygen3Environment.Amplifygen3EnvironmentBackendDatabaseOutputReference.resolve"></a>

```typescript
public resolve(_context: IResolveContext): any
```

Produce the Token's value at resolution time.

###### `_context`<sup>Required</sup> <a name="_context" id="@cdktn/provider-awscc.amplifygen3Environment.Amplifygen3EnvironmentBackendDatabaseOutputReference.resolve.parameter._context"></a>

- *Type:* cdktn.IResolveContext

---

##### `toString` <a name="toString" id="@cdktn/provider-awscc.amplifygen3Environment.Amplifygen3EnvironmentBackendDatabaseOutputReference.toString"></a>

```typescript
public toString(): string
```

Return a string representation of this resolvable object.

Returns a reversible string representation.

##### `resetBackupRetentionDays` <a name="resetBackupRetentionDays" id="@cdktn/provider-awscc.amplifygen3Environment.Amplifygen3EnvironmentBackendDatabaseOutputReference.resetBackupRetentionDays"></a>

```typescript
public resetBackupRetentionDays(): void
```

##### `resetMaxBackendCapacityUnits` <a name="resetMaxBackendCapacityUnits" id="@cdktn/provider-awscc.amplifygen3Environment.Amplifygen3EnvironmentBackendDatabaseOutputReference.resetMaxBackendCapacityUnits"></a>

```typescript
public resetMaxBackendCapacityUnits(): void
```


#### Properties <a name="Properties" id="Properties"></a>

| **Name** | **Type** | **Description** |
| --- | --- | --- |
| <code><a href="#@cdktn/provider-awscc.amplifygen3Environment.Amplifygen3EnvironmentBackendDatabaseOutputReference.property.creationStack">creationStack</a></code> | <code>string[]</code> | The creation stack of this resolvable which will be appended to errors thrown during resolution. |
| <code><a href="#@cdktn/provider-awscc.amplifygen3Environment.Amplifygen3EnvironmentBackendDatabaseOutputReference.property.fqn">fqn</a></code> | <code>string</code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.amplifygen3Environment.Amplifygen3EnvironmentBackendDatabaseOutputReference.property.backupRetentionDaysInput">backupRetentionDaysInput</a></code> | <code>number</code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.amplifygen3Environment.Amplifygen3EnvironmentBackendDatabaseOutputReference.property.maxBackendCapacityUnitsInput">maxBackendCapacityUnitsInput</a></code> | <code>number</code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.amplifygen3Environment.Amplifygen3EnvironmentBackendDatabaseOutputReference.property.backupRetentionDays">backupRetentionDays</a></code> | <code>number</code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.amplifygen3Environment.Amplifygen3EnvironmentBackendDatabaseOutputReference.property.maxBackendCapacityUnits">maxBackendCapacityUnits</a></code> | <code>number</code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.amplifygen3Environment.Amplifygen3EnvironmentBackendDatabaseOutputReference.property.internalValue">internalValue</a></code> | <code>cdktn.IResolvable \| <a href="#@cdktn/provider-awscc.amplifygen3Environment.Amplifygen3EnvironmentBackendDatabase">Amplifygen3EnvironmentBackendDatabase</a></code> | *No description.* |

---

##### `creationStack`<sup>Required</sup> <a name="creationStack" id="@cdktn/provider-awscc.amplifygen3Environment.Amplifygen3EnvironmentBackendDatabaseOutputReference.property.creationStack"></a>

```typescript
public readonly creationStack: string[];
```

- *Type:* string[]

The creation stack of this resolvable which will be appended to errors thrown during resolution.

If this returns an empty array the stack will not be attached.

---

##### `fqn`<sup>Required</sup> <a name="fqn" id="@cdktn/provider-awscc.amplifygen3Environment.Amplifygen3EnvironmentBackendDatabaseOutputReference.property.fqn"></a>

```typescript
public readonly fqn: string;
```

- *Type:* string

---

##### `backupRetentionDaysInput`<sup>Optional</sup> <a name="backupRetentionDaysInput" id="@cdktn/provider-awscc.amplifygen3Environment.Amplifygen3EnvironmentBackendDatabaseOutputReference.property.backupRetentionDaysInput"></a>

```typescript
public readonly backupRetentionDaysInput: number;
```

- *Type:* number

---

##### `maxBackendCapacityUnitsInput`<sup>Optional</sup> <a name="maxBackendCapacityUnitsInput" id="@cdktn/provider-awscc.amplifygen3Environment.Amplifygen3EnvironmentBackendDatabaseOutputReference.property.maxBackendCapacityUnitsInput"></a>

```typescript
public readonly maxBackendCapacityUnitsInput: number;
```

- *Type:* number

---

##### `backupRetentionDays`<sup>Required</sup> <a name="backupRetentionDays" id="@cdktn/provider-awscc.amplifygen3Environment.Amplifygen3EnvironmentBackendDatabaseOutputReference.property.backupRetentionDays"></a>

```typescript
public readonly backupRetentionDays: number;
```

- *Type:* number

---

##### `maxBackendCapacityUnits`<sup>Required</sup> <a name="maxBackendCapacityUnits" id="@cdktn/provider-awscc.amplifygen3Environment.Amplifygen3EnvironmentBackendDatabaseOutputReference.property.maxBackendCapacityUnits"></a>

```typescript
public readonly maxBackendCapacityUnits: number;
```

- *Type:* number

---

##### `internalValue`<sup>Optional</sup> <a name="internalValue" id="@cdktn/provider-awscc.amplifygen3Environment.Amplifygen3EnvironmentBackendDatabaseOutputReference.property.internalValue"></a>

```typescript
public readonly internalValue: IResolvable | Amplifygen3EnvironmentBackendDatabase;
```

- *Type:* cdktn.IResolvable | <a href="#@cdktn/provider-awscc.amplifygen3Environment.Amplifygen3EnvironmentBackendDatabase">Amplifygen3EnvironmentBackendDatabase</a>

---


### Amplifygen3EnvironmentBackendOutputReference <a name="Amplifygen3EnvironmentBackendOutputReference" id="@cdktn/provider-awscc.amplifygen3Environment.Amplifygen3EnvironmentBackendOutputReference"></a>

#### Initializers <a name="Initializers" id="@cdktn/provider-awscc.amplifygen3Environment.Amplifygen3EnvironmentBackendOutputReference.Initializer"></a>

```typescript
import { amplifygen3Environment } from '@cdktn/provider-awscc'

new amplifygen3Environment.Amplifygen3EnvironmentBackendOutputReference(terraformResource: IInterpolatingParent, terraformAttribute: string)
```

| **Name** | **Type** | **Description** |
| --- | --- | --- |
| <code><a href="#@cdktn/provider-awscc.amplifygen3Environment.Amplifygen3EnvironmentBackendOutputReference.Initializer.parameter.terraformResource">terraformResource</a></code> | <code>cdktn.IInterpolatingParent</code> | The parent resource. |
| <code><a href="#@cdktn/provider-awscc.amplifygen3Environment.Amplifygen3EnvironmentBackendOutputReference.Initializer.parameter.terraformAttribute">terraformAttribute</a></code> | <code>string</code> | The attribute on the parent resource this class is referencing. |

---

##### `terraformResource`<sup>Required</sup> <a name="terraformResource" id="@cdktn/provider-awscc.amplifygen3Environment.Amplifygen3EnvironmentBackendOutputReference.Initializer.parameter.terraformResource"></a>

- *Type:* cdktn.IInterpolatingParent

The parent resource.

---

##### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-awscc.amplifygen3Environment.Amplifygen3EnvironmentBackendOutputReference.Initializer.parameter.terraformAttribute"></a>

- *Type:* string

The attribute on the parent resource this class is referencing.

---

#### Methods <a name="Methods" id="Methods"></a>

| **Name** | **Description** |
| --- | --- |
| <code><a href="#@cdktn/provider-awscc.amplifygen3Environment.Amplifygen3EnvironmentBackendOutputReference.computeFqn">computeFqn</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.amplifygen3Environment.Amplifygen3EnvironmentBackendOutputReference.getAnyMapAttribute">getAnyMapAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.amplifygen3Environment.Amplifygen3EnvironmentBackendOutputReference.getBooleanAttribute">getBooleanAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.amplifygen3Environment.Amplifygen3EnvironmentBackendOutputReference.getBooleanMapAttribute">getBooleanMapAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.amplifygen3Environment.Amplifygen3EnvironmentBackendOutputReference.getListAttribute">getListAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.amplifygen3Environment.Amplifygen3EnvironmentBackendOutputReference.getNumberAttribute">getNumberAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.amplifygen3Environment.Amplifygen3EnvironmentBackendOutputReference.getNumberListAttribute">getNumberListAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.amplifygen3Environment.Amplifygen3EnvironmentBackendOutputReference.getNumberMapAttribute">getNumberMapAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.amplifygen3Environment.Amplifygen3EnvironmentBackendOutputReference.getStringAttribute">getStringAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.amplifygen3Environment.Amplifygen3EnvironmentBackendOutputReference.getStringMapAttribute">getStringMapAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.amplifygen3Environment.Amplifygen3EnvironmentBackendOutputReference.interpolationForAttribute">interpolationForAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.amplifygen3Environment.Amplifygen3EnvironmentBackendOutputReference.resolve">resolve</a></code> | Produce the Token's value at resolution time. |
| <code><a href="#@cdktn/provider-awscc.amplifygen3Environment.Amplifygen3EnvironmentBackendOutputReference.toString">toString</a></code> | Return a string representation of this resolvable object. |
| <code><a href="#@cdktn/provider-awscc.amplifygen3Environment.Amplifygen3EnvironmentBackendOutputReference.putDatabase">putDatabase</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.amplifygen3Environment.Amplifygen3EnvironmentBackendOutputReference.putDatabaseLogConfig">putDatabaseLogConfig</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.amplifygen3Environment.Amplifygen3EnvironmentBackendOutputReference.resetAuth">resetAuth</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.amplifygen3Environment.Amplifygen3EnvironmentBackendOutputReference.resetDatabase">resetDatabase</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.amplifygen3Environment.Amplifygen3EnvironmentBackendOutputReference.resetDatabaseLogConfig">resetDatabaseLogConfig</a></code> | *No description.* |

---

##### `computeFqn` <a name="computeFqn" id="@cdktn/provider-awscc.amplifygen3Environment.Amplifygen3EnvironmentBackendOutputReference.computeFqn"></a>

```typescript
public computeFqn(): string
```

##### `getAnyMapAttribute` <a name="getAnyMapAttribute" id="@cdktn/provider-awscc.amplifygen3Environment.Amplifygen3EnvironmentBackendOutputReference.getAnyMapAttribute"></a>

```typescript
public getAnyMapAttribute(terraformAttribute: string): {[ key: string ]: any}
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-awscc.amplifygen3Environment.Amplifygen3EnvironmentBackendOutputReference.getAnyMapAttribute.parameter.terraformAttribute"></a>

- *Type:* string

---

##### `getBooleanAttribute` <a name="getBooleanAttribute" id="@cdktn/provider-awscc.amplifygen3Environment.Amplifygen3EnvironmentBackendOutputReference.getBooleanAttribute"></a>

```typescript
public getBooleanAttribute(terraformAttribute: string): IResolvable
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-awscc.amplifygen3Environment.Amplifygen3EnvironmentBackendOutputReference.getBooleanAttribute.parameter.terraformAttribute"></a>

- *Type:* string

---

##### `getBooleanMapAttribute` <a name="getBooleanMapAttribute" id="@cdktn/provider-awscc.amplifygen3Environment.Amplifygen3EnvironmentBackendOutputReference.getBooleanMapAttribute"></a>

```typescript
public getBooleanMapAttribute(terraformAttribute: string): {[ key: string ]: boolean}
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-awscc.amplifygen3Environment.Amplifygen3EnvironmentBackendOutputReference.getBooleanMapAttribute.parameter.terraformAttribute"></a>

- *Type:* string

---

##### `getListAttribute` <a name="getListAttribute" id="@cdktn/provider-awscc.amplifygen3Environment.Amplifygen3EnvironmentBackendOutputReference.getListAttribute"></a>

```typescript
public getListAttribute(terraformAttribute: string): string[]
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-awscc.amplifygen3Environment.Amplifygen3EnvironmentBackendOutputReference.getListAttribute.parameter.terraformAttribute"></a>

- *Type:* string

---

##### `getNumberAttribute` <a name="getNumberAttribute" id="@cdktn/provider-awscc.amplifygen3Environment.Amplifygen3EnvironmentBackendOutputReference.getNumberAttribute"></a>

```typescript
public getNumberAttribute(terraformAttribute: string): number
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-awscc.amplifygen3Environment.Amplifygen3EnvironmentBackendOutputReference.getNumberAttribute.parameter.terraformAttribute"></a>

- *Type:* string

---

##### `getNumberListAttribute` <a name="getNumberListAttribute" id="@cdktn/provider-awscc.amplifygen3Environment.Amplifygen3EnvironmentBackendOutputReference.getNumberListAttribute"></a>

```typescript
public getNumberListAttribute(terraformAttribute: string): number[]
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-awscc.amplifygen3Environment.Amplifygen3EnvironmentBackendOutputReference.getNumberListAttribute.parameter.terraformAttribute"></a>

- *Type:* string

---

##### `getNumberMapAttribute` <a name="getNumberMapAttribute" id="@cdktn/provider-awscc.amplifygen3Environment.Amplifygen3EnvironmentBackendOutputReference.getNumberMapAttribute"></a>

```typescript
public getNumberMapAttribute(terraformAttribute: string): {[ key: string ]: number}
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-awscc.amplifygen3Environment.Amplifygen3EnvironmentBackendOutputReference.getNumberMapAttribute.parameter.terraformAttribute"></a>

- *Type:* string

---

##### `getStringAttribute` <a name="getStringAttribute" id="@cdktn/provider-awscc.amplifygen3Environment.Amplifygen3EnvironmentBackendOutputReference.getStringAttribute"></a>

```typescript
public getStringAttribute(terraformAttribute: string): string
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-awscc.amplifygen3Environment.Amplifygen3EnvironmentBackendOutputReference.getStringAttribute.parameter.terraformAttribute"></a>

- *Type:* string

---

##### `getStringMapAttribute` <a name="getStringMapAttribute" id="@cdktn/provider-awscc.amplifygen3Environment.Amplifygen3EnvironmentBackendOutputReference.getStringMapAttribute"></a>

```typescript
public getStringMapAttribute(terraformAttribute: string): {[ key: string ]: string}
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-awscc.amplifygen3Environment.Amplifygen3EnvironmentBackendOutputReference.getStringMapAttribute.parameter.terraformAttribute"></a>

- *Type:* string

---

##### `interpolationForAttribute` <a name="interpolationForAttribute" id="@cdktn/provider-awscc.amplifygen3Environment.Amplifygen3EnvironmentBackendOutputReference.interpolationForAttribute"></a>

```typescript
public interpolationForAttribute(property: string): IResolvable
```

###### `property`<sup>Required</sup> <a name="property" id="@cdktn/provider-awscc.amplifygen3Environment.Amplifygen3EnvironmentBackendOutputReference.interpolationForAttribute.parameter.property"></a>

- *Type:* string

---

##### `resolve` <a name="resolve" id="@cdktn/provider-awscc.amplifygen3Environment.Amplifygen3EnvironmentBackendOutputReference.resolve"></a>

```typescript
public resolve(_context: IResolveContext): any
```

Produce the Token's value at resolution time.

###### `_context`<sup>Required</sup> <a name="_context" id="@cdktn/provider-awscc.amplifygen3Environment.Amplifygen3EnvironmentBackendOutputReference.resolve.parameter._context"></a>

- *Type:* cdktn.IResolveContext

---

##### `toString` <a name="toString" id="@cdktn/provider-awscc.amplifygen3Environment.Amplifygen3EnvironmentBackendOutputReference.toString"></a>

```typescript
public toString(): string
```

Return a string representation of this resolvable object.

Returns a reversible string representation.

##### `putDatabase` <a name="putDatabase" id="@cdktn/provider-awscc.amplifygen3Environment.Amplifygen3EnvironmentBackendOutputReference.putDatabase"></a>

```typescript
public putDatabase(value: Amplifygen3EnvironmentBackendDatabase): void
```

###### `value`<sup>Required</sup> <a name="value" id="@cdktn/provider-awscc.amplifygen3Environment.Amplifygen3EnvironmentBackendOutputReference.putDatabase.parameter.value"></a>

- *Type:* <a href="#@cdktn/provider-awscc.amplifygen3Environment.Amplifygen3EnvironmentBackendDatabase">Amplifygen3EnvironmentBackendDatabase</a>

---

##### `putDatabaseLogConfig` <a name="putDatabaseLogConfig" id="@cdktn/provider-awscc.amplifygen3Environment.Amplifygen3EnvironmentBackendOutputReference.putDatabaseLogConfig"></a>

```typescript
public putDatabaseLogConfig(value: Amplifygen3EnvironmentBackendDatabaseLogConfig): void
```

###### `value`<sup>Required</sup> <a name="value" id="@cdktn/provider-awscc.amplifygen3Environment.Amplifygen3EnvironmentBackendOutputReference.putDatabaseLogConfig.parameter.value"></a>

- *Type:* <a href="#@cdktn/provider-awscc.amplifygen3Environment.Amplifygen3EnvironmentBackendDatabaseLogConfig">Amplifygen3EnvironmentBackendDatabaseLogConfig</a>

---

##### `resetAuth` <a name="resetAuth" id="@cdktn/provider-awscc.amplifygen3Environment.Amplifygen3EnvironmentBackendOutputReference.resetAuth"></a>

```typescript
public resetAuth(): void
```

##### `resetDatabase` <a name="resetDatabase" id="@cdktn/provider-awscc.amplifygen3Environment.Amplifygen3EnvironmentBackendOutputReference.resetDatabase"></a>

```typescript
public resetDatabase(): void
```

##### `resetDatabaseLogConfig` <a name="resetDatabaseLogConfig" id="@cdktn/provider-awscc.amplifygen3Environment.Amplifygen3EnvironmentBackendOutputReference.resetDatabaseLogConfig"></a>

```typescript
public resetDatabaseLogConfig(): void
```


#### Properties <a name="Properties" id="Properties"></a>

| **Name** | **Type** | **Description** |
| --- | --- | --- |
| <code><a href="#@cdktn/provider-awscc.amplifygen3Environment.Amplifygen3EnvironmentBackendOutputReference.property.creationStack">creationStack</a></code> | <code>string[]</code> | The creation stack of this resolvable which will be appended to errors thrown during resolution. |
| <code><a href="#@cdktn/provider-awscc.amplifygen3Environment.Amplifygen3EnvironmentBackendOutputReference.property.fqn">fqn</a></code> | <code>string</code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.amplifygen3Environment.Amplifygen3EnvironmentBackendOutputReference.property.database">database</a></code> | <code><a href="#@cdktn/provider-awscc.amplifygen3Environment.Amplifygen3EnvironmentBackendDatabaseOutputReference">Amplifygen3EnvironmentBackendDatabaseOutputReference</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.amplifygen3Environment.Amplifygen3EnvironmentBackendOutputReference.property.databaseLogConfig">databaseLogConfig</a></code> | <code><a href="#@cdktn/provider-awscc.amplifygen3Environment.Amplifygen3EnvironmentBackendDatabaseLogConfigOutputReference">Amplifygen3EnvironmentBackendDatabaseLogConfigOutputReference</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.amplifygen3Environment.Amplifygen3EnvironmentBackendOutputReference.property.authInput">authInput</a></code> | <code>string</code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.amplifygen3Environment.Amplifygen3EnvironmentBackendOutputReference.property.databaseInput">databaseInput</a></code> | <code>cdktn.IResolvable \| <a href="#@cdktn/provider-awscc.amplifygen3Environment.Amplifygen3EnvironmentBackendDatabase">Amplifygen3EnvironmentBackendDatabase</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.amplifygen3Environment.Amplifygen3EnvironmentBackendOutputReference.property.databaseLogConfigInput">databaseLogConfigInput</a></code> | <code>cdktn.IResolvable \| <a href="#@cdktn/provider-awscc.amplifygen3Environment.Amplifygen3EnvironmentBackendDatabaseLogConfig">Amplifygen3EnvironmentBackendDatabaseLogConfig</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.amplifygen3Environment.Amplifygen3EnvironmentBackendOutputReference.property.auth">auth</a></code> | <code>string</code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.amplifygen3Environment.Amplifygen3EnvironmentBackendOutputReference.property.internalValue">internalValue</a></code> | <code>cdktn.IResolvable \| <a href="#@cdktn/provider-awscc.amplifygen3Environment.Amplifygen3EnvironmentBackend">Amplifygen3EnvironmentBackend</a></code> | *No description.* |

---

##### `creationStack`<sup>Required</sup> <a name="creationStack" id="@cdktn/provider-awscc.amplifygen3Environment.Amplifygen3EnvironmentBackendOutputReference.property.creationStack"></a>

```typescript
public readonly creationStack: string[];
```

- *Type:* string[]

The creation stack of this resolvable which will be appended to errors thrown during resolution.

If this returns an empty array the stack will not be attached.

---

##### `fqn`<sup>Required</sup> <a name="fqn" id="@cdktn/provider-awscc.amplifygen3Environment.Amplifygen3EnvironmentBackendOutputReference.property.fqn"></a>

```typescript
public readonly fqn: string;
```

- *Type:* string

---

##### `database`<sup>Required</sup> <a name="database" id="@cdktn/provider-awscc.amplifygen3Environment.Amplifygen3EnvironmentBackendOutputReference.property.database"></a>

```typescript
public readonly database: Amplifygen3EnvironmentBackendDatabaseOutputReference;
```

- *Type:* <a href="#@cdktn/provider-awscc.amplifygen3Environment.Amplifygen3EnvironmentBackendDatabaseOutputReference">Amplifygen3EnvironmentBackendDatabaseOutputReference</a>

---

##### `databaseLogConfig`<sup>Required</sup> <a name="databaseLogConfig" id="@cdktn/provider-awscc.amplifygen3Environment.Amplifygen3EnvironmentBackendOutputReference.property.databaseLogConfig"></a>

```typescript
public readonly databaseLogConfig: Amplifygen3EnvironmentBackendDatabaseLogConfigOutputReference;
```

- *Type:* <a href="#@cdktn/provider-awscc.amplifygen3Environment.Amplifygen3EnvironmentBackendDatabaseLogConfigOutputReference">Amplifygen3EnvironmentBackendDatabaseLogConfigOutputReference</a>

---

##### `authInput`<sup>Optional</sup> <a name="authInput" id="@cdktn/provider-awscc.amplifygen3Environment.Amplifygen3EnvironmentBackendOutputReference.property.authInput"></a>

```typescript
public readonly authInput: string;
```

- *Type:* string

---

##### `databaseInput`<sup>Optional</sup> <a name="databaseInput" id="@cdktn/provider-awscc.amplifygen3Environment.Amplifygen3EnvironmentBackendOutputReference.property.databaseInput"></a>

```typescript
public readonly databaseInput: IResolvable | Amplifygen3EnvironmentBackendDatabase;
```

- *Type:* cdktn.IResolvable | <a href="#@cdktn/provider-awscc.amplifygen3Environment.Amplifygen3EnvironmentBackendDatabase">Amplifygen3EnvironmentBackendDatabase</a>

---

##### `databaseLogConfigInput`<sup>Optional</sup> <a name="databaseLogConfigInput" id="@cdktn/provider-awscc.amplifygen3Environment.Amplifygen3EnvironmentBackendOutputReference.property.databaseLogConfigInput"></a>

```typescript
public readonly databaseLogConfigInput: IResolvable | Amplifygen3EnvironmentBackendDatabaseLogConfig;
```

- *Type:* cdktn.IResolvable | <a href="#@cdktn/provider-awscc.amplifygen3Environment.Amplifygen3EnvironmentBackendDatabaseLogConfig">Amplifygen3EnvironmentBackendDatabaseLogConfig</a>

---

##### `auth`<sup>Required</sup> <a name="auth" id="@cdktn/provider-awscc.amplifygen3Environment.Amplifygen3EnvironmentBackendOutputReference.property.auth"></a>

```typescript
public readonly auth: string;
```

- *Type:* string

---

##### `internalValue`<sup>Optional</sup> <a name="internalValue" id="@cdktn/provider-awscc.amplifygen3Environment.Amplifygen3EnvironmentBackendOutputReference.property.internalValue"></a>

```typescript
public readonly internalValue: IResolvable | Amplifygen3EnvironmentBackend;
```

- *Type:* cdktn.IResolvable | <a href="#@cdktn/provider-awscc.amplifygen3Environment.Amplifygen3EnvironmentBackend">Amplifygen3EnvironmentBackend</a>

---


### Amplifygen3EnvironmentEnvironmentVariablesList <a name="Amplifygen3EnvironmentEnvironmentVariablesList" id="@cdktn/provider-awscc.amplifygen3Environment.Amplifygen3EnvironmentEnvironmentVariablesList"></a>

#### Initializers <a name="Initializers" id="@cdktn/provider-awscc.amplifygen3Environment.Amplifygen3EnvironmentEnvironmentVariablesList.Initializer"></a>

```typescript
import { amplifygen3Environment } from '@cdktn/provider-awscc'

new amplifygen3Environment.Amplifygen3EnvironmentEnvironmentVariablesList(terraformResource: IInterpolatingParent, terraformAttribute: string, wrapsSet: boolean)
```

| **Name** | **Type** | **Description** |
| --- | --- | --- |
| <code><a href="#@cdktn/provider-awscc.amplifygen3Environment.Amplifygen3EnvironmentEnvironmentVariablesList.Initializer.parameter.terraformResource">terraformResource</a></code> | <code>cdktn.IInterpolatingParent</code> | The parent resource. |
| <code><a href="#@cdktn/provider-awscc.amplifygen3Environment.Amplifygen3EnvironmentEnvironmentVariablesList.Initializer.parameter.terraformAttribute">terraformAttribute</a></code> | <code>string</code> | The attribute on the parent resource this class is referencing. |
| <code><a href="#@cdktn/provider-awscc.amplifygen3Environment.Amplifygen3EnvironmentEnvironmentVariablesList.Initializer.parameter.wrapsSet">wrapsSet</a></code> | <code>boolean</code> | whether the list is wrapping a set (will add tolist() to be able to access an item via an index). |

---

##### `terraformResource`<sup>Required</sup> <a name="terraformResource" id="@cdktn/provider-awscc.amplifygen3Environment.Amplifygen3EnvironmentEnvironmentVariablesList.Initializer.parameter.terraformResource"></a>

- *Type:* cdktn.IInterpolatingParent

The parent resource.

---

##### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-awscc.amplifygen3Environment.Amplifygen3EnvironmentEnvironmentVariablesList.Initializer.parameter.terraformAttribute"></a>

- *Type:* string

The attribute on the parent resource this class is referencing.

---

##### `wrapsSet`<sup>Required</sup> <a name="wrapsSet" id="@cdktn/provider-awscc.amplifygen3Environment.Amplifygen3EnvironmentEnvironmentVariablesList.Initializer.parameter.wrapsSet"></a>

- *Type:* boolean

whether the list is wrapping a set (will add tolist() to be able to access an item via an index).

---

#### Methods <a name="Methods" id="Methods"></a>

| **Name** | **Description** |
| --- | --- |
| <code><a href="#@cdktn/provider-awscc.amplifygen3Environment.Amplifygen3EnvironmentEnvironmentVariablesList.allWithMapKey">allWithMapKey</a></code> | Creating an iterator for this complex list. |
| <code><a href="#@cdktn/provider-awscc.amplifygen3Environment.Amplifygen3EnvironmentEnvironmentVariablesList.computeFqn">computeFqn</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.amplifygen3Environment.Amplifygen3EnvironmentEnvironmentVariablesList.resolve">resolve</a></code> | Produce the Token's value at resolution time. |
| <code><a href="#@cdktn/provider-awscc.amplifygen3Environment.Amplifygen3EnvironmentEnvironmentVariablesList.toString">toString</a></code> | Return a string representation of this resolvable object. |
| <code><a href="#@cdktn/provider-awscc.amplifygen3Environment.Amplifygen3EnvironmentEnvironmentVariablesList.get">get</a></code> | *No description.* |

---

##### `allWithMapKey` <a name="allWithMapKey" id="@cdktn/provider-awscc.amplifygen3Environment.Amplifygen3EnvironmentEnvironmentVariablesList.allWithMapKey"></a>

```typescript
public allWithMapKey(mapKeyAttributeName: string): DynamicListTerraformIterator
```

Creating an iterator for this complex list.

The list will be converted into a map with the mapKeyAttributeName as the key.

###### `mapKeyAttributeName`<sup>Required</sup> <a name="mapKeyAttributeName" id="@cdktn/provider-awscc.amplifygen3Environment.Amplifygen3EnvironmentEnvironmentVariablesList.allWithMapKey.parameter.mapKeyAttributeName"></a>

- *Type:* string

---

##### `computeFqn` <a name="computeFqn" id="@cdktn/provider-awscc.amplifygen3Environment.Amplifygen3EnvironmentEnvironmentVariablesList.computeFqn"></a>

```typescript
public computeFqn(): string
```

##### `resolve` <a name="resolve" id="@cdktn/provider-awscc.amplifygen3Environment.Amplifygen3EnvironmentEnvironmentVariablesList.resolve"></a>

```typescript
public resolve(_context: IResolveContext): any
```

Produce the Token's value at resolution time.

###### `_context`<sup>Required</sup> <a name="_context" id="@cdktn/provider-awscc.amplifygen3Environment.Amplifygen3EnvironmentEnvironmentVariablesList.resolve.parameter._context"></a>

- *Type:* cdktn.IResolveContext

---

##### `toString` <a name="toString" id="@cdktn/provider-awscc.amplifygen3Environment.Amplifygen3EnvironmentEnvironmentVariablesList.toString"></a>

```typescript
public toString(): string
```

Return a string representation of this resolvable object.

Returns a reversible string representation.

##### `get` <a name="get" id="@cdktn/provider-awscc.amplifygen3Environment.Amplifygen3EnvironmentEnvironmentVariablesList.get"></a>

```typescript
public get(index: number): Amplifygen3EnvironmentEnvironmentVariablesOutputReference
```

###### `index`<sup>Required</sup> <a name="index" id="@cdktn/provider-awscc.amplifygen3Environment.Amplifygen3EnvironmentEnvironmentVariablesList.get.parameter.index"></a>

- *Type:* number

the index of the item to return.

---


#### Properties <a name="Properties" id="Properties"></a>

| **Name** | **Type** | **Description** |
| --- | --- | --- |
| <code><a href="#@cdktn/provider-awscc.amplifygen3Environment.Amplifygen3EnvironmentEnvironmentVariablesList.property.creationStack">creationStack</a></code> | <code>string[]</code> | The creation stack of this resolvable which will be appended to errors thrown during resolution. |
| <code><a href="#@cdktn/provider-awscc.amplifygen3Environment.Amplifygen3EnvironmentEnvironmentVariablesList.property.fqn">fqn</a></code> | <code>string</code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.amplifygen3Environment.Amplifygen3EnvironmentEnvironmentVariablesList.property.internalValue">internalValue</a></code> | <code>cdktn.IResolvable \| <a href="#@cdktn/provider-awscc.amplifygen3Environment.Amplifygen3EnvironmentEnvironmentVariables">Amplifygen3EnvironmentEnvironmentVariables</a>[]</code> | *No description.* |

---

##### `creationStack`<sup>Required</sup> <a name="creationStack" id="@cdktn/provider-awscc.amplifygen3Environment.Amplifygen3EnvironmentEnvironmentVariablesList.property.creationStack"></a>

```typescript
public readonly creationStack: string[];
```

- *Type:* string[]

The creation stack of this resolvable which will be appended to errors thrown during resolution.

If this returns an empty array the stack will not be attached.

---

##### `fqn`<sup>Required</sup> <a name="fqn" id="@cdktn/provider-awscc.amplifygen3Environment.Amplifygen3EnvironmentEnvironmentVariablesList.property.fqn"></a>

```typescript
public readonly fqn: string;
```

- *Type:* string

---

##### `internalValue`<sup>Optional</sup> <a name="internalValue" id="@cdktn/provider-awscc.amplifygen3Environment.Amplifygen3EnvironmentEnvironmentVariablesList.property.internalValue"></a>

```typescript
public readonly internalValue: IResolvable | Amplifygen3EnvironmentEnvironmentVariables[];
```

- *Type:* cdktn.IResolvable | <a href="#@cdktn/provider-awscc.amplifygen3Environment.Amplifygen3EnvironmentEnvironmentVariables">Amplifygen3EnvironmentEnvironmentVariables</a>[]

---


### Amplifygen3EnvironmentEnvironmentVariablesOutputReference <a name="Amplifygen3EnvironmentEnvironmentVariablesOutputReference" id="@cdktn/provider-awscc.amplifygen3Environment.Amplifygen3EnvironmentEnvironmentVariablesOutputReference"></a>

#### Initializers <a name="Initializers" id="@cdktn/provider-awscc.amplifygen3Environment.Amplifygen3EnvironmentEnvironmentVariablesOutputReference.Initializer"></a>

```typescript
import { amplifygen3Environment } from '@cdktn/provider-awscc'

new amplifygen3Environment.Amplifygen3EnvironmentEnvironmentVariablesOutputReference(terraformResource: IInterpolatingParent, terraformAttribute: string, complexObjectIndex: number, complexObjectIsFromSet: boolean)
```

| **Name** | **Type** | **Description** |
| --- | --- | --- |
| <code><a href="#@cdktn/provider-awscc.amplifygen3Environment.Amplifygen3EnvironmentEnvironmentVariablesOutputReference.Initializer.parameter.terraformResource">terraformResource</a></code> | <code>cdktn.IInterpolatingParent</code> | The parent resource. |
| <code><a href="#@cdktn/provider-awscc.amplifygen3Environment.Amplifygen3EnvironmentEnvironmentVariablesOutputReference.Initializer.parameter.terraformAttribute">terraformAttribute</a></code> | <code>string</code> | The attribute on the parent resource this class is referencing. |
| <code><a href="#@cdktn/provider-awscc.amplifygen3Environment.Amplifygen3EnvironmentEnvironmentVariablesOutputReference.Initializer.parameter.complexObjectIndex">complexObjectIndex</a></code> | <code>number</code> | the index of this item in the list. |
| <code><a href="#@cdktn/provider-awscc.amplifygen3Environment.Amplifygen3EnvironmentEnvironmentVariablesOutputReference.Initializer.parameter.complexObjectIsFromSet">complexObjectIsFromSet</a></code> | <code>boolean</code> | whether the list is wrapping a set (will add tolist() to be able to access an item via an index). |

---

##### `terraformResource`<sup>Required</sup> <a name="terraformResource" id="@cdktn/provider-awscc.amplifygen3Environment.Amplifygen3EnvironmentEnvironmentVariablesOutputReference.Initializer.parameter.terraformResource"></a>

- *Type:* cdktn.IInterpolatingParent

The parent resource.

---

##### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-awscc.amplifygen3Environment.Amplifygen3EnvironmentEnvironmentVariablesOutputReference.Initializer.parameter.terraformAttribute"></a>

- *Type:* string

The attribute on the parent resource this class is referencing.

---

##### `complexObjectIndex`<sup>Required</sup> <a name="complexObjectIndex" id="@cdktn/provider-awscc.amplifygen3Environment.Amplifygen3EnvironmentEnvironmentVariablesOutputReference.Initializer.parameter.complexObjectIndex"></a>

- *Type:* number

the index of this item in the list.

---

##### `complexObjectIsFromSet`<sup>Required</sup> <a name="complexObjectIsFromSet" id="@cdktn/provider-awscc.amplifygen3Environment.Amplifygen3EnvironmentEnvironmentVariablesOutputReference.Initializer.parameter.complexObjectIsFromSet"></a>

- *Type:* boolean

whether the list is wrapping a set (will add tolist() to be able to access an item via an index).

---

#### Methods <a name="Methods" id="Methods"></a>

| **Name** | **Description** |
| --- | --- |
| <code><a href="#@cdktn/provider-awscc.amplifygen3Environment.Amplifygen3EnvironmentEnvironmentVariablesOutputReference.computeFqn">computeFqn</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.amplifygen3Environment.Amplifygen3EnvironmentEnvironmentVariablesOutputReference.getAnyMapAttribute">getAnyMapAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.amplifygen3Environment.Amplifygen3EnvironmentEnvironmentVariablesOutputReference.getBooleanAttribute">getBooleanAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.amplifygen3Environment.Amplifygen3EnvironmentEnvironmentVariablesOutputReference.getBooleanMapAttribute">getBooleanMapAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.amplifygen3Environment.Amplifygen3EnvironmentEnvironmentVariablesOutputReference.getListAttribute">getListAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.amplifygen3Environment.Amplifygen3EnvironmentEnvironmentVariablesOutputReference.getNumberAttribute">getNumberAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.amplifygen3Environment.Amplifygen3EnvironmentEnvironmentVariablesOutputReference.getNumberListAttribute">getNumberListAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.amplifygen3Environment.Amplifygen3EnvironmentEnvironmentVariablesOutputReference.getNumberMapAttribute">getNumberMapAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.amplifygen3Environment.Amplifygen3EnvironmentEnvironmentVariablesOutputReference.getStringAttribute">getStringAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.amplifygen3Environment.Amplifygen3EnvironmentEnvironmentVariablesOutputReference.getStringMapAttribute">getStringMapAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.amplifygen3Environment.Amplifygen3EnvironmentEnvironmentVariablesOutputReference.interpolationForAttribute">interpolationForAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.amplifygen3Environment.Amplifygen3EnvironmentEnvironmentVariablesOutputReference.resolve">resolve</a></code> | Produce the Token's value at resolution time. |
| <code><a href="#@cdktn/provider-awscc.amplifygen3Environment.Amplifygen3EnvironmentEnvironmentVariablesOutputReference.toString">toString</a></code> | Return a string representation of this resolvable object. |
| <code><a href="#@cdktn/provider-awscc.amplifygen3Environment.Amplifygen3EnvironmentEnvironmentVariablesOutputReference.resetComment">resetComment</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.amplifygen3Environment.Amplifygen3EnvironmentEnvironmentVariablesOutputReference.resetKey">resetKey</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.amplifygen3Environment.Amplifygen3EnvironmentEnvironmentVariablesOutputReference.resetScope">resetScope</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.amplifygen3Environment.Amplifygen3EnvironmentEnvironmentVariablesOutputReference.resetType">resetType</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.amplifygen3Environment.Amplifygen3EnvironmentEnvironmentVariablesOutputReference.resetValue">resetValue</a></code> | *No description.* |

---

##### `computeFqn` <a name="computeFqn" id="@cdktn/provider-awscc.amplifygen3Environment.Amplifygen3EnvironmentEnvironmentVariablesOutputReference.computeFqn"></a>

```typescript
public computeFqn(): string
```

##### `getAnyMapAttribute` <a name="getAnyMapAttribute" id="@cdktn/provider-awscc.amplifygen3Environment.Amplifygen3EnvironmentEnvironmentVariablesOutputReference.getAnyMapAttribute"></a>

```typescript
public getAnyMapAttribute(terraformAttribute: string): {[ key: string ]: any}
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-awscc.amplifygen3Environment.Amplifygen3EnvironmentEnvironmentVariablesOutputReference.getAnyMapAttribute.parameter.terraformAttribute"></a>

- *Type:* string

---

##### `getBooleanAttribute` <a name="getBooleanAttribute" id="@cdktn/provider-awscc.amplifygen3Environment.Amplifygen3EnvironmentEnvironmentVariablesOutputReference.getBooleanAttribute"></a>

```typescript
public getBooleanAttribute(terraformAttribute: string): IResolvable
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-awscc.amplifygen3Environment.Amplifygen3EnvironmentEnvironmentVariablesOutputReference.getBooleanAttribute.parameter.terraformAttribute"></a>

- *Type:* string

---

##### `getBooleanMapAttribute` <a name="getBooleanMapAttribute" id="@cdktn/provider-awscc.amplifygen3Environment.Amplifygen3EnvironmentEnvironmentVariablesOutputReference.getBooleanMapAttribute"></a>

```typescript
public getBooleanMapAttribute(terraformAttribute: string): {[ key: string ]: boolean}
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-awscc.amplifygen3Environment.Amplifygen3EnvironmentEnvironmentVariablesOutputReference.getBooleanMapAttribute.parameter.terraformAttribute"></a>

- *Type:* string

---

##### `getListAttribute` <a name="getListAttribute" id="@cdktn/provider-awscc.amplifygen3Environment.Amplifygen3EnvironmentEnvironmentVariablesOutputReference.getListAttribute"></a>

```typescript
public getListAttribute(terraformAttribute: string): string[]
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-awscc.amplifygen3Environment.Amplifygen3EnvironmentEnvironmentVariablesOutputReference.getListAttribute.parameter.terraformAttribute"></a>

- *Type:* string

---

##### `getNumberAttribute` <a name="getNumberAttribute" id="@cdktn/provider-awscc.amplifygen3Environment.Amplifygen3EnvironmentEnvironmentVariablesOutputReference.getNumberAttribute"></a>

```typescript
public getNumberAttribute(terraformAttribute: string): number
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-awscc.amplifygen3Environment.Amplifygen3EnvironmentEnvironmentVariablesOutputReference.getNumberAttribute.parameter.terraformAttribute"></a>

- *Type:* string

---

##### `getNumberListAttribute` <a name="getNumberListAttribute" id="@cdktn/provider-awscc.amplifygen3Environment.Amplifygen3EnvironmentEnvironmentVariablesOutputReference.getNumberListAttribute"></a>

```typescript
public getNumberListAttribute(terraformAttribute: string): number[]
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-awscc.amplifygen3Environment.Amplifygen3EnvironmentEnvironmentVariablesOutputReference.getNumberListAttribute.parameter.terraformAttribute"></a>

- *Type:* string

---

##### `getNumberMapAttribute` <a name="getNumberMapAttribute" id="@cdktn/provider-awscc.amplifygen3Environment.Amplifygen3EnvironmentEnvironmentVariablesOutputReference.getNumberMapAttribute"></a>

```typescript
public getNumberMapAttribute(terraformAttribute: string): {[ key: string ]: number}
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-awscc.amplifygen3Environment.Amplifygen3EnvironmentEnvironmentVariablesOutputReference.getNumberMapAttribute.parameter.terraformAttribute"></a>

- *Type:* string

---

##### `getStringAttribute` <a name="getStringAttribute" id="@cdktn/provider-awscc.amplifygen3Environment.Amplifygen3EnvironmentEnvironmentVariablesOutputReference.getStringAttribute"></a>

```typescript
public getStringAttribute(terraformAttribute: string): string
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-awscc.amplifygen3Environment.Amplifygen3EnvironmentEnvironmentVariablesOutputReference.getStringAttribute.parameter.terraformAttribute"></a>

- *Type:* string

---

##### `getStringMapAttribute` <a name="getStringMapAttribute" id="@cdktn/provider-awscc.amplifygen3Environment.Amplifygen3EnvironmentEnvironmentVariablesOutputReference.getStringMapAttribute"></a>

```typescript
public getStringMapAttribute(terraformAttribute: string): {[ key: string ]: string}
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-awscc.amplifygen3Environment.Amplifygen3EnvironmentEnvironmentVariablesOutputReference.getStringMapAttribute.parameter.terraformAttribute"></a>

- *Type:* string

---

##### `interpolationForAttribute` <a name="interpolationForAttribute" id="@cdktn/provider-awscc.amplifygen3Environment.Amplifygen3EnvironmentEnvironmentVariablesOutputReference.interpolationForAttribute"></a>

```typescript
public interpolationForAttribute(property: string): IResolvable
```

###### `property`<sup>Required</sup> <a name="property" id="@cdktn/provider-awscc.amplifygen3Environment.Amplifygen3EnvironmentEnvironmentVariablesOutputReference.interpolationForAttribute.parameter.property"></a>

- *Type:* string

---

##### `resolve` <a name="resolve" id="@cdktn/provider-awscc.amplifygen3Environment.Amplifygen3EnvironmentEnvironmentVariablesOutputReference.resolve"></a>

```typescript
public resolve(_context: IResolveContext): any
```

Produce the Token's value at resolution time.

###### `_context`<sup>Required</sup> <a name="_context" id="@cdktn/provider-awscc.amplifygen3Environment.Amplifygen3EnvironmentEnvironmentVariablesOutputReference.resolve.parameter._context"></a>

- *Type:* cdktn.IResolveContext

---

##### `toString` <a name="toString" id="@cdktn/provider-awscc.amplifygen3Environment.Amplifygen3EnvironmentEnvironmentVariablesOutputReference.toString"></a>

```typescript
public toString(): string
```

Return a string representation of this resolvable object.

Returns a reversible string representation.

##### `resetComment` <a name="resetComment" id="@cdktn/provider-awscc.amplifygen3Environment.Amplifygen3EnvironmentEnvironmentVariablesOutputReference.resetComment"></a>

```typescript
public resetComment(): void
```

##### `resetKey` <a name="resetKey" id="@cdktn/provider-awscc.amplifygen3Environment.Amplifygen3EnvironmentEnvironmentVariablesOutputReference.resetKey"></a>

```typescript
public resetKey(): void
```

##### `resetScope` <a name="resetScope" id="@cdktn/provider-awscc.amplifygen3Environment.Amplifygen3EnvironmentEnvironmentVariablesOutputReference.resetScope"></a>

```typescript
public resetScope(): void
```

##### `resetType` <a name="resetType" id="@cdktn/provider-awscc.amplifygen3Environment.Amplifygen3EnvironmentEnvironmentVariablesOutputReference.resetType"></a>

```typescript
public resetType(): void
```

##### `resetValue` <a name="resetValue" id="@cdktn/provider-awscc.amplifygen3Environment.Amplifygen3EnvironmentEnvironmentVariablesOutputReference.resetValue"></a>

```typescript
public resetValue(): void
```


#### Properties <a name="Properties" id="Properties"></a>

| **Name** | **Type** | **Description** |
| --- | --- | --- |
| <code><a href="#@cdktn/provider-awscc.amplifygen3Environment.Amplifygen3EnvironmentEnvironmentVariablesOutputReference.property.creationStack">creationStack</a></code> | <code>string[]</code> | The creation stack of this resolvable which will be appended to errors thrown during resolution. |
| <code><a href="#@cdktn/provider-awscc.amplifygen3Environment.Amplifygen3EnvironmentEnvironmentVariablesOutputReference.property.fqn">fqn</a></code> | <code>string</code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.amplifygen3Environment.Amplifygen3EnvironmentEnvironmentVariablesOutputReference.property.commentInput">commentInput</a></code> | <code>string</code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.amplifygen3Environment.Amplifygen3EnvironmentEnvironmentVariablesOutputReference.property.keyInput">keyInput</a></code> | <code>string</code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.amplifygen3Environment.Amplifygen3EnvironmentEnvironmentVariablesOutputReference.property.scopeInput">scopeInput</a></code> | <code>string</code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.amplifygen3Environment.Amplifygen3EnvironmentEnvironmentVariablesOutputReference.property.typeInput">typeInput</a></code> | <code>string</code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.amplifygen3Environment.Amplifygen3EnvironmentEnvironmentVariablesOutputReference.property.valueInput">valueInput</a></code> | <code>string</code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.amplifygen3Environment.Amplifygen3EnvironmentEnvironmentVariablesOutputReference.property.comment">comment</a></code> | <code>string</code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.amplifygen3Environment.Amplifygen3EnvironmentEnvironmentVariablesOutputReference.property.key">key</a></code> | <code>string</code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.amplifygen3Environment.Amplifygen3EnvironmentEnvironmentVariablesOutputReference.property.scope">scope</a></code> | <code>string</code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.amplifygen3Environment.Amplifygen3EnvironmentEnvironmentVariablesOutputReference.property.type">type</a></code> | <code>string</code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.amplifygen3Environment.Amplifygen3EnvironmentEnvironmentVariablesOutputReference.property.value">value</a></code> | <code>string</code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.amplifygen3Environment.Amplifygen3EnvironmentEnvironmentVariablesOutputReference.property.internalValue">internalValue</a></code> | <code>cdktn.IResolvable \| <a href="#@cdktn/provider-awscc.amplifygen3Environment.Amplifygen3EnvironmentEnvironmentVariables">Amplifygen3EnvironmentEnvironmentVariables</a></code> | *No description.* |

---

##### `creationStack`<sup>Required</sup> <a name="creationStack" id="@cdktn/provider-awscc.amplifygen3Environment.Amplifygen3EnvironmentEnvironmentVariablesOutputReference.property.creationStack"></a>

```typescript
public readonly creationStack: string[];
```

- *Type:* string[]

The creation stack of this resolvable which will be appended to errors thrown during resolution.

If this returns an empty array the stack will not be attached.

---

##### `fqn`<sup>Required</sup> <a name="fqn" id="@cdktn/provider-awscc.amplifygen3Environment.Amplifygen3EnvironmentEnvironmentVariablesOutputReference.property.fqn"></a>

```typescript
public readonly fqn: string;
```

- *Type:* string

---

##### `commentInput`<sup>Optional</sup> <a name="commentInput" id="@cdktn/provider-awscc.amplifygen3Environment.Amplifygen3EnvironmentEnvironmentVariablesOutputReference.property.commentInput"></a>

```typescript
public readonly commentInput: string;
```

- *Type:* string

---

##### `keyInput`<sup>Optional</sup> <a name="keyInput" id="@cdktn/provider-awscc.amplifygen3Environment.Amplifygen3EnvironmentEnvironmentVariablesOutputReference.property.keyInput"></a>

```typescript
public readonly keyInput: string;
```

- *Type:* string

---

##### `scopeInput`<sup>Optional</sup> <a name="scopeInput" id="@cdktn/provider-awscc.amplifygen3Environment.Amplifygen3EnvironmentEnvironmentVariablesOutputReference.property.scopeInput"></a>

```typescript
public readonly scopeInput: string;
```

- *Type:* string

---

##### `typeInput`<sup>Optional</sup> <a name="typeInput" id="@cdktn/provider-awscc.amplifygen3Environment.Amplifygen3EnvironmentEnvironmentVariablesOutputReference.property.typeInput"></a>

```typescript
public readonly typeInput: string;
```

- *Type:* string

---

##### `valueInput`<sup>Optional</sup> <a name="valueInput" id="@cdktn/provider-awscc.amplifygen3Environment.Amplifygen3EnvironmentEnvironmentVariablesOutputReference.property.valueInput"></a>

```typescript
public readonly valueInput: string;
```

- *Type:* string

---

##### `comment`<sup>Required</sup> <a name="comment" id="@cdktn/provider-awscc.amplifygen3Environment.Amplifygen3EnvironmentEnvironmentVariablesOutputReference.property.comment"></a>

```typescript
public readonly comment: string;
```

- *Type:* string

---

##### `key`<sup>Required</sup> <a name="key" id="@cdktn/provider-awscc.amplifygen3Environment.Amplifygen3EnvironmentEnvironmentVariablesOutputReference.property.key"></a>

```typescript
public readonly key: string;
```

- *Type:* string

---

##### `scope`<sup>Required</sup> <a name="scope" id="@cdktn/provider-awscc.amplifygen3Environment.Amplifygen3EnvironmentEnvironmentVariablesOutputReference.property.scope"></a>

```typescript
public readonly scope: string;
```

- *Type:* string

---

##### `type`<sup>Required</sup> <a name="type" id="@cdktn/provider-awscc.amplifygen3Environment.Amplifygen3EnvironmentEnvironmentVariablesOutputReference.property.type"></a>

```typescript
public readonly type: string;
```

- *Type:* string

---

##### `value`<sup>Required</sup> <a name="value" id="@cdktn/provider-awscc.amplifygen3Environment.Amplifygen3EnvironmentEnvironmentVariablesOutputReference.property.value"></a>

```typescript
public readonly value: string;
```

- *Type:* string

---

##### `internalValue`<sup>Optional</sup> <a name="internalValue" id="@cdktn/provider-awscc.amplifygen3Environment.Amplifygen3EnvironmentEnvironmentVariablesOutputReference.property.internalValue"></a>

```typescript
public readonly internalValue: IResolvable | Amplifygen3EnvironmentEnvironmentVariables;
```

- *Type:* cdktn.IResolvable | <a href="#@cdktn/provider-awscc.amplifygen3Environment.Amplifygen3EnvironmentEnvironmentVariables">Amplifygen3EnvironmentEnvironmentVariables</a>

---


### Amplifygen3EnvironmentGradualRolloutConfigOutputReference <a name="Amplifygen3EnvironmentGradualRolloutConfigOutputReference" id="@cdktn/provider-awscc.amplifygen3Environment.Amplifygen3EnvironmentGradualRolloutConfigOutputReference"></a>

#### Initializers <a name="Initializers" id="@cdktn/provider-awscc.amplifygen3Environment.Amplifygen3EnvironmentGradualRolloutConfigOutputReference.Initializer"></a>

```typescript
import { amplifygen3Environment } from '@cdktn/provider-awscc'

new amplifygen3Environment.Amplifygen3EnvironmentGradualRolloutConfigOutputReference(terraformResource: IInterpolatingParent, terraformAttribute: string)
```

| **Name** | **Type** | **Description** |
| --- | --- | --- |
| <code><a href="#@cdktn/provider-awscc.amplifygen3Environment.Amplifygen3EnvironmentGradualRolloutConfigOutputReference.Initializer.parameter.terraformResource">terraformResource</a></code> | <code>cdktn.IInterpolatingParent</code> | The parent resource. |
| <code><a href="#@cdktn/provider-awscc.amplifygen3Environment.Amplifygen3EnvironmentGradualRolloutConfigOutputReference.Initializer.parameter.terraformAttribute">terraformAttribute</a></code> | <code>string</code> | The attribute on the parent resource this class is referencing. |

---

##### `terraformResource`<sup>Required</sup> <a name="terraformResource" id="@cdktn/provider-awscc.amplifygen3Environment.Amplifygen3EnvironmentGradualRolloutConfigOutputReference.Initializer.parameter.terraformResource"></a>

- *Type:* cdktn.IInterpolatingParent

The parent resource.

---

##### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-awscc.amplifygen3Environment.Amplifygen3EnvironmentGradualRolloutConfigOutputReference.Initializer.parameter.terraformAttribute"></a>

- *Type:* string

The attribute on the parent resource this class is referencing.

---

#### Methods <a name="Methods" id="Methods"></a>

| **Name** | **Description** |
| --- | --- |
| <code><a href="#@cdktn/provider-awscc.amplifygen3Environment.Amplifygen3EnvironmentGradualRolloutConfigOutputReference.computeFqn">computeFqn</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.amplifygen3Environment.Amplifygen3EnvironmentGradualRolloutConfigOutputReference.getAnyMapAttribute">getAnyMapAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.amplifygen3Environment.Amplifygen3EnvironmentGradualRolloutConfigOutputReference.getBooleanAttribute">getBooleanAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.amplifygen3Environment.Amplifygen3EnvironmentGradualRolloutConfigOutputReference.getBooleanMapAttribute">getBooleanMapAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.amplifygen3Environment.Amplifygen3EnvironmentGradualRolloutConfigOutputReference.getListAttribute">getListAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.amplifygen3Environment.Amplifygen3EnvironmentGradualRolloutConfigOutputReference.getNumberAttribute">getNumberAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.amplifygen3Environment.Amplifygen3EnvironmentGradualRolloutConfigOutputReference.getNumberListAttribute">getNumberListAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.amplifygen3Environment.Amplifygen3EnvironmentGradualRolloutConfigOutputReference.getNumberMapAttribute">getNumberMapAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.amplifygen3Environment.Amplifygen3EnvironmentGradualRolloutConfigOutputReference.getStringAttribute">getStringAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.amplifygen3Environment.Amplifygen3EnvironmentGradualRolloutConfigOutputReference.getStringMapAttribute">getStringMapAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.amplifygen3Environment.Amplifygen3EnvironmentGradualRolloutConfigOutputReference.interpolationForAttribute">interpolationForAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.amplifygen3Environment.Amplifygen3EnvironmentGradualRolloutConfigOutputReference.resolve">resolve</a></code> | Produce the Token's value at resolution time. |
| <code><a href="#@cdktn/provider-awscc.amplifygen3Environment.Amplifygen3EnvironmentGradualRolloutConfigOutputReference.toString">toString</a></code> | Return a string representation of this resolvable object. |
| <code><a href="#@cdktn/provider-awscc.amplifygen3Environment.Amplifygen3EnvironmentGradualRolloutConfigOutputReference.putPresetConfig">putPresetConfig</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.amplifygen3Environment.Amplifygen3EnvironmentGradualRolloutConfigOutputReference.resetPresetConfig">resetPresetConfig</a></code> | *No description.* |

---

##### `computeFqn` <a name="computeFqn" id="@cdktn/provider-awscc.amplifygen3Environment.Amplifygen3EnvironmentGradualRolloutConfigOutputReference.computeFqn"></a>

```typescript
public computeFqn(): string
```

##### `getAnyMapAttribute` <a name="getAnyMapAttribute" id="@cdktn/provider-awscc.amplifygen3Environment.Amplifygen3EnvironmentGradualRolloutConfigOutputReference.getAnyMapAttribute"></a>

```typescript
public getAnyMapAttribute(terraformAttribute: string): {[ key: string ]: any}
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-awscc.amplifygen3Environment.Amplifygen3EnvironmentGradualRolloutConfigOutputReference.getAnyMapAttribute.parameter.terraformAttribute"></a>

- *Type:* string

---

##### `getBooleanAttribute` <a name="getBooleanAttribute" id="@cdktn/provider-awscc.amplifygen3Environment.Amplifygen3EnvironmentGradualRolloutConfigOutputReference.getBooleanAttribute"></a>

```typescript
public getBooleanAttribute(terraformAttribute: string): IResolvable
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-awscc.amplifygen3Environment.Amplifygen3EnvironmentGradualRolloutConfigOutputReference.getBooleanAttribute.parameter.terraformAttribute"></a>

- *Type:* string

---

##### `getBooleanMapAttribute` <a name="getBooleanMapAttribute" id="@cdktn/provider-awscc.amplifygen3Environment.Amplifygen3EnvironmentGradualRolloutConfigOutputReference.getBooleanMapAttribute"></a>

```typescript
public getBooleanMapAttribute(terraformAttribute: string): {[ key: string ]: boolean}
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-awscc.amplifygen3Environment.Amplifygen3EnvironmentGradualRolloutConfigOutputReference.getBooleanMapAttribute.parameter.terraformAttribute"></a>

- *Type:* string

---

##### `getListAttribute` <a name="getListAttribute" id="@cdktn/provider-awscc.amplifygen3Environment.Amplifygen3EnvironmentGradualRolloutConfigOutputReference.getListAttribute"></a>

```typescript
public getListAttribute(terraformAttribute: string): string[]
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-awscc.amplifygen3Environment.Amplifygen3EnvironmentGradualRolloutConfigOutputReference.getListAttribute.parameter.terraformAttribute"></a>

- *Type:* string

---

##### `getNumberAttribute` <a name="getNumberAttribute" id="@cdktn/provider-awscc.amplifygen3Environment.Amplifygen3EnvironmentGradualRolloutConfigOutputReference.getNumberAttribute"></a>

```typescript
public getNumberAttribute(terraformAttribute: string): number
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-awscc.amplifygen3Environment.Amplifygen3EnvironmentGradualRolloutConfigOutputReference.getNumberAttribute.parameter.terraformAttribute"></a>

- *Type:* string

---

##### `getNumberListAttribute` <a name="getNumberListAttribute" id="@cdktn/provider-awscc.amplifygen3Environment.Amplifygen3EnvironmentGradualRolloutConfigOutputReference.getNumberListAttribute"></a>

```typescript
public getNumberListAttribute(terraformAttribute: string): number[]
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-awscc.amplifygen3Environment.Amplifygen3EnvironmentGradualRolloutConfigOutputReference.getNumberListAttribute.parameter.terraformAttribute"></a>

- *Type:* string

---

##### `getNumberMapAttribute` <a name="getNumberMapAttribute" id="@cdktn/provider-awscc.amplifygen3Environment.Amplifygen3EnvironmentGradualRolloutConfigOutputReference.getNumberMapAttribute"></a>

```typescript
public getNumberMapAttribute(terraformAttribute: string): {[ key: string ]: number}
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-awscc.amplifygen3Environment.Amplifygen3EnvironmentGradualRolloutConfigOutputReference.getNumberMapAttribute.parameter.terraformAttribute"></a>

- *Type:* string

---

##### `getStringAttribute` <a name="getStringAttribute" id="@cdktn/provider-awscc.amplifygen3Environment.Amplifygen3EnvironmentGradualRolloutConfigOutputReference.getStringAttribute"></a>

```typescript
public getStringAttribute(terraformAttribute: string): string
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-awscc.amplifygen3Environment.Amplifygen3EnvironmentGradualRolloutConfigOutputReference.getStringAttribute.parameter.terraformAttribute"></a>

- *Type:* string

---

##### `getStringMapAttribute` <a name="getStringMapAttribute" id="@cdktn/provider-awscc.amplifygen3Environment.Amplifygen3EnvironmentGradualRolloutConfigOutputReference.getStringMapAttribute"></a>

```typescript
public getStringMapAttribute(terraformAttribute: string): {[ key: string ]: string}
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-awscc.amplifygen3Environment.Amplifygen3EnvironmentGradualRolloutConfigOutputReference.getStringMapAttribute.parameter.terraformAttribute"></a>

- *Type:* string

---

##### `interpolationForAttribute` <a name="interpolationForAttribute" id="@cdktn/provider-awscc.amplifygen3Environment.Amplifygen3EnvironmentGradualRolloutConfigOutputReference.interpolationForAttribute"></a>

```typescript
public interpolationForAttribute(property: string): IResolvable
```

###### `property`<sup>Required</sup> <a name="property" id="@cdktn/provider-awscc.amplifygen3Environment.Amplifygen3EnvironmentGradualRolloutConfigOutputReference.interpolationForAttribute.parameter.property"></a>

- *Type:* string

---

##### `resolve` <a name="resolve" id="@cdktn/provider-awscc.amplifygen3Environment.Amplifygen3EnvironmentGradualRolloutConfigOutputReference.resolve"></a>

```typescript
public resolve(_context: IResolveContext): any
```

Produce the Token's value at resolution time.

###### `_context`<sup>Required</sup> <a name="_context" id="@cdktn/provider-awscc.amplifygen3Environment.Amplifygen3EnvironmentGradualRolloutConfigOutputReference.resolve.parameter._context"></a>

- *Type:* cdktn.IResolveContext

---

##### `toString` <a name="toString" id="@cdktn/provider-awscc.amplifygen3Environment.Amplifygen3EnvironmentGradualRolloutConfigOutputReference.toString"></a>

```typescript
public toString(): string
```

Return a string representation of this resolvable object.

Returns a reversible string representation.

##### `putPresetConfig` <a name="putPresetConfig" id="@cdktn/provider-awscc.amplifygen3Environment.Amplifygen3EnvironmentGradualRolloutConfigOutputReference.putPresetConfig"></a>

```typescript
public putPresetConfig(value: Amplifygen3EnvironmentGradualRolloutConfigPresetConfig): void
```

###### `value`<sup>Required</sup> <a name="value" id="@cdktn/provider-awscc.amplifygen3Environment.Amplifygen3EnvironmentGradualRolloutConfigOutputReference.putPresetConfig.parameter.value"></a>

- *Type:* <a href="#@cdktn/provider-awscc.amplifygen3Environment.Amplifygen3EnvironmentGradualRolloutConfigPresetConfig">Amplifygen3EnvironmentGradualRolloutConfigPresetConfig</a>

---

##### `resetPresetConfig` <a name="resetPresetConfig" id="@cdktn/provider-awscc.amplifygen3Environment.Amplifygen3EnvironmentGradualRolloutConfigOutputReference.resetPresetConfig"></a>

```typescript
public resetPresetConfig(): void
```


#### Properties <a name="Properties" id="Properties"></a>

| **Name** | **Type** | **Description** |
| --- | --- | --- |
| <code><a href="#@cdktn/provider-awscc.amplifygen3Environment.Amplifygen3EnvironmentGradualRolloutConfigOutputReference.property.creationStack">creationStack</a></code> | <code>string[]</code> | The creation stack of this resolvable which will be appended to errors thrown during resolution. |
| <code><a href="#@cdktn/provider-awscc.amplifygen3Environment.Amplifygen3EnvironmentGradualRolloutConfigOutputReference.property.fqn">fqn</a></code> | <code>string</code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.amplifygen3Environment.Amplifygen3EnvironmentGradualRolloutConfigOutputReference.property.presetConfig">presetConfig</a></code> | <code><a href="#@cdktn/provider-awscc.amplifygen3Environment.Amplifygen3EnvironmentGradualRolloutConfigPresetConfigOutputReference">Amplifygen3EnvironmentGradualRolloutConfigPresetConfigOutputReference</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.amplifygen3Environment.Amplifygen3EnvironmentGradualRolloutConfigOutputReference.property.presetConfigInput">presetConfigInput</a></code> | <code>cdktn.IResolvable \| <a href="#@cdktn/provider-awscc.amplifygen3Environment.Amplifygen3EnvironmentGradualRolloutConfigPresetConfig">Amplifygen3EnvironmentGradualRolloutConfigPresetConfig</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.amplifygen3Environment.Amplifygen3EnvironmentGradualRolloutConfigOutputReference.property.internalValue">internalValue</a></code> | <code>cdktn.IResolvable \| <a href="#@cdktn/provider-awscc.amplifygen3Environment.Amplifygen3EnvironmentGradualRolloutConfig">Amplifygen3EnvironmentGradualRolloutConfig</a></code> | *No description.* |

---

##### `creationStack`<sup>Required</sup> <a name="creationStack" id="@cdktn/provider-awscc.amplifygen3Environment.Amplifygen3EnvironmentGradualRolloutConfigOutputReference.property.creationStack"></a>

```typescript
public readonly creationStack: string[];
```

- *Type:* string[]

The creation stack of this resolvable which will be appended to errors thrown during resolution.

If this returns an empty array the stack will not be attached.

---

##### `fqn`<sup>Required</sup> <a name="fqn" id="@cdktn/provider-awscc.amplifygen3Environment.Amplifygen3EnvironmentGradualRolloutConfigOutputReference.property.fqn"></a>

```typescript
public readonly fqn: string;
```

- *Type:* string

---

##### `presetConfig`<sup>Required</sup> <a name="presetConfig" id="@cdktn/provider-awscc.amplifygen3Environment.Amplifygen3EnvironmentGradualRolloutConfigOutputReference.property.presetConfig"></a>

```typescript
public readonly presetConfig: Amplifygen3EnvironmentGradualRolloutConfigPresetConfigOutputReference;
```

- *Type:* <a href="#@cdktn/provider-awscc.amplifygen3Environment.Amplifygen3EnvironmentGradualRolloutConfigPresetConfigOutputReference">Amplifygen3EnvironmentGradualRolloutConfigPresetConfigOutputReference</a>

---

##### `presetConfigInput`<sup>Optional</sup> <a name="presetConfigInput" id="@cdktn/provider-awscc.amplifygen3Environment.Amplifygen3EnvironmentGradualRolloutConfigOutputReference.property.presetConfigInput"></a>

```typescript
public readonly presetConfigInput: IResolvable | Amplifygen3EnvironmentGradualRolloutConfigPresetConfig;
```

- *Type:* cdktn.IResolvable | <a href="#@cdktn/provider-awscc.amplifygen3Environment.Amplifygen3EnvironmentGradualRolloutConfigPresetConfig">Amplifygen3EnvironmentGradualRolloutConfigPresetConfig</a>

---

##### `internalValue`<sup>Optional</sup> <a name="internalValue" id="@cdktn/provider-awscc.amplifygen3Environment.Amplifygen3EnvironmentGradualRolloutConfigOutputReference.property.internalValue"></a>

```typescript
public readonly internalValue: IResolvable | Amplifygen3EnvironmentGradualRolloutConfig;
```

- *Type:* cdktn.IResolvable | <a href="#@cdktn/provider-awscc.amplifygen3Environment.Amplifygen3EnvironmentGradualRolloutConfig">Amplifygen3EnvironmentGradualRolloutConfig</a>

---


### Amplifygen3EnvironmentGradualRolloutConfigPresetConfigOutputReference <a name="Amplifygen3EnvironmentGradualRolloutConfigPresetConfigOutputReference" id="@cdktn/provider-awscc.amplifygen3Environment.Amplifygen3EnvironmentGradualRolloutConfigPresetConfigOutputReference"></a>

#### Initializers <a name="Initializers" id="@cdktn/provider-awscc.amplifygen3Environment.Amplifygen3EnvironmentGradualRolloutConfigPresetConfigOutputReference.Initializer"></a>

```typescript
import { amplifygen3Environment } from '@cdktn/provider-awscc'

new amplifygen3Environment.Amplifygen3EnvironmentGradualRolloutConfigPresetConfigOutputReference(terraformResource: IInterpolatingParent, terraformAttribute: string)
```

| **Name** | **Type** | **Description** |
| --- | --- | --- |
| <code><a href="#@cdktn/provider-awscc.amplifygen3Environment.Amplifygen3EnvironmentGradualRolloutConfigPresetConfigOutputReference.Initializer.parameter.terraformResource">terraformResource</a></code> | <code>cdktn.IInterpolatingParent</code> | The parent resource. |
| <code><a href="#@cdktn/provider-awscc.amplifygen3Environment.Amplifygen3EnvironmentGradualRolloutConfigPresetConfigOutputReference.Initializer.parameter.terraformAttribute">terraformAttribute</a></code> | <code>string</code> | The attribute on the parent resource this class is referencing. |

---

##### `terraformResource`<sup>Required</sup> <a name="terraformResource" id="@cdktn/provider-awscc.amplifygen3Environment.Amplifygen3EnvironmentGradualRolloutConfigPresetConfigOutputReference.Initializer.parameter.terraformResource"></a>

- *Type:* cdktn.IInterpolatingParent

The parent resource.

---

##### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-awscc.amplifygen3Environment.Amplifygen3EnvironmentGradualRolloutConfigPresetConfigOutputReference.Initializer.parameter.terraformAttribute"></a>

- *Type:* string

The attribute on the parent resource this class is referencing.

---

#### Methods <a name="Methods" id="Methods"></a>

| **Name** | **Description** |
| --- | --- |
| <code><a href="#@cdktn/provider-awscc.amplifygen3Environment.Amplifygen3EnvironmentGradualRolloutConfigPresetConfigOutputReference.computeFqn">computeFqn</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.amplifygen3Environment.Amplifygen3EnvironmentGradualRolloutConfigPresetConfigOutputReference.getAnyMapAttribute">getAnyMapAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.amplifygen3Environment.Amplifygen3EnvironmentGradualRolloutConfigPresetConfigOutputReference.getBooleanAttribute">getBooleanAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.amplifygen3Environment.Amplifygen3EnvironmentGradualRolloutConfigPresetConfigOutputReference.getBooleanMapAttribute">getBooleanMapAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.amplifygen3Environment.Amplifygen3EnvironmentGradualRolloutConfigPresetConfigOutputReference.getListAttribute">getListAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.amplifygen3Environment.Amplifygen3EnvironmentGradualRolloutConfigPresetConfigOutputReference.getNumberAttribute">getNumberAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.amplifygen3Environment.Amplifygen3EnvironmentGradualRolloutConfigPresetConfigOutputReference.getNumberListAttribute">getNumberListAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.amplifygen3Environment.Amplifygen3EnvironmentGradualRolloutConfigPresetConfigOutputReference.getNumberMapAttribute">getNumberMapAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.amplifygen3Environment.Amplifygen3EnvironmentGradualRolloutConfigPresetConfigOutputReference.getStringAttribute">getStringAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.amplifygen3Environment.Amplifygen3EnvironmentGradualRolloutConfigPresetConfigOutputReference.getStringMapAttribute">getStringMapAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.amplifygen3Environment.Amplifygen3EnvironmentGradualRolloutConfigPresetConfigOutputReference.interpolationForAttribute">interpolationForAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.amplifygen3Environment.Amplifygen3EnvironmentGradualRolloutConfigPresetConfigOutputReference.resolve">resolve</a></code> | Produce the Token's value at resolution time. |
| <code><a href="#@cdktn/provider-awscc.amplifygen3Environment.Amplifygen3EnvironmentGradualRolloutConfigPresetConfigOutputReference.toString">toString</a></code> | Return a string representation of this resolvable object. |
| <code><a href="#@cdktn/provider-awscc.amplifygen3Environment.Amplifygen3EnvironmentGradualRolloutConfigPresetConfigOutputReference.resetPreset">resetPreset</a></code> | *No description.* |

---

##### `computeFqn` <a name="computeFqn" id="@cdktn/provider-awscc.amplifygen3Environment.Amplifygen3EnvironmentGradualRolloutConfigPresetConfigOutputReference.computeFqn"></a>

```typescript
public computeFqn(): string
```

##### `getAnyMapAttribute` <a name="getAnyMapAttribute" id="@cdktn/provider-awscc.amplifygen3Environment.Amplifygen3EnvironmentGradualRolloutConfigPresetConfigOutputReference.getAnyMapAttribute"></a>

```typescript
public getAnyMapAttribute(terraformAttribute: string): {[ key: string ]: any}
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-awscc.amplifygen3Environment.Amplifygen3EnvironmentGradualRolloutConfigPresetConfigOutputReference.getAnyMapAttribute.parameter.terraformAttribute"></a>

- *Type:* string

---

##### `getBooleanAttribute` <a name="getBooleanAttribute" id="@cdktn/provider-awscc.amplifygen3Environment.Amplifygen3EnvironmentGradualRolloutConfigPresetConfigOutputReference.getBooleanAttribute"></a>

```typescript
public getBooleanAttribute(terraformAttribute: string): IResolvable
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-awscc.amplifygen3Environment.Amplifygen3EnvironmentGradualRolloutConfigPresetConfigOutputReference.getBooleanAttribute.parameter.terraformAttribute"></a>

- *Type:* string

---

##### `getBooleanMapAttribute` <a name="getBooleanMapAttribute" id="@cdktn/provider-awscc.amplifygen3Environment.Amplifygen3EnvironmentGradualRolloutConfigPresetConfigOutputReference.getBooleanMapAttribute"></a>

```typescript
public getBooleanMapAttribute(terraformAttribute: string): {[ key: string ]: boolean}
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-awscc.amplifygen3Environment.Amplifygen3EnvironmentGradualRolloutConfigPresetConfigOutputReference.getBooleanMapAttribute.parameter.terraformAttribute"></a>

- *Type:* string

---

##### `getListAttribute` <a name="getListAttribute" id="@cdktn/provider-awscc.amplifygen3Environment.Amplifygen3EnvironmentGradualRolloutConfigPresetConfigOutputReference.getListAttribute"></a>

```typescript
public getListAttribute(terraformAttribute: string): string[]
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-awscc.amplifygen3Environment.Amplifygen3EnvironmentGradualRolloutConfigPresetConfigOutputReference.getListAttribute.parameter.terraformAttribute"></a>

- *Type:* string

---

##### `getNumberAttribute` <a name="getNumberAttribute" id="@cdktn/provider-awscc.amplifygen3Environment.Amplifygen3EnvironmentGradualRolloutConfigPresetConfigOutputReference.getNumberAttribute"></a>

```typescript
public getNumberAttribute(terraformAttribute: string): number
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-awscc.amplifygen3Environment.Amplifygen3EnvironmentGradualRolloutConfigPresetConfigOutputReference.getNumberAttribute.parameter.terraformAttribute"></a>

- *Type:* string

---

##### `getNumberListAttribute` <a name="getNumberListAttribute" id="@cdktn/provider-awscc.amplifygen3Environment.Amplifygen3EnvironmentGradualRolloutConfigPresetConfigOutputReference.getNumberListAttribute"></a>

```typescript
public getNumberListAttribute(terraformAttribute: string): number[]
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-awscc.amplifygen3Environment.Amplifygen3EnvironmentGradualRolloutConfigPresetConfigOutputReference.getNumberListAttribute.parameter.terraformAttribute"></a>

- *Type:* string

---

##### `getNumberMapAttribute` <a name="getNumberMapAttribute" id="@cdktn/provider-awscc.amplifygen3Environment.Amplifygen3EnvironmentGradualRolloutConfigPresetConfigOutputReference.getNumberMapAttribute"></a>

```typescript
public getNumberMapAttribute(terraformAttribute: string): {[ key: string ]: number}
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-awscc.amplifygen3Environment.Amplifygen3EnvironmentGradualRolloutConfigPresetConfigOutputReference.getNumberMapAttribute.parameter.terraformAttribute"></a>

- *Type:* string

---

##### `getStringAttribute` <a name="getStringAttribute" id="@cdktn/provider-awscc.amplifygen3Environment.Amplifygen3EnvironmentGradualRolloutConfigPresetConfigOutputReference.getStringAttribute"></a>

```typescript
public getStringAttribute(terraformAttribute: string): string
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-awscc.amplifygen3Environment.Amplifygen3EnvironmentGradualRolloutConfigPresetConfigOutputReference.getStringAttribute.parameter.terraformAttribute"></a>

- *Type:* string

---

##### `getStringMapAttribute` <a name="getStringMapAttribute" id="@cdktn/provider-awscc.amplifygen3Environment.Amplifygen3EnvironmentGradualRolloutConfigPresetConfigOutputReference.getStringMapAttribute"></a>

```typescript
public getStringMapAttribute(terraformAttribute: string): {[ key: string ]: string}
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-awscc.amplifygen3Environment.Amplifygen3EnvironmentGradualRolloutConfigPresetConfigOutputReference.getStringMapAttribute.parameter.terraformAttribute"></a>

- *Type:* string

---

##### `interpolationForAttribute` <a name="interpolationForAttribute" id="@cdktn/provider-awscc.amplifygen3Environment.Amplifygen3EnvironmentGradualRolloutConfigPresetConfigOutputReference.interpolationForAttribute"></a>

```typescript
public interpolationForAttribute(property: string): IResolvable
```

###### `property`<sup>Required</sup> <a name="property" id="@cdktn/provider-awscc.amplifygen3Environment.Amplifygen3EnvironmentGradualRolloutConfigPresetConfigOutputReference.interpolationForAttribute.parameter.property"></a>

- *Type:* string

---

##### `resolve` <a name="resolve" id="@cdktn/provider-awscc.amplifygen3Environment.Amplifygen3EnvironmentGradualRolloutConfigPresetConfigOutputReference.resolve"></a>

```typescript
public resolve(_context: IResolveContext): any
```

Produce the Token's value at resolution time.

###### `_context`<sup>Required</sup> <a name="_context" id="@cdktn/provider-awscc.amplifygen3Environment.Amplifygen3EnvironmentGradualRolloutConfigPresetConfigOutputReference.resolve.parameter._context"></a>

- *Type:* cdktn.IResolveContext

---

##### `toString` <a name="toString" id="@cdktn/provider-awscc.amplifygen3Environment.Amplifygen3EnvironmentGradualRolloutConfigPresetConfigOutputReference.toString"></a>

```typescript
public toString(): string
```

Return a string representation of this resolvable object.

Returns a reversible string representation.

##### `resetPreset` <a name="resetPreset" id="@cdktn/provider-awscc.amplifygen3Environment.Amplifygen3EnvironmentGradualRolloutConfigPresetConfigOutputReference.resetPreset"></a>

```typescript
public resetPreset(): void
```


#### Properties <a name="Properties" id="Properties"></a>

| **Name** | **Type** | **Description** |
| --- | --- | --- |
| <code><a href="#@cdktn/provider-awscc.amplifygen3Environment.Amplifygen3EnvironmentGradualRolloutConfigPresetConfigOutputReference.property.creationStack">creationStack</a></code> | <code>string[]</code> | The creation stack of this resolvable which will be appended to errors thrown during resolution. |
| <code><a href="#@cdktn/provider-awscc.amplifygen3Environment.Amplifygen3EnvironmentGradualRolloutConfigPresetConfigOutputReference.property.fqn">fqn</a></code> | <code>string</code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.amplifygen3Environment.Amplifygen3EnvironmentGradualRolloutConfigPresetConfigOutputReference.property.presetInput">presetInput</a></code> | <code>string</code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.amplifygen3Environment.Amplifygen3EnvironmentGradualRolloutConfigPresetConfigOutputReference.property.preset">preset</a></code> | <code>string</code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.amplifygen3Environment.Amplifygen3EnvironmentGradualRolloutConfigPresetConfigOutputReference.property.internalValue">internalValue</a></code> | <code>cdktn.IResolvable \| <a href="#@cdktn/provider-awscc.amplifygen3Environment.Amplifygen3EnvironmentGradualRolloutConfigPresetConfig">Amplifygen3EnvironmentGradualRolloutConfigPresetConfig</a></code> | *No description.* |

---

##### `creationStack`<sup>Required</sup> <a name="creationStack" id="@cdktn/provider-awscc.amplifygen3Environment.Amplifygen3EnvironmentGradualRolloutConfigPresetConfigOutputReference.property.creationStack"></a>

```typescript
public readonly creationStack: string[];
```

- *Type:* string[]

The creation stack of this resolvable which will be appended to errors thrown during resolution.

If this returns an empty array the stack will not be attached.

---

##### `fqn`<sup>Required</sup> <a name="fqn" id="@cdktn/provider-awscc.amplifygen3Environment.Amplifygen3EnvironmentGradualRolloutConfigPresetConfigOutputReference.property.fqn"></a>

```typescript
public readonly fqn: string;
```

- *Type:* string

---

##### `presetInput`<sup>Optional</sup> <a name="presetInput" id="@cdktn/provider-awscc.amplifygen3Environment.Amplifygen3EnvironmentGradualRolloutConfigPresetConfigOutputReference.property.presetInput"></a>

```typescript
public readonly presetInput: string;
```

- *Type:* string

---

##### `preset`<sup>Required</sup> <a name="preset" id="@cdktn/provider-awscc.amplifygen3Environment.Amplifygen3EnvironmentGradualRolloutConfigPresetConfigOutputReference.property.preset"></a>

```typescript
public readonly preset: string;
```

- *Type:* string

---

##### `internalValue`<sup>Optional</sup> <a name="internalValue" id="@cdktn/provider-awscc.amplifygen3Environment.Amplifygen3EnvironmentGradualRolloutConfigPresetConfigOutputReference.property.internalValue"></a>

```typescript
public readonly internalValue: IResolvable | Amplifygen3EnvironmentGradualRolloutConfigPresetConfig;
```

- *Type:* cdktn.IResolvable | <a href="#@cdktn/provider-awscc.amplifygen3Environment.Amplifygen3EnvironmentGradualRolloutConfigPresetConfig">Amplifygen3EnvironmentGradualRolloutConfigPresetConfig</a>

---


### Amplifygen3EnvironmentNetworkConfigOutputReference <a name="Amplifygen3EnvironmentNetworkConfigOutputReference" id="@cdktn/provider-awscc.amplifygen3Environment.Amplifygen3EnvironmentNetworkConfigOutputReference"></a>

#### Initializers <a name="Initializers" id="@cdktn/provider-awscc.amplifygen3Environment.Amplifygen3EnvironmentNetworkConfigOutputReference.Initializer"></a>

```typescript
import { amplifygen3Environment } from '@cdktn/provider-awscc'

new amplifygen3Environment.Amplifygen3EnvironmentNetworkConfigOutputReference(terraformResource: IInterpolatingParent, terraformAttribute: string)
```

| **Name** | **Type** | **Description** |
| --- | --- | --- |
| <code><a href="#@cdktn/provider-awscc.amplifygen3Environment.Amplifygen3EnvironmentNetworkConfigOutputReference.Initializer.parameter.terraformResource">terraformResource</a></code> | <code>cdktn.IInterpolatingParent</code> | The parent resource. |
| <code><a href="#@cdktn/provider-awscc.amplifygen3Environment.Amplifygen3EnvironmentNetworkConfigOutputReference.Initializer.parameter.terraformAttribute">terraformAttribute</a></code> | <code>string</code> | The attribute on the parent resource this class is referencing. |

---

##### `terraformResource`<sup>Required</sup> <a name="terraformResource" id="@cdktn/provider-awscc.amplifygen3Environment.Amplifygen3EnvironmentNetworkConfigOutputReference.Initializer.parameter.terraformResource"></a>

- *Type:* cdktn.IInterpolatingParent

The parent resource.

---

##### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-awscc.amplifygen3Environment.Amplifygen3EnvironmentNetworkConfigOutputReference.Initializer.parameter.terraformAttribute"></a>

- *Type:* string

The attribute on the parent resource this class is referencing.

---

#### Methods <a name="Methods" id="Methods"></a>

| **Name** | **Description** |
| --- | --- |
| <code><a href="#@cdktn/provider-awscc.amplifygen3Environment.Amplifygen3EnvironmentNetworkConfigOutputReference.computeFqn">computeFqn</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.amplifygen3Environment.Amplifygen3EnvironmentNetworkConfigOutputReference.getAnyMapAttribute">getAnyMapAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.amplifygen3Environment.Amplifygen3EnvironmentNetworkConfigOutputReference.getBooleanAttribute">getBooleanAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.amplifygen3Environment.Amplifygen3EnvironmentNetworkConfigOutputReference.getBooleanMapAttribute">getBooleanMapAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.amplifygen3Environment.Amplifygen3EnvironmentNetworkConfigOutputReference.getListAttribute">getListAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.amplifygen3Environment.Amplifygen3EnvironmentNetworkConfigOutputReference.getNumberAttribute">getNumberAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.amplifygen3Environment.Amplifygen3EnvironmentNetworkConfigOutputReference.getNumberListAttribute">getNumberListAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.amplifygen3Environment.Amplifygen3EnvironmentNetworkConfigOutputReference.getNumberMapAttribute">getNumberMapAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.amplifygen3Environment.Amplifygen3EnvironmentNetworkConfigOutputReference.getStringAttribute">getStringAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.amplifygen3Environment.Amplifygen3EnvironmentNetworkConfigOutputReference.getStringMapAttribute">getStringMapAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.amplifygen3Environment.Amplifygen3EnvironmentNetworkConfigOutputReference.interpolationForAttribute">interpolationForAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.amplifygen3Environment.Amplifygen3EnvironmentNetworkConfigOutputReference.resolve">resolve</a></code> | Produce the Token's value at resolution time. |
| <code><a href="#@cdktn/provider-awscc.amplifygen3Environment.Amplifygen3EnvironmentNetworkConfigOutputReference.toString">toString</a></code> | Return a string representation of this resolvable object. |
| <code><a href="#@cdktn/provider-awscc.amplifygen3Environment.Amplifygen3EnvironmentNetworkConfigOutputReference.resetBuildNetworkConnectorArn">resetBuildNetworkConnectorArn</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.amplifygen3Environment.Amplifygen3EnvironmentNetworkConfigOutputReference.resetComputeNetworkConnectorArn">resetComputeNetworkConnectorArn</a></code> | *No description.* |

---

##### `computeFqn` <a name="computeFqn" id="@cdktn/provider-awscc.amplifygen3Environment.Amplifygen3EnvironmentNetworkConfigOutputReference.computeFqn"></a>

```typescript
public computeFqn(): string
```

##### `getAnyMapAttribute` <a name="getAnyMapAttribute" id="@cdktn/provider-awscc.amplifygen3Environment.Amplifygen3EnvironmentNetworkConfigOutputReference.getAnyMapAttribute"></a>

```typescript
public getAnyMapAttribute(terraformAttribute: string): {[ key: string ]: any}
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-awscc.amplifygen3Environment.Amplifygen3EnvironmentNetworkConfigOutputReference.getAnyMapAttribute.parameter.terraformAttribute"></a>

- *Type:* string

---

##### `getBooleanAttribute` <a name="getBooleanAttribute" id="@cdktn/provider-awscc.amplifygen3Environment.Amplifygen3EnvironmentNetworkConfigOutputReference.getBooleanAttribute"></a>

```typescript
public getBooleanAttribute(terraformAttribute: string): IResolvable
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-awscc.amplifygen3Environment.Amplifygen3EnvironmentNetworkConfigOutputReference.getBooleanAttribute.parameter.terraformAttribute"></a>

- *Type:* string

---

##### `getBooleanMapAttribute` <a name="getBooleanMapAttribute" id="@cdktn/provider-awscc.amplifygen3Environment.Amplifygen3EnvironmentNetworkConfigOutputReference.getBooleanMapAttribute"></a>

```typescript
public getBooleanMapAttribute(terraformAttribute: string): {[ key: string ]: boolean}
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-awscc.amplifygen3Environment.Amplifygen3EnvironmentNetworkConfigOutputReference.getBooleanMapAttribute.parameter.terraformAttribute"></a>

- *Type:* string

---

##### `getListAttribute` <a name="getListAttribute" id="@cdktn/provider-awscc.amplifygen3Environment.Amplifygen3EnvironmentNetworkConfigOutputReference.getListAttribute"></a>

```typescript
public getListAttribute(terraformAttribute: string): string[]
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-awscc.amplifygen3Environment.Amplifygen3EnvironmentNetworkConfigOutputReference.getListAttribute.parameter.terraformAttribute"></a>

- *Type:* string

---

##### `getNumberAttribute` <a name="getNumberAttribute" id="@cdktn/provider-awscc.amplifygen3Environment.Amplifygen3EnvironmentNetworkConfigOutputReference.getNumberAttribute"></a>

```typescript
public getNumberAttribute(terraformAttribute: string): number
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-awscc.amplifygen3Environment.Amplifygen3EnvironmentNetworkConfigOutputReference.getNumberAttribute.parameter.terraformAttribute"></a>

- *Type:* string

---

##### `getNumberListAttribute` <a name="getNumberListAttribute" id="@cdktn/provider-awscc.amplifygen3Environment.Amplifygen3EnvironmentNetworkConfigOutputReference.getNumberListAttribute"></a>

```typescript
public getNumberListAttribute(terraformAttribute: string): number[]
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-awscc.amplifygen3Environment.Amplifygen3EnvironmentNetworkConfigOutputReference.getNumberListAttribute.parameter.terraformAttribute"></a>

- *Type:* string

---

##### `getNumberMapAttribute` <a name="getNumberMapAttribute" id="@cdktn/provider-awscc.amplifygen3Environment.Amplifygen3EnvironmentNetworkConfigOutputReference.getNumberMapAttribute"></a>

```typescript
public getNumberMapAttribute(terraformAttribute: string): {[ key: string ]: number}
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-awscc.amplifygen3Environment.Amplifygen3EnvironmentNetworkConfigOutputReference.getNumberMapAttribute.parameter.terraformAttribute"></a>

- *Type:* string

---

##### `getStringAttribute` <a name="getStringAttribute" id="@cdktn/provider-awscc.amplifygen3Environment.Amplifygen3EnvironmentNetworkConfigOutputReference.getStringAttribute"></a>

```typescript
public getStringAttribute(terraformAttribute: string): string
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-awscc.amplifygen3Environment.Amplifygen3EnvironmentNetworkConfigOutputReference.getStringAttribute.parameter.terraformAttribute"></a>

- *Type:* string

---

##### `getStringMapAttribute` <a name="getStringMapAttribute" id="@cdktn/provider-awscc.amplifygen3Environment.Amplifygen3EnvironmentNetworkConfigOutputReference.getStringMapAttribute"></a>

```typescript
public getStringMapAttribute(terraformAttribute: string): {[ key: string ]: string}
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-awscc.amplifygen3Environment.Amplifygen3EnvironmentNetworkConfigOutputReference.getStringMapAttribute.parameter.terraformAttribute"></a>

- *Type:* string

---

##### `interpolationForAttribute` <a name="interpolationForAttribute" id="@cdktn/provider-awscc.amplifygen3Environment.Amplifygen3EnvironmentNetworkConfigOutputReference.interpolationForAttribute"></a>

```typescript
public interpolationForAttribute(property: string): IResolvable
```

###### `property`<sup>Required</sup> <a name="property" id="@cdktn/provider-awscc.amplifygen3Environment.Amplifygen3EnvironmentNetworkConfigOutputReference.interpolationForAttribute.parameter.property"></a>

- *Type:* string

---

##### `resolve` <a name="resolve" id="@cdktn/provider-awscc.amplifygen3Environment.Amplifygen3EnvironmentNetworkConfigOutputReference.resolve"></a>

```typescript
public resolve(_context: IResolveContext): any
```

Produce the Token's value at resolution time.

###### `_context`<sup>Required</sup> <a name="_context" id="@cdktn/provider-awscc.amplifygen3Environment.Amplifygen3EnvironmentNetworkConfigOutputReference.resolve.parameter._context"></a>

- *Type:* cdktn.IResolveContext

---

##### `toString` <a name="toString" id="@cdktn/provider-awscc.amplifygen3Environment.Amplifygen3EnvironmentNetworkConfigOutputReference.toString"></a>

```typescript
public toString(): string
```

Return a string representation of this resolvable object.

Returns a reversible string representation.

##### `resetBuildNetworkConnectorArn` <a name="resetBuildNetworkConnectorArn" id="@cdktn/provider-awscc.amplifygen3Environment.Amplifygen3EnvironmentNetworkConfigOutputReference.resetBuildNetworkConnectorArn"></a>

```typescript
public resetBuildNetworkConnectorArn(): void
```

##### `resetComputeNetworkConnectorArn` <a name="resetComputeNetworkConnectorArn" id="@cdktn/provider-awscc.amplifygen3Environment.Amplifygen3EnvironmentNetworkConfigOutputReference.resetComputeNetworkConnectorArn"></a>

```typescript
public resetComputeNetworkConnectorArn(): void
```


#### Properties <a name="Properties" id="Properties"></a>

| **Name** | **Type** | **Description** |
| --- | --- | --- |
| <code><a href="#@cdktn/provider-awscc.amplifygen3Environment.Amplifygen3EnvironmentNetworkConfigOutputReference.property.creationStack">creationStack</a></code> | <code>string[]</code> | The creation stack of this resolvable which will be appended to errors thrown during resolution. |
| <code><a href="#@cdktn/provider-awscc.amplifygen3Environment.Amplifygen3EnvironmentNetworkConfigOutputReference.property.fqn">fqn</a></code> | <code>string</code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.amplifygen3Environment.Amplifygen3EnvironmentNetworkConfigOutputReference.property.buildNetworkConnectorArnInput">buildNetworkConnectorArnInput</a></code> | <code>string</code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.amplifygen3Environment.Amplifygen3EnvironmentNetworkConfigOutputReference.property.computeNetworkConnectorArnInput">computeNetworkConnectorArnInput</a></code> | <code>string</code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.amplifygen3Environment.Amplifygen3EnvironmentNetworkConfigOutputReference.property.buildNetworkConnectorArn">buildNetworkConnectorArn</a></code> | <code>string</code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.amplifygen3Environment.Amplifygen3EnvironmentNetworkConfigOutputReference.property.computeNetworkConnectorArn">computeNetworkConnectorArn</a></code> | <code>string</code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.amplifygen3Environment.Amplifygen3EnvironmentNetworkConfigOutputReference.property.internalValue">internalValue</a></code> | <code>cdktn.IResolvable \| <a href="#@cdktn/provider-awscc.amplifygen3Environment.Amplifygen3EnvironmentNetworkConfig">Amplifygen3EnvironmentNetworkConfig</a></code> | *No description.* |

---

##### `creationStack`<sup>Required</sup> <a name="creationStack" id="@cdktn/provider-awscc.amplifygen3Environment.Amplifygen3EnvironmentNetworkConfigOutputReference.property.creationStack"></a>

```typescript
public readonly creationStack: string[];
```

- *Type:* string[]

The creation stack of this resolvable which will be appended to errors thrown during resolution.

If this returns an empty array the stack will not be attached.

---

##### `fqn`<sup>Required</sup> <a name="fqn" id="@cdktn/provider-awscc.amplifygen3Environment.Amplifygen3EnvironmentNetworkConfigOutputReference.property.fqn"></a>

```typescript
public readonly fqn: string;
```

- *Type:* string

---

##### `buildNetworkConnectorArnInput`<sup>Optional</sup> <a name="buildNetworkConnectorArnInput" id="@cdktn/provider-awscc.amplifygen3Environment.Amplifygen3EnvironmentNetworkConfigOutputReference.property.buildNetworkConnectorArnInput"></a>

```typescript
public readonly buildNetworkConnectorArnInput: string;
```

- *Type:* string

---

##### `computeNetworkConnectorArnInput`<sup>Optional</sup> <a name="computeNetworkConnectorArnInput" id="@cdktn/provider-awscc.amplifygen3Environment.Amplifygen3EnvironmentNetworkConfigOutputReference.property.computeNetworkConnectorArnInput"></a>

```typescript
public readonly computeNetworkConnectorArnInput: string;
```

- *Type:* string

---

##### `buildNetworkConnectorArn`<sup>Required</sup> <a name="buildNetworkConnectorArn" id="@cdktn/provider-awscc.amplifygen3Environment.Amplifygen3EnvironmentNetworkConfigOutputReference.property.buildNetworkConnectorArn"></a>

```typescript
public readonly buildNetworkConnectorArn: string;
```

- *Type:* string

---

##### `computeNetworkConnectorArn`<sup>Required</sup> <a name="computeNetworkConnectorArn" id="@cdktn/provider-awscc.amplifygen3Environment.Amplifygen3EnvironmentNetworkConfigOutputReference.property.computeNetworkConnectorArn"></a>

```typescript
public readonly computeNetworkConnectorArn: string;
```

- *Type:* string

---

##### `internalValue`<sup>Optional</sup> <a name="internalValue" id="@cdktn/provider-awscc.amplifygen3Environment.Amplifygen3EnvironmentNetworkConfigOutputReference.property.internalValue"></a>

```typescript
public readonly internalValue: IResolvable | Amplifygen3EnvironmentNetworkConfig;
```

- *Type:* cdktn.IResolvable | <a href="#@cdktn/provider-awscc.amplifygen3Environment.Amplifygen3EnvironmentNetworkConfig">Amplifygen3EnvironmentNetworkConfig</a>

---


### Amplifygen3EnvironmentSourceConfigGitSourceOutputReference <a name="Amplifygen3EnvironmentSourceConfigGitSourceOutputReference" id="@cdktn/provider-awscc.amplifygen3Environment.Amplifygen3EnvironmentSourceConfigGitSourceOutputReference"></a>

#### Initializers <a name="Initializers" id="@cdktn/provider-awscc.amplifygen3Environment.Amplifygen3EnvironmentSourceConfigGitSourceOutputReference.Initializer"></a>

```typescript
import { amplifygen3Environment } from '@cdktn/provider-awscc'

new amplifygen3Environment.Amplifygen3EnvironmentSourceConfigGitSourceOutputReference(terraformResource: IInterpolatingParent, terraformAttribute: string)
```

| **Name** | **Type** | **Description** |
| --- | --- | --- |
| <code><a href="#@cdktn/provider-awscc.amplifygen3Environment.Amplifygen3EnvironmentSourceConfigGitSourceOutputReference.Initializer.parameter.terraformResource">terraformResource</a></code> | <code>cdktn.IInterpolatingParent</code> | The parent resource. |
| <code><a href="#@cdktn/provider-awscc.amplifygen3Environment.Amplifygen3EnvironmentSourceConfigGitSourceOutputReference.Initializer.parameter.terraformAttribute">terraformAttribute</a></code> | <code>string</code> | The attribute on the parent resource this class is referencing. |

---

##### `terraformResource`<sup>Required</sup> <a name="terraformResource" id="@cdktn/provider-awscc.amplifygen3Environment.Amplifygen3EnvironmentSourceConfigGitSourceOutputReference.Initializer.parameter.terraformResource"></a>

- *Type:* cdktn.IInterpolatingParent

The parent resource.

---

##### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-awscc.amplifygen3Environment.Amplifygen3EnvironmentSourceConfigGitSourceOutputReference.Initializer.parameter.terraformAttribute"></a>

- *Type:* string

The attribute on the parent resource this class is referencing.

---

#### Methods <a name="Methods" id="Methods"></a>

| **Name** | **Description** |
| --- | --- |
| <code><a href="#@cdktn/provider-awscc.amplifygen3Environment.Amplifygen3EnvironmentSourceConfigGitSourceOutputReference.computeFqn">computeFqn</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.amplifygen3Environment.Amplifygen3EnvironmentSourceConfigGitSourceOutputReference.getAnyMapAttribute">getAnyMapAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.amplifygen3Environment.Amplifygen3EnvironmentSourceConfigGitSourceOutputReference.getBooleanAttribute">getBooleanAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.amplifygen3Environment.Amplifygen3EnvironmentSourceConfigGitSourceOutputReference.getBooleanMapAttribute">getBooleanMapAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.amplifygen3Environment.Amplifygen3EnvironmentSourceConfigGitSourceOutputReference.getListAttribute">getListAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.amplifygen3Environment.Amplifygen3EnvironmentSourceConfigGitSourceOutputReference.getNumberAttribute">getNumberAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.amplifygen3Environment.Amplifygen3EnvironmentSourceConfigGitSourceOutputReference.getNumberListAttribute">getNumberListAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.amplifygen3Environment.Amplifygen3EnvironmentSourceConfigGitSourceOutputReference.getNumberMapAttribute">getNumberMapAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.amplifygen3Environment.Amplifygen3EnvironmentSourceConfigGitSourceOutputReference.getStringAttribute">getStringAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.amplifygen3Environment.Amplifygen3EnvironmentSourceConfigGitSourceOutputReference.getStringMapAttribute">getStringMapAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.amplifygen3Environment.Amplifygen3EnvironmentSourceConfigGitSourceOutputReference.interpolationForAttribute">interpolationForAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.amplifygen3Environment.Amplifygen3EnvironmentSourceConfigGitSourceOutputReference.resolve">resolve</a></code> | Produce the Token's value at resolution time. |
| <code><a href="#@cdktn/provider-awscc.amplifygen3Environment.Amplifygen3EnvironmentSourceConfigGitSourceOutputReference.toString">toString</a></code> | Return a string representation of this resolvable object. |
| <code><a href="#@cdktn/provider-awscc.amplifygen3Environment.Amplifygen3EnvironmentSourceConfigGitSourceOutputReference.resetBranchMatchPatterns">resetBranchMatchPatterns</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.amplifygen3Environment.Amplifygen3EnvironmentSourceConfigGitSourceOutputReference.resetDeploymentTriggerEvents">resetDeploymentTriggerEvents</a></code> | *No description.* |

---

##### `computeFqn` <a name="computeFqn" id="@cdktn/provider-awscc.amplifygen3Environment.Amplifygen3EnvironmentSourceConfigGitSourceOutputReference.computeFqn"></a>

```typescript
public computeFqn(): string
```

##### `getAnyMapAttribute` <a name="getAnyMapAttribute" id="@cdktn/provider-awscc.amplifygen3Environment.Amplifygen3EnvironmentSourceConfigGitSourceOutputReference.getAnyMapAttribute"></a>

```typescript
public getAnyMapAttribute(terraformAttribute: string): {[ key: string ]: any}
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-awscc.amplifygen3Environment.Amplifygen3EnvironmentSourceConfigGitSourceOutputReference.getAnyMapAttribute.parameter.terraformAttribute"></a>

- *Type:* string

---

##### `getBooleanAttribute` <a name="getBooleanAttribute" id="@cdktn/provider-awscc.amplifygen3Environment.Amplifygen3EnvironmentSourceConfigGitSourceOutputReference.getBooleanAttribute"></a>

```typescript
public getBooleanAttribute(terraformAttribute: string): IResolvable
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-awscc.amplifygen3Environment.Amplifygen3EnvironmentSourceConfigGitSourceOutputReference.getBooleanAttribute.parameter.terraformAttribute"></a>

- *Type:* string

---

##### `getBooleanMapAttribute` <a name="getBooleanMapAttribute" id="@cdktn/provider-awscc.amplifygen3Environment.Amplifygen3EnvironmentSourceConfigGitSourceOutputReference.getBooleanMapAttribute"></a>

```typescript
public getBooleanMapAttribute(terraformAttribute: string): {[ key: string ]: boolean}
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-awscc.amplifygen3Environment.Amplifygen3EnvironmentSourceConfigGitSourceOutputReference.getBooleanMapAttribute.parameter.terraformAttribute"></a>

- *Type:* string

---

##### `getListAttribute` <a name="getListAttribute" id="@cdktn/provider-awscc.amplifygen3Environment.Amplifygen3EnvironmentSourceConfigGitSourceOutputReference.getListAttribute"></a>

```typescript
public getListAttribute(terraformAttribute: string): string[]
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-awscc.amplifygen3Environment.Amplifygen3EnvironmentSourceConfigGitSourceOutputReference.getListAttribute.parameter.terraformAttribute"></a>

- *Type:* string

---

##### `getNumberAttribute` <a name="getNumberAttribute" id="@cdktn/provider-awscc.amplifygen3Environment.Amplifygen3EnvironmentSourceConfigGitSourceOutputReference.getNumberAttribute"></a>

```typescript
public getNumberAttribute(terraformAttribute: string): number
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-awscc.amplifygen3Environment.Amplifygen3EnvironmentSourceConfigGitSourceOutputReference.getNumberAttribute.parameter.terraformAttribute"></a>

- *Type:* string

---

##### `getNumberListAttribute` <a name="getNumberListAttribute" id="@cdktn/provider-awscc.amplifygen3Environment.Amplifygen3EnvironmentSourceConfigGitSourceOutputReference.getNumberListAttribute"></a>

```typescript
public getNumberListAttribute(terraformAttribute: string): number[]
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-awscc.amplifygen3Environment.Amplifygen3EnvironmentSourceConfigGitSourceOutputReference.getNumberListAttribute.parameter.terraformAttribute"></a>

- *Type:* string

---

##### `getNumberMapAttribute` <a name="getNumberMapAttribute" id="@cdktn/provider-awscc.amplifygen3Environment.Amplifygen3EnvironmentSourceConfigGitSourceOutputReference.getNumberMapAttribute"></a>

```typescript
public getNumberMapAttribute(terraformAttribute: string): {[ key: string ]: number}
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-awscc.amplifygen3Environment.Amplifygen3EnvironmentSourceConfigGitSourceOutputReference.getNumberMapAttribute.parameter.terraformAttribute"></a>

- *Type:* string

---

##### `getStringAttribute` <a name="getStringAttribute" id="@cdktn/provider-awscc.amplifygen3Environment.Amplifygen3EnvironmentSourceConfigGitSourceOutputReference.getStringAttribute"></a>

```typescript
public getStringAttribute(terraformAttribute: string): string
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-awscc.amplifygen3Environment.Amplifygen3EnvironmentSourceConfigGitSourceOutputReference.getStringAttribute.parameter.terraformAttribute"></a>

- *Type:* string

---

##### `getStringMapAttribute` <a name="getStringMapAttribute" id="@cdktn/provider-awscc.amplifygen3Environment.Amplifygen3EnvironmentSourceConfigGitSourceOutputReference.getStringMapAttribute"></a>

```typescript
public getStringMapAttribute(terraformAttribute: string): {[ key: string ]: string}
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-awscc.amplifygen3Environment.Amplifygen3EnvironmentSourceConfigGitSourceOutputReference.getStringMapAttribute.parameter.terraformAttribute"></a>

- *Type:* string

---

##### `interpolationForAttribute` <a name="interpolationForAttribute" id="@cdktn/provider-awscc.amplifygen3Environment.Amplifygen3EnvironmentSourceConfigGitSourceOutputReference.interpolationForAttribute"></a>

```typescript
public interpolationForAttribute(property: string): IResolvable
```

###### `property`<sup>Required</sup> <a name="property" id="@cdktn/provider-awscc.amplifygen3Environment.Amplifygen3EnvironmentSourceConfigGitSourceOutputReference.interpolationForAttribute.parameter.property"></a>

- *Type:* string

---

##### `resolve` <a name="resolve" id="@cdktn/provider-awscc.amplifygen3Environment.Amplifygen3EnvironmentSourceConfigGitSourceOutputReference.resolve"></a>

```typescript
public resolve(_context: IResolveContext): any
```

Produce the Token's value at resolution time.

###### `_context`<sup>Required</sup> <a name="_context" id="@cdktn/provider-awscc.amplifygen3Environment.Amplifygen3EnvironmentSourceConfigGitSourceOutputReference.resolve.parameter._context"></a>

- *Type:* cdktn.IResolveContext

---

##### `toString` <a name="toString" id="@cdktn/provider-awscc.amplifygen3Environment.Amplifygen3EnvironmentSourceConfigGitSourceOutputReference.toString"></a>

```typescript
public toString(): string
```

Return a string representation of this resolvable object.

Returns a reversible string representation.

##### `resetBranchMatchPatterns` <a name="resetBranchMatchPatterns" id="@cdktn/provider-awscc.amplifygen3Environment.Amplifygen3EnvironmentSourceConfigGitSourceOutputReference.resetBranchMatchPatterns"></a>

```typescript
public resetBranchMatchPatterns(): void
```

##### `resetDeploymentTriggerEvents` <a name="resetDeploymentTriggerEvents" id="@cdktn/provider-awscc.amplifygen3Environment.Amplifygen3EnvironmentSourceConfigGitSourceOutputReference.resetDeploymentTriggerEvents"></a>

```typescript
public resetDeploymentTriggerEvents(): void
```


#### Properties <a name="Properties" id="Properties"></a>

| **Name** | **Type** | **Description** |
| --- | --- | --- |
| <code><a href="#@cdktn/provider-awscc.amplifygen3Environment.Amplifygen3EnvironmentSourceConfigGitSourceOutputReference.property.creationStack">creationStack</a></code> | <code>string[]</code> | The creation stack of this resolvable which will be appended to errors thrown during resolution. |
| <code><a href="#@cdktn/provider-awscc.amplifygen3Environment.Amplifygen3EnvironmentSourceConfigGitSourceOutputReference.property.fqn">fqn</a></code> | <code>string</code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.amplifygen3Environment.Amplifygen3EnvironmentSourceConfigGitSourceOutputReference.property.branchMatchPatternsInput">branchMatchPatternsInput</a></code> | <code>string[]</code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.amplifygen3Environment.Amplifygen3EnvironmentSourceConfigGitSourceOutputReference.property.deploymentTriggerEventsInput">deploymentTriggerEventsInput</a></code> | <code>string[]</code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.amplifygen3Environment.Amplifygen3EnvironmentSourceConfigGitSourceOutputReference.property.branchMatchPatterns">branchMatchPatterns</a></code> | <code>string[]</code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.amplifygen3Environment.Amplifygen3EnvironmentSourceConfigGitSourceOutputReference.property.deploymentTriggerEvents">deploymentTriggerEvents</a></code> | <code>string[]</code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.amplifygen3Environment.Amplifygen3EnvironmentSourceConfigGitSourceOutputReference.property.internalValue">internalValue</a></code> | <code>cdktn.IResolvable \| <a href="#@cdktn/provider-awscc.amplifygen3Environment.Amplifygen3EnvironmentSourceConfigGitSource">Amplifygen3EnvironmentSourceConfigGitSource</a></code> | *No description.* |

---

##### `creationStack`<sup>Required</sup> <a name="creationStack" id="@cdktn/provider-awscc.amplifygen3Environment.Amplifygen3EnvironmentSourceConfigGitSourceOutputReference.property.creationStack"></a>

```typescript
public readonly creationStack: string[];
```

- *Type:* string[]

The creation stack of this resolvable which will be appended to errors thrown during resolution.

If this returns an empty array the stack will not be attached.

---

##### `fqn`<sup>Required</sup> <a name="fqn" id="@cdktn/provider-awscc.amplifygen3Environment.Amplifygen3EnvironmentSourceConfigGitSourceOutputReference.property.fqn"></a>

```typescript
public readonly fqn: string;
```

- *Type:* string

---

##### `branchMatchPatternsInput`<sup>Optional</sup> <a name="branchMatchPatternsInput" id="@cdktn/provider-awscc.amplifygen3Environment.Amplifygen3EnvironmentSourceConfigGitSourceOutputReference.property.branchMatchPatternsInput"></a>

```typescript
public readonly branchMatchPatternsInput: string[];
```

- *Type:* string[]

---

##### `deploymentTriggerEventsInput`<sup>Optional</sup> <a name="deploymentTriggerEventsInput" id="@cdktn/provider-awscc.amplifygen3Environment.Amplifygen3EnvironmentSourceConfigGitSourceOutputReference.property.deploymentTriggerEventsInput"></a>

```typescript
public readonly deploymentTriggerEventsInput: string[];
```

- *Type:* string[]

---

##### `branchMatchPatterns`<sup>Required</sup> <a name="branchMatchPatterns" id="@cdktn/provider-awscc.amplifygen3Environment.Amplifygen3EnvironmentSourceConfigGitSourceOutputReference.property.branchMatchPatterns"></a>

```typescript
public readonly branchMatchPatterns: string[];
```

- *Type:* string[]

---

##### `deploymentTriggerEvents`<sup>Required</sup> <a name="deploymentTriggerEvents" id="@cdktn/provider-awscc.amplifygen3Environment.Amplifygen3EnvironmentSourceConfigGitSourceOutputReference.property.deploymentTriggerEvents"></a>

```typescript
public readonly deploymentTriggerEvents: string[];
```

- *Type:* string[]

---

##### `internalValue`<sup>Optional</sup> <a name="internalValue" id="@cdktn/provider-awscc.amplifygen3Environment.Amplifygen3EnvironmentSourceConfigGitSourceOutputReference.property.internalValue"></a>

```typescript
public readonly internalValue: IResolvable | Amplifygen3EnvironmentSourceConfigGitSource;
```

- *Type:* cdktn.IResolvable | <a href="#@cdktn/provider-awscc.amplifygen3Environment.Amplifygen3EnvironmentSourceConfigGitSource">Amplifygen3EnvironmentSourceConfigGitSource</a>

---


### Amplifygen3EnvironmentSourceConfigOutputReference <a name="Amplifygen3EnvironmentSourceConfigOutputReference" id="@cdktn/provider-awscc.amplifygen3Environment.Amplifygen3EnvironmentSourceConfigOutputReference"></a>

#### Initializers <a name="Initializers" id="@cdktn/provider-awscc.amplifygen3Environment.Amplifygen3EnvironmentSourceConfigOutputReference.Initializer"></a>

```typescript
import { amplifygen3Environment } from '@cdktn/provider-awscc'

new amplifygen3Environment.Amplifygen3EnvironmentSourceConfigOutputReference(terraformResource: IInterpolatingParent, terraformAttribute: string)
```

| **Name** | **Type** | **Description** |
| --- | --- | --- |
| <code><a href="#@cdktn/provider-awscc.amplifygen3Environment.Amplifygen3EnvironmentSourceConfigOutputReference.Initializer.parameter.terraformResource">terraformResource</a></code> | <code>cdktn.IInterpolatingParent</code> | The parent resource. |
| <code><a href="#@cdktn/provider-awscc.amplifygen3Environment.Amplifygen3EnvironmentSourceConfigOutputReference.Initializer.parameter.terraformAttribute">terraformAttribute</a></code> | <code>string</code> | The attribute on the parent resource this class is referencing. |

---

##### `terraformResource`<sup>Required</sup> <a name="terraformResource" id="@cdktn/provider-awscc.amplifygen3Environment.Amplifygen3EnvironmentSourceConfigOutputReference.Initializer.parameter.terraformResource"></a>

- *Type:* cdktn.IInterpolatingParent

The parent resource.

---

##### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-awscc.amplifygen3Environment.Amplifygen3EnvironmentSourceConfigOutputReference.Initializer.parameter.terraformAttribute"></a>

- *Type:* string

The attribute on the parent resource this class is referencing.

---

#### Methods <a name="Methods" id="Methods"></a>

| **Name** | **Description** |
| --- | --- |
| <code><a href="#@cdktn/provider-awscc.amplifygen3Environment.Amplifygen3EnvironmentSourceConfigOutputReference.computeFqn">computeFqn</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.amplifygen3Environment.Amplifygen3EnvironmentSourceConfigOutputReference.getAnyMapAttribute">getAnyMapAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.amplifygen3Environment.Amplifygen3EnvironmentSourceConfigOutputReference.getBooleanAttribute">getBooleanAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.amplifygen3Environment.Amplifygen3EnvironmentSourceConfigOutputReference.getBooleanMapAttribute">getBooleanMapAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.amplifygen3Environment.Amplifygen3EnvironmentSourceConfigOutputReference.getListAttribute">getListAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.amplifygen3Environment.Amplifygen3EnvironmentSourceConfigOutputReference.getNumberAttribute">getNumberAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.amplifygen3Environment.Amplifygen3EnvironmentSourceConfigOutputReference.getNumberListAttribute">getNumberListAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.amplifygen3Environment.Amplifygen3EnvironmentSourceConfigOutputReference.getNumberMapAttribute">getNumberMapAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.amplifygen3Environment.Amplifygen3EnvironmentSourceConfigOutputReference.getStringAttribute">getStringAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.amplifygen3Environment.Amplifygen3EnvironmentSourceConfigOutputReference.getStringMapAttribute">getStringMapAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.amplifygen3Environment.Amplifygen3EnvironmentSourceConfigOutputReference.interpolationForAttribute">interpolationForAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.amplifygen3Environment.Amplifygen3EnvironmentSourceConfigOutputReference.resolve">resolve</a></code> | Produce the Token's value at resolution time. |
| <code><a href="#@cdktn/provider-awscc.amplifygen3Environment.Amplifygen3EnvironmentSourceConfigOutputReference.toString">toString</a></code> | Return a string representation of this resolvable object. |
| <code><a href="#@cdktn/provider-awscc.amplifygen3Environment.Amplifygen3EnvironmentSourceConfigOutputReference.putGitSource">putGitSource</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.amplifygen3Environment.Amplifygen3EnvironmentSourceConfigOutputReference.resetGitSource">resetGitSource</a></code> | *No description.* |

---

##### `computeFqn` <a name="computeFqn" id="@cdktn/provider-awscc.amplifygen3Environment.Amplifygen3EnvironmentSourceConfigOutputReference.computeFqn"></a>

```typescript
public computeFqn(): string
```

##### `getAnyMapAttribute` <a name="getAnyMapAttribute" id="@cdktn/provider-awscc.amplifygen3Environment.Amplifygen3EnvironmentSourceConfigOutputReference.getAnyMapAttribute"></a>

```typescript
public getAnyMapAttribute(terraformAttribute: string): {[ key: string ]: any}
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-awscc.amplifygen3Environment.Amplifygen3EnvironmentSourceConfigOutputReference.getAnyMapAttribute.parameter.terraformAttribute"></a>

- *Type:* string

---

##### `getBooleanAttribute` <a name="getBooleanAttribute" id="@cdktn/provider-awscc.amplifygen3Environment.Amplifygen3EnvironmentSourceConfigOutputReference.getBooleanAttribute"></a>

```typescript
public getBooleanAttribute(terraformAttribute: string): IResolvable
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-awscc.amplifygen3Environment.Amplifygen3EnvironmentSourceConfigOutputReference.getBooleanAttribute.parameter.terraformAttribute"></a>

- *Type:* string

---

##### `getBooleanMapAttribute` <a name="getBooleanMapAttribute" id="@cdktn/provider-awscc.amplifygen3Environment.Amplifygen3EnvironmentSourceConfigOutputReference.getBooleanMapAttribute"></a>

```typescript
public getBooleanMapAttribute(terraformAttribute: string): {[ key: string ]: boolean}
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-awscc.amplifygen3Environment.Amplifygen3EnvironmentSourceConfigOutputReference.getBooleanMapAttribute.parameter.terraformAttribute"></a>

- *Type:* string

---

##### `getListAttribute` <a name="getListAttribute" id="@cdktn/provider-awscc.amplifygen3Environment.Amplifygen3EnvironmentSourceConfigOutputReference.getListAttribute"></a>

```typescript
public getListAttribute(terraformAttribute: string): string[]
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-awscc.amplifygen3Environment.Amplifygen3EnvironmentSourceConfigOutputReference.getListAttribute.parameter.terraformAttribute"></a>

- *Type:* string

---

##### `getNumberAttribute` <a name="getNumberAttribute" id="@cdktn/provider-awscc.amplifygen3Environment.Amplifygen3EnvironmentSourceConfigOutputReference.getNumberAttribute"></a>

```typescript
public getNumberAttribute(terraformAttribute: string): number
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-awscc.amplifygen3Environment.Amplifygen3EnvironmentSourceConfigOutputReference.getNumberAttribute.parameter.terraformAttribute"></a>

- *Type:* string

---

##### `getNumberListAttribute` <a name="getNumberListAttribute" id="@cdktn/provider-awscc.amplifygen3Environment.Amplifygen3EnvironmentSourceConfigOutputReference.getNumberListAttribute"></a>

```typescript
public getNumberListAttribute(terraformAttribute: string): number[]
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-awscc.amplifygen3Environment.Amplifygen3EnvironmentSourceConfigOutputReference.getNumberListAttribute.parameter.terraformAttribute"></a>

- *Type:* string

---

##### `getNumberMapAttribute` <a name="getNumberMapAttribute" id="@cdktn/provider-awscc.amplifygen3Environment.Amplifygen3EnvironmentSourceConfigOutputReference.getNumberMapAttribute"></a>

```typescript
public getNumberMapAttribute(terraformAttribute: string): {[ key: string ]: number}
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-awscc.amplifygen3Environment.Amplifygen3EnvironmentSourceConfigOutputReference.getNumberMapAttribute.parameter.terraformAttribute"></a>

- *Type:* string

---

##### `getStringAttribute` <a name="getStringAttribute" id="@cdktn/provider-awscc.amplifygen3Environment.Amplifygen3EnvironmentSourceConfigOutputReference.getStringAttribute"></a>

```typescript
public getStringAttribute(terraformAttribute: string): string
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-awscc.amplifygen3Environment.Amplifygen3EnvironmentSourceConfigOutputReference.getStringAttribute.parameter.terraformAttribute"></a>

- *Type:* string

---

##### `getStringMapAttribute` <a name="getStringMapAttribute" id="@cdktn/provider-awscc.amplifygen3Environment.Amplifygen3EnvironmentSourceConfigOutputReference.getStringMapAttribute"></a>

```typescript
public getStringMapAttribute(terraformAttribute: string): {[ key: string ]: string}
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-awscc.amplifygen3Environment.Amplifygen3EnvironmentSourceConfigOutputReference.getStringMapAttribute.parameter.terraformAttribute"></a>

- *Type:* string

---

##### `interpolationForAttribute` <a name="interpolationForAttribute" id="@cdktn/provider-awscc.amplifygen3Environment.Amplifygen3EnvironmentSourceConfigOutputReference.interpolationForAttribute"></a>

```typescript
public interpolationForAttribute(property: string): IResolvable
```

###### `property`<sup>Required</sup> <a name="property" id="@cdktn/provider-awscc.amplifygen3Environment.Amplifygen3EnvironmentSourceConfigOutputReference.interpolationForAttribute.parameter.property"></a>

- *Type:* string

---

##### `resolve` <a name="resolve" id="@cdktn/provider-awscc.amplifygen3Environment.Amplifygen3EnvironmentSourceConfigOutputReference.resolve"></a>

```typescript
public resolve(_context: IResolveContext): any
```

Produce the Token's value at resolution time.

###### `_context`<sup>Required</sup> <a name="_context" id="@cdktn/provider-awscc.amplifygen3Environment.Amplifygen3EnvironmentSourceConfigOutputReference.resolve.parameter._context"></a>

- *Type:* cdktn.IResolveContext

---

##### `toString` <a name="toString" id="@cdktn/provider-awscc.amplifygen3Environment.Amplifygen3EnvironmentSourceConfigOutputReference.toString"></a>

```typescript
public toString(): string
```

Return a string representation of this resolvable object.

Returns a reversible string representation.

##### `putGitSource` <a name="putGitSource" id="@cdktn/provider-awscc.amplifygen3Environment.Amplifygen3EnvironmentSourceConfigOutputReference.putGitSource"></a>

```typescript
public putGitSource(value: Amplifygen3EnvironmentSourceConfigGitSource): void
```

###### `value`<sup>Required</sup> <a name="value" id="@cdktn/provider-awscc.amplifygen3Environment.Amplifygen3EnvironmentSourceConfigOutputReference.putGitSource.parameter.value"></a>

- *Type:* <a href="#@cdktn/provider-awscc.amplifygen3Environment.Amplifygen3EnvironmentSourceConfigGitSource">Amplifygen3EnvironmentSourceConfigGitSource</a>

---

##### `resetGitSource` <a name="resetGitSource" id="@cdktn/provider-awscc.amplifygen3Environment.Amplifygen3EnvironmentSourceConfigOutputReference.resetGitSource"></a>

```typescript
public resetGitSource(): void
```


#### Properties <a name="Properties" id="Properties"></a>

| **Name** | **Type** | **Description** |
| --- | --- | --- |
| <code><a href="#@cdktn/provider-awscc.amplifygen3Environment.Amplifygen3EnvironmentSourceConfigOutputReference.property.creationStack">creationStack</a></code> | <code>string[]</code> | The creation stack of this resolvable which will be appended to errors thrown during resolution. |
| <code><a href="#@cdktn/provider-awscc.amplifygen3Environment.Amplifygen3EnvironmentSourceConfigOutputReference.property.fqn">fqn</a></code> | <code>string</code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.amplifygen3Environment.Amplifygen3EnvironmentSourceConfigOutputReference.property.gitSource">gitSource</a></code> | <code><a href="#@cdktn/provider-awscc.amplifygen3Environment.Amplifygen3EnvironmentSourceConfigGitSourceOutputReference">Amplifygen3EnvironmentSourceConfigGitSourceOutputReference</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.amplifygen3Environment.Amplifygen3EnvironmentSourceConfigOutputReference.property.gitSourceInput">gitSourceInput</a></code> | <code>cdktn.IResolvable \| <a href="#@cdktn/provider-awscc.amplifygen3Environment.Amplifygen3EnvironmentSourceConfigGitSource">Amplifygen3EnvironmentSourceConfigGitSource</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.amplifygen3Environment.Amplifygen3EnvironmentSourceConfigOutputReference.property.internalValue">internalValue</a></code> | <code>cdktn.IResolvable \| <a href="#@cdktn/provider-awscc.amplifygen3Environment.Amplifygen3EnvironmentSourceConfig">Amplifygen3EnvironmentSourceConfig</a></code> | *No description.* |

---

##### `creationStack`<sup>Required</sup> <a name="creationStack" id="@cdktn/provider-awscc.amplifygen3Environment.Amplifygen3EnvironmentSourceConfigOutputReference.property.creationStack"></a>

```typescript
public readonly creationStack: string[];
```

- *Type:* string[]

The creation stack of this resolvable which will be appended to errors thrown during resolution.

If this returns an empty array the stack will not be attached.

---

##### `fqn`<sup>Required</sup> <a name="fqn" id="@cdktn/provider-awscc.amplifygen3Environment.Amplifygen3EnvironmentSourceConfigOutputReference.property.fqn"></a>

```typescript
public readonly fqn: string;
```

- *Type:* string

---

##### `gitSource`<sup>Required</sup> <a name="gitSource" id="@cdktn/provider-awscc.amplifygen3Environment.Amplifygen3EnvironmentSourceConfigOutputReference.property.gitSource"></a>

```typescript
public readonly gitSource: Amplifygen3EnvironmentSourceConfigGitSourceOutputReference;
```

- *Type:* <a href="#@cdktn/provider-awscc.amplifygen3Environment.Amplifygen3EnvironmentSourceConfigGitSourceOutputReference">Amplifygen3EnvironmentSourceConfigGitSourceOutputReference</a>

---

##### `gitSourceInput`<sup>Optional</sup> <a name="gitSourceInput" id="@cdktn/provider-awscc.amplifygen3Environment.Amplifygen3EnvironmentSourceConfigOutputReference.property.gitSourceInput"></a>

```typescript
public readonly gitSourceInput: IResolvable | Amplifygen3EnvironmentSourceConfigGitSource;
```

- *Type:* cdktn.IResolvable | <a href="#@cdktn/provider-awscc.amplifygen3Environment.Amplifygen3EnvironmentSourceConfigGitSource">Amplifygen3EnvironmentSourceConfigGitSource</a>

---

##### `internalValue`<sup>Optional</sup> <a name="internalValue" id="@cdktn/provider-awscc.amplifygen3Environment.Amplifygen3EnvironmentSourceConfigOutputReference.property.internalValue"></a>

```typescript
public readonly internalValue: IResolvable | Amplifygen3EnvironmentSourceConfig;
```

- *Type:* cdktn.IResolvable | <a href="#@cdktn/provider-awscc.amplifygen3Environment.Amplifygen3EnvironmentSourceConfig">Amplifygen3EnvironmentSourceConfig</a>

---


### Amplifygen3EnvironmentTagsList <a name="Amplifygen3EnvironmentTagsList" id="@cdktn/provider-awscc.amplifygen3Environment.Amplifygen3EnvironmentTagsList"></a>

#### Initializers <a name="Initializers" id="@cdktn/provider-awscc.amplifygen3Environment.Amplifygen3EnvironmentTagsList.Initializer"></a>

```typescript
import { amplifygen3Environment } from '@cdktn/provider-awscc'

new amplifygen3Environment.Amplifygen3EnvironmentTagsList(terraformResource: IInterpolatingParent, terraformAttribute: string, wrapsSet: boolean)
```

| **Name** | **Type** | **Description** |
| --- | --- | --- |
| <code><a href="#@cdktn/provider-awscc.amplifygen3Environment.Amplifygen3EnvironmentTagsList.Initializer.parameter.terraformResource">terraformResource</a></code> | <code>cdktn.IInterpolatingParent</code> | The parent resource. |
| <code><a href="#@cdktn/provider-awscc.amplifygen3Environment.Amplifygen3EnvironmentTagsList.Initializer.parameter.terraformAttribute">terraformAttribute</a></code> | <code>string</code> | The attribute on the parent resource this class is referencing. |
| <code><a href="#@cdktn/provider-awscc.amplifygen3Environment.Amplifygen3EnvironmentTagsList.Initializer.parameter.wrapsSet">wrapsSet</a></code> | <code>boolean</code> | whether the list is wrapping a set (will add tolist() to be able to access an item via an index). |

---

##### `terraformResource`<sup>Required</sup> <a name="terraformResource" id="@cdktn/provider-awscc.amplifygen3Environment.Amplifygen3EnvironmentTagsList.Initializer.parameter.terraformResource"></a>

- *Type:* cdktn.IInterpolatingParent

The parent resource.

---

##### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-awscc.amplifygen3Environment.Amplifygen3EnvironmentTagsList.Initializer.parameter.terraformAttribute"></a>

- *Type:* string

The attribute on the parent resource this class is referencing.

---

##### `wrapsSet`<sup>Required</sup> <a name="wrapsSet" id="@cdktn/provider-awscc.amplifygen3Environment.Amplifygen3EnvironmentTagsList.Initializer.parameter.wrapsSet"></a>

- *Type:* boolean

whether the list is wrapping a set (will add tolist() to be able to access an item via an index).

---

#### Methods <a name="Methods" id="Methods"></a>

| **Name** | **Description** |
| --- | --- |
| <code><a href="#@cdktn/provider-awscc.amplifygen3Environment.Amplifygen3EnvironmentTagsList.allWithMapKey">allWithMapKey</a></code> | Creating an iterator for this complex list. |
| <code><a href="#@cdktn/provider-awscc.amplifygen3Environment.Amplifygen3EnvironmentTagsList.computeFqn">computeFqn</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.amplifygen3Environment.Amplifygen3EnvironmentTagsList.resolve">resolve</a></code> | Produce the Token's value at resolution time. |
| <code><a href="#@cdktn/provider-awscc.amplifygen3Environment.Amplifygen3EnvironmentTagsList.toString">toString</a></code> | Return a string representation of this resolvable object. |
| <code><a href="#@cdktn/provider-awscc.amplifygen3Environment.Amplifygen3EnvironmentTagsList.get">get</a></code> | *No description.* |

---

##### `allWithMapKey` <a name="allWithMapKey" id="@cdktn/provider-awscc.amplifygen3Environment.Amplifygen3EnvironmentTagsList.allWithMapKey"></a>

```typescript
public allWithMapKey(mapKeyAttributeName: string): DynamicListTerraformIterator
```

Creating an iterator for this complex list.

The list will be converted into a map with the mapKeyAttributeName as the key.

###### `mapKeyAttributeName`<sup>Required</sup> <a name="mapKeyAttributeName" id="@cdktn/provider-awscc.amplifygen3Environment.Amplifygen3EnvironmentTagsList.allWithMapKey.parameter.mapKeyAttributeName"></a>

- *Type:* string

---

##### `computeFqn` <a name="computeFqn" id="@cdktn/provider-awscc.amplifygen3Environment.Amplifygen3EnvironmentTagsList.computeFqn"></a>

```typescript
public computeFqn(): string
```

##### `resolve` <a name="resolve" id="@cdktn/provider-awscc.amplifygen3Environment.Amplifygen3EnvironmentTagsList.resolve"></a>

```typescript
public resolve(_context: IResolveContext): any
```

Produce the Token's value at resolution time.

###### `_context`<sup>Required</sup> <a name="_context" id="@cdktn/provider-awscc.amplifygen3Environment.Amplifygen3EnvironmentTagsList.resolve.parameter._context"></a>

- *Type:* cdktn.IResolveContext

---

##### `toString` <a name="toString" id="@cdktn/provider-awscc.amplifygen3Environment.Amplifygen3EnvironmentTagsList.toString"></a>

```typescript
public toString(): string
```

Return a string representation of this resolvable object.

Returns a reversible string representation.

##### `get` <a name="get" id="@cdktn/provider-awscc.amplifygen3Environment.Amplifygen3EnvironmentTagsList.get"></a>

```typescript
public get(index: number): Amplifygen3EnvironmentTagsOutputReference
```

###### `index`<sup>Required</sup> <a name="index" id="@cdktn/provider-awscc.amplifygen3Environment.Amplifygen3EnvironmentTagsList.get.parameter.index"></a>

- *Type:* number

the index of the item to return.

---


#### Properties <a name="Properties" id="Properties"></a>

| **Name** | **Type** | **Description** |
| --- | --- | --- |
| <code><a href="#@cdktn/provider-awscc.amplifygen3Environment.Amplifygen3EnvironmentTagsList.property.creationStack">creationStack</a></code> | <code>string[]</code> | The creation stack of this resolvable which will be appended to errors thrown during resolution. |
| <code><a href="#@cdktn/provider-awscc.amplifygen3Environment.Amplifygen3EnvironmentTagsList.property.fqn">fqn</a></code> | <code>string</code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.amplifygen3Environment.Amplifygen3EnvironmentTagsList.property.internalValue">internalValue</a></code> | <code>cdktn.IResolvable \| <a href="#@cdktn/provider-awscc.amplifygen3Environment.Amplifygen3EnvironmentTags">Amplifygen3EnvironmentTags</a>[]</code> | *No description.* |

---

##### `creationStack`<sup>Required</sup> <a name="creationStack" id="@cdktn/provider-awscc.amplifygen3Environment.Amplifygen3EnvironmentTagsList.property.creationStack"></a>

```typescript
public readonly creationStack: string[];
```

- *Type:* string[]

The creation stack of this resolvable which will be appended to errors thrown during resolution.

If this returns an empty array the stack will not be attached.

---

##### `fqn`<sup>Required</sup> <a name="fqn" id="@cdktn/provider-awscc.amplifygen3Environment.Amplifygen3EnvironmentTagsList.property.fqn"></a>

```typescript
public readonly fqn: string;
```

- *Type:* string

---

##### `internalValue`<sup>Optional</sup> <a name="internalValue" id="@cdktn/provider-awscc.amplifygen3Environment.Amplifygen3EnvironmentTagsList.property.internalValue"></a>

```typescript
public readonly internalValue: IResolvable | Amplifygen3EnvironmentTags[];
```

- *Type:* cdktn.IResolvable | <a href="#@cdktn/provider-awscc.amplifygen3Environment.Amplifygen3EnvironmentTags">Amplifygen3EnvironmentTags</a>[]

---


### Amplifygen3EnvironmentTagsOutputReference <a name="Amplifygen3EnvironmentTagsOutputReference" id="@cdktn/provider-awscc.amplifygen3Environment.Amplifygen3EnvironmentTagsOutputReference"></a>

#### Initializers <a name="Initializers" id="@cdktn/provider-awscc.amplifygen3Environment.Amplifygen3EnvironmentTagsOutputReference.Initializer"></a>

```typescript
import { amplifygen3Environment } from '@cdktn/provider-awscc'

new amplifygen3Environment.Amplifygen3EnvironmentTagsOutputReference(terraformResource: IInterpolatingParent, terraformAttribute: string, complexObjectIndex: number, complexObjectIsFromSet: boolean)
```

| **Name** | **Type** | **Description** |
| --- | --- | --- |
| <code><a href="#@cdktn/provider-awscc.amplifygen3Environment.Amplifygen3EnvironmentTagsOutputReference.Initializer.parameter.terraformResource">terraformResource</a></code> | <code>cdktn.IInterpolatingParent</code> | The parent resource. |
| <code><a href="#@cdktn/provider-awscc.amplifygen3Environment.Amplifygen3EnvironmentTagsOutputReference.Initializer.parameter.terraformAttribute">terraformAttribute</a></code> | <code>string</code> | The attribute on the parent resource this class is referencing. |
| <code><a href="#@cdktn/provider-awscc.amplifygen3Environment.Amplifygen3EnvironmentTagsOutputReference.Initializer.parameter.complexObjectIndex">complexObjectIndex</a></code> | <code>number</code> | the index of this item in the list. |
| <code><a href="#@cdktn/provider-awscc.amplifygen3Environment.Amplifygen3EnvironmentTagsOutputReference.Initializer.parameter.complexObjectIsFromSet">complexObjectIsFromSet</a></code> | <code>boolean</code> | whether the list is wrapping a set (will add tolist() to be able to access an item via an index). |

---

##### `terraformResource`<sup>Required</sup> <a name="terraformResource" id="@cdktn/provider-awscc.amplifygen3Environment.Amplifygen3EnvironmentTagsOutputReference.Initializer.parameter.terraformResource"></a>

- *Type:* cdktn.IInterpolatingParent

The parent resource.

---

##### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-awscc.amplifygen3Environment.Amplifygen3EnvironmentTagsOutputReference.Initializer.parameter.terraformAttribute"></a>

- *Type:* string

The attribute on the parent resource this class is referencing.

---

##### `complexObjectIndex`<sup>Required</sup> <a name="complexObjectIndex" id="@cdktn/provider-awscc.amplifygen3Environment.Amplifygen3EnvironmentTagsOutputReference.Initializer.parameter.complexObjectIndex"></a>

- *Type:* number

the index of this item in the list.

---

##### `complexObjectIsFromSet`<sup>Required</sup> <a name="complexObjectIsFromSet" id="@cdktn/provider-awscc.amplifygen3Environment.Amplifygen3EnvironmentTagsOutputReference.Initializer.parameter.complexObjectIsFromSet"></a>

- *Type:* boolean

whether the list is wrapping a set (will add tolist() to be able to access an item via an index).

---

#### Methods <a name="Methods" id="Methods"></a>

| **Name** | **Description** |
| --- | --- |
| <code><a href="#@cdktn/provider-awscc.amplifygen3Environment.Amplifygen3EnvironmentTagsOutputReference.computeFqn">computeFqn</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.amplifygen3Environment.Amplifygen3EnvironmentTagsOutputReference.getAnyMapAttribute">getAnyMapAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.amplifygen3Environment.Amplifygen3EnvironmentTagsOutputReference.getBooleanAttribute">getBooleanAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.amplifygen3Environment.Amplifygen3EnvironmentTagsOutputReference.getBooleanMapAttribute">getBooleanMapAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.amplifygen3Environment.Amplifygen3EnvironmentTagsOutputReference.getListAttribute">getListAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.amplifygen3Environment.Amplifygen3EnvironmentTagsOutputReference.getNumberAttribute">getNumberAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.amplifygen3Environment.Amplifygen3EnvironmentTagsOutputReference.getNumberListAttribute">getNumberListAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.amplifygen3Environment.Amplifygen3EnvironmentTagsOutputReference.getNumberMapAttribute">getNumberMapAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.amplifygen3Environment.Amplifygen3EnvironmentTagsOutputReference.getStringAttribute">getStringAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.amplifygen3Environment.Amplifygen3EnvironmentTagsOutputReference.getStringMapAttribute">getStringMapAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.amplifygen3Environment.Amplifygen3EnvironmentTagsOutputReference.interpolationForAttribute">interpolationForAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.amplifygen3Environment.Amplifygen3EnvironmentTagsOutputReference.resolve">resolve</a></code> | Produce the Token's value at resolution time. |
| <code><a href="#@cdktn/provider-awscc.amplifygen3Environment.Amplifygen3EnvironmentTagsOutputReference.toString">toString</a></code> | Return a string representation of this resolvable object. |
| <code><a href="#@cdktn/provider-awscc.amplifygen3Environment.Amplifygen3EnvironmentTagsOutputReference.resetKey">resetKey</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.amplifygen3Environment.Amplifygen3EnvironmentTagsOutputReference.resetValue">resetValue</a></code> | *No description.* |

---

##### `computeFqn` <a name="computeFqn" id="@cdktn/provider-awscc.amplifygen3Environment.Amplifygen3EnvironmentTagsOutputReference.computeFqn"></a>

```typescript
public computeFqn(): string
```

##### `getAnyMapAttribute` <a name="getAnyMapAttribute" id="@cdktn/provider-awscc.amplifygen3Environment.Amplifygen3EnvironmentTagsOutputReference.getAnyMapAttribute"></a>

```typescript
public getAnyMapAttribute(terraformAttribute: string): {[ key: string ]: any}
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-awscc.amplifygen3Environment.Amplifygen3EnvironmentTagsOutputReference.getAnyMapAttribute.parameter.terraformAttribute"></a>

- *Type:* string

---

##### `getBooleanAttribute` <a name="getBooleanAttribute" id="@cdktn/provider-awscc.amplifygen3Environment.Amplifygen3EnvironmentTagsOutputReference.getBooleanAttribute"></a>

```typescript
public getBooleanAttribute(terraformAttribute: string): IResolvable
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-awscc.amplifygen3Environment.Amplifygen3EnvironmentTagsOutputReference.getBooleanAttribute.parameter.terraformAttribute"></a>

- *Type:* string

---

##### `getBooleanMapAttribute` <a name="getBooleanMapAttribute" id="@cdktn/provider-awscc.amplifygen3Environment.Amplifygen3EnvironmentTagsOutputReference.getBooleanMapAttribute"></a>

```typescript
public getBooleanMapAttribute(terraformAttribute: string): {[ key: string ]: boolean}
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-awscc.amplifygen3Environment.Amplifygen3EnvironmentTagsOutputReference.getBooleanMapAttribute.parameter.terraformAttribute"></a>

- *Type:* string

---

##### `getListAttribute` <a name="getListAttribute" id="@cdktn/provider-awscc.amplifygen3Environment.Amplifygen3EnvironmentTagsOutputReference.getListAttribute"></a>

```typescript
public getListAttribute(terraformAttribute: string): string[]
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-awscc.amplifygen3Environment.Amplifygen3EnvironmentTagsOutputReference.getListAttribute.parameter.terraformAttribute"></a>

- *Type:* string

---

##### `getNumberAttribute` <a name="getNumberAttribute" id="@cdktn/provider-awscc.amplifygen3Environment.Amplifygen3EnvironmentTagsOutputReference.getNumberAttribute"></a>

```typescript
public getNumberAttribute(terraformAttribute: string): number
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-awscc.amplifygen3Environment.Amplifygen3EnvironmentTagsOutputReference.getNumberAttribute.parameter.terraformAttribute"></a>

- *Type:* string

---

##### `getNumberListAttribute` <a name="getNumberListAttribute" id="@cdktn/provider-awscc.amplifygen3Environment.Amplifygen3EnvironmentTagsOutputReference.getNumberListAttribute"></a>

```typescript
public getNumberListAttribute(terraformAttribute: string): number[]
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-awscc.amplifygen3Environment.Amplifygen3EnvironmentTagsOutputReference.getNumberListAttribute.parameter.terraformAttribute"></a>

- *Type:* string

---

##### `getNumberMapAttribute` <a name="getNumberMapAttribute" id="@cdktn/provider-awscc.amplifygen3Environment.Amplifygen3EnvironmentTagsOutputReference.getNumberMapAttribute"></a>

```typescript
public getNumberMapAttribute(terraformAttribute: string): {[ key: string ]: number}
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-awscc.amplifygen3Environment.Amplifygen3EnvironmentTagsOutputReference.getNumberMapAttribute.parameter.terraformAttribute"></a>

- *Type:* string

---

##### `getStringAttribute` <a name="getStringAttribute" id="@cdktn/provider-awscc.amplifygen3Environment.Amplifygen3EnvironmentTagsOutputReference.getStringAttribute"></a>

```typescript
public getStringAttribute(terraformAttribute: string): string
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-awscc.amplifygen3Environment.Amplifygen3EnvironmentTagsOutputReference.getStringAttribute.parameter.terraformAttribute"></a>

- *Type:* string

---

##### `getStringMapAttribute` <a name="getStringMapAttribute" id="@cdktn/provider-awscc.amplifygen3Environment.Amplifygen3EnvironmentTagsOutputReference.getStringMapAttribute"></a>

```typescript
public getStringMapAttribute(terraformAttribute: string): {[ key: string ]: string}
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-awscc.amplifygen3Environment.Amplifygen3EnvironmentTagsOutputReference.getStringMapAttribute.parameter.terraformAttribute"></a>

- *Type:* string

---

##### `interpolationForAttribute` <a name="interpolationForAttribute" id="@cdktn/provider-awscc.amplifygen3Environment.Amplifygen3EnvironmentTagsOutputReference.interpolationForAttribute"></a>

```typescript
public interpolationForAttribute(property: string): IResolvable
```

###### `property`<sup>Required</sup> <a name="property" id="@cdktn/provider-awscc.amplifygen3Environment.Amplifygen3EnvironmentTagsOutputReference.interpolationForAttribute.parameter.property"></a>

- *Type:* string

---

##### `resolve` <a name="resolve" id="@cdktn/provider-awscc.amplifygen3Environment.Amplifygen3EnvironmentTagsOutputReference.resolve"></a>

```typescript
public resolve(_context: IResolveContext): any
```

Produce the Token's value at resolution time.

###### `_context`<sup>Required</sup> <a name="_context" id="@cdktn/provider-awscc.amplifygen3Environment.Amplifygen3EnvironmentTagsOutputReference.resolve.parameter._context"></a>

- *Type:* cdktn.IResolveContext

---

##### `toString` <a name="toString" id="@cdktn/provider-awscc.amplifygen3Environment.Amplifygen3EnvironmentTagsOutputReference.toString"></a>

```typescript
public toString(): string
```

Return a string representation of this resolvable object.

Returns a reversible string representation.

##### `resetKey` <a name="resetKey" id="@cdktn/provider-awscc.amplifygen3Environment.Amplifygen3EnvironmentTagsOutputReference.resetKey"></a>

```typescript
public resetKey(): void
```

##### `resetValue` <a name="resetValue" id="@cdktn/provider-awscc.amplifygen3Environment.Amplifygen3EnvironmentTagsOutputReference.resetValue"></a>

```typescript
public resetValue(): void
```


#### Properties <a name="Properties" id="Properties"></a>

| **Name** | **Type** | **Description** |
| --- | --- | --- |
| <code><a href="#@cdktn/provider-awscc.amplifygen3Environment.Amplifygen3EnvironmentTagsOutputReference.property.creationStack">creationStack</a></code> | <code>string[]</code> | The creation stack of this resolvable which will be appended to errors thrown during resolution. |
| <code><a href="#@cdktn/provider-awscc.amplifygen3Environment.Amplifygen3EnvironmentTagsOutputReference.property.fqn">fqn</a></code> | <code>string</code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.amplifygen3Environment.Amplifygen3EnvironmentTagsOutputReference.property.keyInput">keyInput</a></code> | <code>string</code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.amplifygen3Environment.Amplifygen3EnvironmentTagsOutputReference.property.valueInput">valueInput</a></code> | <code>string</code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.amplifygen3Environment.Amplifygen3EnvironmentTagsOutputReference.property.key">key</a></code> | <code>string</code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.amplifygen3Environment.Amplifygen3EnvironmentTagsOutputReference.property.value">value</a></code> | <code>string</code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.amplifygen3Environment.Amplifygen3EnvironmentTagsOutputReference.property.internalValue">internalValue</a></code> | <code>cdktn.IResolvable \| <a href="#@cdktn/provider-awscc.amplifygen3Environment.Amplifygen3EnvironmentTags">Amplifygen3EnvironmentTags</a></code> | *No description.* |

---

##### `creationStack`<sup>Required</sup> <a name="creationStack" id="@cdktn/provider-awscc.amplifygen3Environment.Amplifygen3EnvironmentTagsOutputReference.property.creationStack"></a>

```typescript
public readonly creationStack: string[];
```

- *Type:* string[]

The creation stack of this resolvable which will be appended to errors thrown during resolution.

If this returns an empty array the stack will not be attached.

---

##### `fqn`<sup>Required</sup> <a name="fqn" id="@cdktn/provider-awscc.amplifygen3Environment.Amplifygen3EnvironmentTagsOutputReference.property.fqn"></a>

```typescript
public readonly fqn: string;
```

- *Type:* string

---

##### `keyInput`<sup>Optional</sup> <a name="keyInput" id="@cdktn/provider-awscc.amplifygen3Environment.Amplifygen3EnvironmentTagsOutputReference.property.keyInput"></a>

```typescript
public readonly keyInput: string;
```

- *Type:* string

---

##### `valueInput`<sup>Optional</sup> <a name="valueInput" id="@cdktn/provider-awscc.amplifygen3Environment.Amplifygen3EnvironmentTagsOutputReference.property.valueInput"></a>

```typescript
public readonly valueInput: string;
```

- *Type:* string

---

##### `key`<sup>Required</sup> <a name="key" id="@cdktn/provider-awscc.amplifygen3Environment.Amplifygen3EnvironmentTagsOutputReference.property.key"></a>

```typescript
public readonly key: string;
```

- *Type:* string

---

##### `value`<sup>Required</sup> <a name="value" id="@cdktn/provider-awscc.amplifygen3Environment.Amplifygen3EnvironmentTagsOutputReference.property.value"></a>

```typescript
public readonly value: string;
```

- *Type:* string

---

##### `internalValue`<sup>Optional</sup> <a name="internalValue" id="@cdktn/provider-awscc.amplifygen3Environment.Amplifygen3EnvironmentTagsOutputReference.property.internalValue"></a>

```typescript
public readonly internalValue: IResolvable | Amplifygen3EnvironmentTags;
```

- *Type:* cdktn.IResolvable | <a href="#@cdktn/provider-awscc.amplifygen3Environment.Amplifygen3EnvironmentTags">Amplifygen3EnvironmentTags</a>

---


### Amplifygen3EnvironmentWafLogConfigsCloudwatchLogsConfigOutputReference <a name="Amplifygen3EnvironmentWafLogConfigsCloudwatchLogsConfigOutputReference" id="@cdktn/provider-awscc.amplifygen3Environment.Amplifygen3EnvironmentWafLogConfigsCloudwatchLogsConfigOutputReference"></a>

#### Initializers <a name="Initializers" id="@cdktn/provider-awscc.amplifygen3Environment.Amplifygen3EnvironmentWafLogConfigsCloudwatchLogsConfigOutputReference.Initializer"></a>

```typescript
import { amplifygen3Environment } from '@cdktn/provider-awscc'

new amplifygen3Environment.Amplifygen3EnvironmentWafLogConfigsCloudwatchLogsConfigOutputReference(terraformResource: IInterpolatingParent, terraformAttribute: string)
```

| **Name** | **Type** | **Description** |
| --- | --- | --- |
| <code><a href="#@cdktn/provider-awscc.amplifygen3Environment.Amplifygen3EnvironmentWafLogConfigsCloudwatchLogsConfigOutputReference.Initializer.parameter.terraformResource">terraformResource</a></code> | <code>cdktn.IInterpolatingParent</code> | The parent resource. |
| <code><a href="#@cdktn/provider-awscc.amplifygen3Environment.Amplifygen3EnvironmentWafLogConfigsCloudwatchLogsConfigOutputReference.Initializer.parameter.terraformAttribute">terraformAttribute</a></code> | <code>string</code> | The attribute on the parent resource this class is referencing. |

---

##### `terraformResource`<sup>Required</sup> <a name="terraformResource" id="@cdktn/provider-awscc.amplifygen3Environment.Amplifygen3EnvironmentWafLogConfigsCloudwatchLogsConfigOutputReference.Initializer.parameter.terraformResource"></a>

- *Type:* cdktn.IInterpolatingParent

The parent resource.

---

##### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-awscc.amplifygen3Environment.Amplifygen3EnvironmentWafLogConfigsCloudwatchLogsConfigOutputReference.Initializer.parameter.terraformAttribute"></a>

- *Type:* string

The attribute on the parent resource this class is referencing.

---

#### Methods <a name="Methods" id="Methods"></a>

| **Name** | **Description** |
| --- | --- |
| <code><a href="#@cdktn/provider-awscc.amplifygen3Environment.Amplifygen3EnvironmentWafLogConfigsCloudwatchLogsConfigOutputReference.computeFqn">computeFqn</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.amplifygen3Environment.Amplifygen3EnvironmentWafLogConfigsCloudwatchLogsConfigOutputReference.getAnyMapAttribute">getAnyMapAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.amplifygen3Environment.Amplifygen3EnvironmentWafLogConfigsCloudwatchLogsConfigOutputReference.getBooleanAttribute">getBooleanAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.amplifygen3Environment.Amplifygen3EnvironmentWafLogConfigsCloudwatchLogsConfigOutputReference.getBooleanMapAttribute">getBooleanMapAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.amplifygen3Environment.Amplifygen3EnvironmentWafLogConfigsCloudwatchLogsConfigOutputReference.getListAttribute">getListAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.amplifygen3Environment.Amplifygen3EnvironmentWafLogConfigsCloudwatchLogsConfigOutputReference.getNumberAttribute">getNumberAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.amplifygen3Environment.Amplifygen3EnvironmentWafLogConfigsCloudwatchLogsConfigOutputReference.getNumberListAttribute">getNumberListAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.amplifygen3Environment.Amplifygen3EnvironmentWafLogConfigsCloudwatchLogsConfigOutputReference.getNumberMapAttribute">getNumberMapAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.amplifygen3Environment.Amplifygen3EnvironmentWafLogConfigsCloudwatchLogsConfigOutputReference.getStringAttribute">getStringAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.amplifygen3Environment.Amplifygen3EnvironmentWafLogConfigsCloudwatchLogsConfigOutputReference.getStringMapAttribute">getStringMapAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.amplifygen3Environment.Amplifygen3EnvironmentWafLogConfigsCloudwatchLogsConfigOutputReference.interpolationForAttribute">interpolationForAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.amplifygen3Environment.Amplifygen3EnvironmentWafLogConfigsCloudwatchLogsConfigOutputReference.resolve">resolve</a></code> | Produce the Token's value at resolution time. |
| <code><a href="#@cdktn/provider-awscc.amplifygen3Environment.Amplifygen3EnvironmentWafLogConfigsCloudwatchLogsConfigOutputReference.toString">toString</a></code> | Return a string representation of this resolvable object. |
| <code><a href="#@cdktn/provider-awscc.amplifygen3Environment.Amplifygen3EnvironmentWafLogConfigsCloudwatchLogsConfigOutputReference.resetLogGroupArn">resetLogGroupArn</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.amplifygen3Environment.Amplifygen3EnvironmentWafLogConfigsCloudwatchLogsConfigOutputReference.resetSamplingRate">resetSamplingRate</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.amplifygen3Environment.Amplifygen3EnvironmentWafLogConfigsCloudwatchLogsConfigOutputReference.resetScope">resetScope</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.amplifygen3Environment.Amplifygen3EnvironmentWafLogConfigsCloudwatchLogsConfigOutputReference.resetStatus">resetStatus</a></code> | *No description.* |

---

##### `computeFqn` <a name="computeFqn" id="@cdktn/provider-awscc.amplifygen3Environment.Amplifygen3EnvironmentWafLogConfigsCloudwatchLogsConfigOutputReference.computeFqn"></a>

```typescript
public computeFqn(): string
```

##### `getAnyMapAttribute` <a name="getAnyMapAttribute" id="@cdktn/provider-awscc.amplifygen3Environment.Amplifygen3EnvironmentWafLogConfigsCloudwatchLogsConfigOutputReference.getAnyMapAttribute"></a>

```typescript
public getAnyMapAttribute(terraformAttribute: string): {[ key: string ]: any}
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-awscc.amplifygen3Environment.Amplifygen3EnvironmentWafLogConfigsCloudwatchLogsConfigOutputReference.getAnyMapAttribute.parameter.terraformAttribute"></a>

- *Type:* string

---

##### `getBooleanAttribute` <a name="getBooleanAttribute" id="@cdktn/provider-awscc.amplifygen3Environment.Amplifygen3EnvironmentWafLogConfigsCloudwatchLogsConfigOutputReference.getBooleanAttribute"></a>

```typescript
public getBooleanAttribute(terraformAttribute: string): IResolvable
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-awscc.amplifygen3Environment.Amplifygen3EnvironmentWafLogConfigsCloudwatchLogsConfigOutputReference.getBooleanAttribute.parameter.terraformAttribute"></a>

- *Type:* string

---

##### `getBooleanMapAttribute` <a name="getBooleanMapAttribute" id="@cdktn/provider-awscc.amplifygen3Environment.Amplifygen3EnvironmentWafLogConfigsCloudwatchLogsConfigOutputReference.getBooleanMapAttribute"></a>

```typescript
public getBooleanMapAttribute(terraformAttribute: string): {[ key: string ]: boolean}
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-awscc.amplifygen3Environment.Amplifygen3EnvironmentWafLogConfigsCloudwatchLogsConfigOutputReference.getBooleanMapAttribute.parameter.terraformAttribute"></a>

- *Type:* string

---

##### `getListAttribute` <a name="getListAttribute" id="@cdktn/provider-awscc.amplifygen3Environment.Amplifygen3EnvironmentWafLogConfigsCloudwatchLogsConfigOutputReference.getListAttribute"></a>

```typescript
public getListAttribute(terraformAttribute: string): string[]
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-awscc.amplifygen3Environment.Amplifygen3EnvironmentWafLogConfigsCloudwatchLogsConfigOutputReference.getListAttribute.parameter.terraformAttribute"></a>

- *Type:* string

---

##### `getNumberAttribute` <a name="getNumberAttribute" id="@cdktn/provider-awscc.amplifygen3Environment.Amplifygen3EnvironmentWafLogConfigsCloudwatchLogsConfigOutputReference.getNumberAttribute"></a>

```typescript
public getNumberAttribute(terraformAttribute: string): number
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-awscc.amplifygen3Environment.Amplifygen3EnvironmentWafLogConfigsCloudwatchLogsConfigOutputReference.getNumberAttribute.parameter.terraformAttribute"></a>

- *Type:* string

---

##### `getNumberListAttribute` <a name="getNumberListAttribute" id="@cdktn/provider-awscc.amplifygen3Environment.Amplifygen3EnvironmentWafLogConfigsCloudwatchLogsConfigOutputReference.getNumberListAttribute"></a>

```typescript
public getNumberListAttribute(terraformAttribute: string): number[]
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-awscc.amplifygen3Environment.Amplifygen3EnvironmentWafLogConfigsCloudwatchLogsConfigOutputReference.getNumberListAttribute.parameter.terraformAttribute"></a>

- *Type:* string

---

##### `getNumberMapAttribute` <a name="getNumberMapAttribute" id="@cdktn/provider-awscc.amplifygen3Environment.Amplifygen3EnvironmentWafLogConfigsCloudwatchLogsConfigOutputReference.getNumberMapAttribute"></a>

```typescript
public getNumberMapAttribute(terraformAttribute: string): {[ key: string ]: number}
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-awscc.amplifygen3Environment.Amplifygen3EnvironmentWafLogConfigsCloudwatchLogsConfigOutputReference.getNumberMapAttribute.parameter.terraformAttribute"></a>

- *Type:* string

---

##### `getStringAttribute` <a name="getStringAttribute" id="@cdktn/provider-awscc.amplifygen3Environment.Amplifygen3EnvironmentWafLogConfigsCloudwatchLogsConfigOutputReference.getStringAttribute"></a>

```typescript
public getStringAttribute(terraformAttribute: string): string
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-awscc.amplifygen3Environment.Amplifygen3EnvironmentWafLogConfigsCloudwatchLogsConfigOutputReference.getStringAttribute.parameter.terraformAttribute"></a>

- *Type:* string

---

##### `getStringMapAttribute` <a name="getStringMapAttribute" id="@cdktn/provider-awscc.amplifygen3Environment.Amplifygen3EnvironmentWafLogConfigsCloudwatchLogsConfigOutputReference.getStringMapAttribute"></a>

```typescript
public getStringMapAttribute(terraformAttribute: string): {[ key: string ]: string}
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-awscc.amplifygen3Environment.Amplifygen3EnvironmentWafLogConfigsCloudwatchLogsConfigOutputReference.getStringMapAttribute.parameter.terraformAttribute"></a>

- *Type:* string

---

##### `interpolationForAttribute` <a name="interpolationForAttribute" id="@cdktn/provider-awscc.amplifygen3Environment.Amplifygen3EnvironmentWafLogConfigsCloudwatchLogsConfigOutputReference.interpolationForAttribute"></a>

```typescript
public interpolationForAttribute(property: string): IResolvable
```

###### `property`<sup>Required</sup> <a name="property" id="@cdktn/provider-awscc.amplifygen3Environment.Amplifygen3EnvironmentWafLogConfigsCloudwatchLogsConfigOutputReference.interpolationForAttribute.parameter.property"></a>

- *Type:* string

---

##### `resolve` <a name="resolve" id="@cdktn/provider-awscc.amplifygen3Environment.Amplifygen3EnvironmentWafLogConfigsCloudwatchLogsConfigOutputReference.resolve"></a>

```typescript
public resolve(_context: IResolveContext): any
```

Produce the Token's value at resolution time.

###### `_context`<sup>Required</sup> <a name="_context" id="@cdktn/provider-awscc.amplifygen3Environment.Amplifygen3EnvironmentWafLogConfigsCloudwatchLogsConfigOutputReference.resolve.parameter._context"></a>

- *Type:* cdktn.IResolveContext

---

##### `toString` <a name="toString" id="@cdktn/provider-awscc.amplifygen3Environment.Amplifygen3EnvironmentWafLogConfigsCloudwatchLogsConfigOutputReference.toString"></a>

```typescript
public toString(): string
```

Return a string representation of this resolvable object.

Returns a reversible string representation.

##### `resetLogGroupArn` <a name="resetLogGroupArn" id="@cdktn/provider-awscc.amplifygen3Environment.Amplifygen3EnvironmentWafLogConfigsCloudwatchLogsConfigOutputReference.resetLogGroupArn"></a>

```typescript
public resetLogGroupArn(): void
```

##### `resetSamplingRate` <a name="resetSamplingRate" id="@cdktn/provider-awscc.amplifygen3Environment.Amplifygen3EnvironmentWafLogConfigsCloudwatchLogsConfigOutputReference.resetSamplingRate"></a>

```typescript
public resetSamplingRate(): void
```

##### `resetScope` <a name="resetScope" id="@cdktn/provider-awscc.amplifygen3Environment.Amplifygen3EnvironmentWafLogConfigsCloudwatchLogsConfigOutputReference.resetScope"></a>

```typescript
public resetScope(): void
```

##### `resetStatus` <a name="resetStatus" id="@cdktn/provider-awscc.amplifygen3Environment.Amplifygen3EnvironmentWafLogConfigsCloudwatchLogsConfigOutputReference.resetStatus"></a>

```typescript
public resetStatus(): void
```


#### Properties <a name="Properties" id="Properties"></a>

| **Name** | **Type** | **Description** |
| --- | --- | --- |
| <code><a href="#@cdktn/provider-awscc.amplifygen3Environment.Amplifygen3EnvironmentWafLogConfigsCloudwatchLogsConfigOutputReference.property.creationStack">creationStack</a></code> | <code>string[]</code> | The creation stack of this resolvable which will be appended to errors thrown during resolution. |
| <code><a href="#@cdktn/provider-awscc.amplifygen3Environment.Amplifygen3EnvironmentWafLogConfigsCloudwatchLogsConfigOutputReference.property.fqn">fqn</a></code> | <code>string</code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.amplifygen3Environment.Amplifygen3EnvironmentWafLogConfigsCloudwatchLogsConfigOutputReference.property.logGroupArnInput">logGroupArnInput</a></code> | <code>string</code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.amplifygen3Environment.Amplifygen3EnvironmentWafLogConfigsCloudwatchLogsConfigOutputReference.property.samplingRateInput">samplingRateInput</a></code> | <code>number</code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.amplifygen3Environment.Amplifygen3EnvironmentWafLogConfigsCloudwatchLogsConfigOutputReference.property.scopeInput">scopeInput</a></code> | <code>string</code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.amplifygen3Environment.Amplifygen3EnvironmentWafLogConfigsCloudwatchLogsConfigOutputReference.property.statusInput">statusInput</a></code> | <code>string</code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.amplifygen3Environment.Amplifygen3EnvironmentWafLogConfigsCloudwatchLogsConfigOutputReference.property.logGroupArn">logGroupArn</a></code> | <code>string</code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.amplifygen3Environment.Amplifygen3EnvironmentWafLogConfigsCloudwatchLogsConfigOutputReference.property.samplingRate">samplingRate</a></code> | <code>number</code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.amplifygen3Environment.Amplifygen3EnvironmentWafLogConfigsCloudwatchLogsConfigOutputReference.property.scope">scope</a></code> | <code>string</code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.amplifygen3Environment.Amplifygen3EnvironmentWafLogConfigsCloudwatchLogsConfigOutputReference.property.status">status</a></code> | <code>string</code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.amplifygen3Environment.Amplifygen3EnvironmentWafLogConfigsCloudwatchLogsConfigOutputReference.property.internalValue">internalValue</a></code> | <code>cdktn.IResolvable \| <a href="#@cdktn/provider-awscc.amplifygen3Environment.Amplifygen3EnvironmentWafLogConfigsCloudwatchLogsConfig">Amplifygen3EnvironmentWafLogConfigsCloudwatchLogsConfig</a></code> | *No description.* |

---

##### `creationStack`<sup>Required</sup> <a name="creationStack" id="@cdktn/provider-awscc.amplifygen3Environment.Amplifygen3EnvironmentWafLogConfigsCloudwatchLogsConfigOutputReference.property.creationStack"></a>

```typescript
public readonly creationStack: string[];
```

- *Type:* string[]

The creation stack of this resolvable which will be appended to errors thrown during resolution.

If this returns an empty array the stack will not be attached.

---

##### `fqn`<sup>Required</sup> <a name="fqn" id="@cdktn/provider-awscc.amplifygen3Environment.Amplifygen3EnvironmentWafLogConfigsCloudwatchLogsConfigOutputReference.property.fqn"></a>

```typescript
public readonly fqn: string;
```

- *Type:* string

---

##### `logGroupArnInput`<sup>Optional</sup> <a name="logGroupArnInput" id="@cdktn/provider-awscc.amplifygen3Environment.Amplifygen3EnvironmentWafLogConfigsCloudwatchLogsConfigOutputReference.property.logGroupArnInput"></a>

```typescript
public readonly logGroupArnInput: string;
```

- *Type:* string

---

##### `samplingRateInput`<sup>Optional</sup> <a name="samplingRateInput" id="@cdktn/provider-awscc.amplifygen3Environment.Amplifygen3EnvironmentWafLogConfigsCloudwatchLogsConfigOutputReference.property.samplingRateInput"></a>

```typescript
public readonly samplingRateInput: number;
```

- *Type:* number

---

##### `scopeInput`<sup>Optional</sup> <a name="scopeInput" id="@cdktn/provider-awscc.amplifygen3Environment.Amplifygen3EnvironmentWafLogConfigsCloudwatchLogsConfigOutputReference.property.scopeInput"></a>

```typescript
public readonly scopeInput: string;
```

- *Type:* string

---

##### `statusInput`<sup>Optional</sup> <a name="statusInput" id="@cdktn/provider-awscc.amplifygen3Environment.Amplifygen3EnvironmentWafLogConfigsCloudwatchLogsConfigOutputReference.property.statusInput"></a>

```typescript
public readonly statusInput: string;
```

- *Type:* string

---

##### `logGroupArn`<sup>Required</sup> <a name="logGroupArn" id="@cdktn/provider-awscc.amplifygen3Environment.Amplifygen3EnvironmentWafLogConfigsCloudwatchLogsConfigOutputReference.property.logGroupArn"></a>

```typescript
public readonly logGroupArn: string;
```

- *Type:* string

---

##### `samplingRate`<sup>Required</sup> <a name="samplingRate" id="@cdktn/provider-awscc.amplifygen3Environment.Amplifygen3EnvironmentWafLogConfigsCloudwatchLogsConfigOutputReference.property.samplingRate"></a>

```typescript
public readonly samplingRate: number;
```

- *Type:* number

---

##### `scope`<sup>Required</sup> <a name="scope" id="@cdktn/provider-awscc.amplifygen3Environment.Amplifygen3EnvironmentWafLogConfigsCloudwatchLogsConfigOutputReference.property.scope"></a>

```typescript
public readonly scope: string;
```

- *Type:* string

---

##### `status`<sup>Required</sup> <a name="status" id="@cdktn/provider-awscc.amplifygen3Environment.Amplifygen3EnvironmentWafLogConfigsCloudwatchLogsConfigOutputReference.property.status"></a>

```typescript
public readonly status: string;
```

- *Type:* string

---

##### `internalValue`<sup>Optional</sup> <a name="internalValue" id="@cdktn/provider-awscc.amplifygen3Environment.Amplifygen3EnvironmentWafLogConfigsCloudwatchLogsConfigOutputReference.property.internalValue"></a>

```typescript
public readonly internalValue: IResolvable | Amplifygen3EnvironmentWafLogConfigsCloudwatchLogsConfig;
```

- *Type:* cdktn.IResolvable | <a href="#@cdktn/provider-awscc.amplifygen3Environment.Amplifygen3EnvironmentWafLogConfigsCloudwatchLogsConfig">Amplifygen3EnvironmentWafLogConfigsCloudwatchLogsConfig</a>

---


### Amplifygen3EnvironmentWafLogConfigsList <a name="Amplifygen3EnvironmentWafLogConfigsList" id="@cdktn/provider-awscc.amplifygen3Environment.Amplifygen3EnvironmentWafLogConfigsList"></a>

#### Initializers <a name="Initializers" id="@cdktn/provider-awscc.amplifygen3Environment.Amplifygen3EnvironmentWafLogConfigsList.Initializer"></a>

```typescript
import { amplifygen3Environment } from '@cdktn/provider-awscc'

new amplifygen3Environment.Amplifygen3EnvironmentWafLogConfigsList(terraformResource: IInterpolatingParent, terraformAttribute: string, wrapsSet: boolean)
```

| **Name** | **Type** | **Description** |
| --- | --- | --- |
| <code><a href="#@cdktn/provider-awscc.amplifygen3Environment.Amplifygen3EnvironmentWafLogConfigsList.Initializer.parameter.terraformResource">terraformResource</a></code> | <code>cdktn.IInterpolatingParent</code> | The parent resource. |
| <code><a href="#@cdktn/provider-awscc.amplifygen3Environment.Amplifygen3EnvironmentWafLogConfigsList.Initializer.parameter.terraformAttribute">terraformAttribute</a></code> | <code>string</code> | The attribute on the parent resource this class is referencing. |
| <code><a href="#@cdktn/provider-awscc.amplifygen3Environment.Amplifygen3EnvironmentWafLogConfigsList.Initializer.parameter.wrapsSet">wrapsSet</a></code> | <code>boolean</code> | whether the list is wrapping a set (will add tolist() to be able to access an item via an index). |

---

##### `terraformResource`<sup>Required</sup> <a name="terraformResource" id="@cdktn/provider-awscc.amplifygen3Environment.Amplifygen3EnvironmentWafLogConfigsList.Initializer.parameter.terraformResource"></a>

- *Type:* cdktn.IInterpolatingParent

The parent resource.

---

##### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-awscc.amplifygen3Environment.Amplifygen3EnvironmentWafLogConfigsList.Initializer.parameter.terraformAttribute"></a>

- *Type:* string

The attribute on the parent resource this class is referencing.

---

##### `wrapsSet`<sup>Required</sup> <a name="wrapsSet" id="@cdktn/provider-awscc.amplifygen3Environment.Amplifygen3EnvironmentWafLogConfigsList.Initializer.parameter.wrapsSet"></a>

- *Type:* boolean

whether the list is wrapping a set (will add tolist() to be able to access an item via an index).

---

#### Methods <a name="Methods" id="Methods"></a>

| **Name** | **Description** |
| --- | --- |
| <code><a href="#@cdktn/provider-awscc.amplifygen3Environment.Amplifygen3EnvironmentWafLogConfigsList.allWithMapKey">allWithMapKey</a></code> | Creating an iterator for this complex list. |
| <code><a href="#@cdktn/provider-awscc.amplifygen3Environment.Amplifygen3EnvironmentWafLogConfigsList.computeFqn">computeFqn</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.amplifygen3Environment.Amplifygen3EnvironmentWafLogConfigsList.resolve">resolve</a></code> | Produce the Token's value at resolution time. |
| <code><a href="#@cdktn/provider-awscc.amplifygen3Environment.Amplifygen3EnvironmentWafLogConfigsList.toString">toString</a></code> | Return a string representation of this resolvable object. |
| <code><a href="#@cdktn/provider-awscc.amplifygen3Environment.Amplifygen3EnvironmentWafLogConfigsList.get">get</a></code> | *No description.* |

---

##### `allWithMapKey` <a name="allWithMapKey" id="@cdktn/provider-awscc.amplifygen3Environment.Amplifygen3EnvironmentWafLogConfigsList.allWithMapKey"></a>

```typescript
public allWithMapKey(mapKeyAttributeName: string): DynamicListTerraformIterator
```

Creating an iterator for this complex list.

The list will be converted into a map with the mapKeyAttributeName as the key.

###### `mapKeyAttributeName`<sup>Required</sup> <a name="mapKeyAttributeName" id="@cdktn/provider-awscc.amplifygen3Environment.Amplifygen3EnvironmentWafLogConfigsList.allWithMapKey.parameter.mapKeyAttributeName"></a>

- *Type:* string

---

##### `computeFqn` <a name="computeFqn" id="@cdktn/provider-awscc.amplifygen3Environment.Amplifygen3EnvironmentWafLogConfigsList.computeFqn"></a>

```typescript
public computeFqn(): string
```

##### `resolve` <a name="resolve" id="@cdktn/provider-awscc.amplifygen3Environment.Amplifygen3EnvironmentWafLogConfigsList.resolve"></a>

```typescript
public resolve(_context: IResolveContext): any
```

Produce the Token's value at resolution time.

###### `_context`<sup>Required</sup> <a name="_context" id="@cdktn/provider-awscc.amplifygen3Environment.Amplifygen3EnvironmentWafLogConfigsList.resolve.parameter._context"></a>

- *Type:* cdktn.IResolveContext

---

##### `toString` <a name="toString" id="@cdktn/provider-awscc.amplifygen3Environment.Amplifygen3EnvironmentWafLogConfigsList.toString"></a>

```typescript
public toString(): string
```

Return a string representation of this resolvable object.

Returns a reversible string representation.

##### `get` <a name="get" id="@cdktn/provider-awscc.amplifygen3Environment.Amplifygen3EnvironmentWafLogConfigsList.get"></a>

```typescript
public get(index: number): Amplifygen3EnvironmentWafLogConfigsOutputReference
```

###### `index`<sup>Required</sup> <a name="index" id="@cdktn/provider-awscc.amplifygen3Environment.Amplifygen3EnvironmentWafLogConfigsList.get.parameter.index"></a>

- *Type:* number

the index of the item to return.

---


#### Properties <a name="Properties" id="Properties"></a>

| **Name** | **Type** | **Description** |
| --- | --- | --- |
| <code><a href="#@cdktn/provider-awscc.amplifygen3Environment.Amplifygen3EnvironmentWafLogConfigsList.property.creationStack">creationStack</a></code> | <code>string[]</code> | The creation stack of this resolvable which will be appended to errors thrown during resolution. |
| <code><a href="#@cdktn/provider-awscc.amplifygen3Environment.Amplifygen3EnvironmentWafLogConfigsList.property.fqn">fqn</a></code> | <code>string</code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.amplifygen3Environment.Amplifygen3EnvironmentWafLogConfigsList.property.internalValue">internalValue</a></code> | <code>cdktn.IResolvable \| <a href="#@cdktn/provider-awscc.amplifygen3Environment.Amplifygen3EnvironmentWafLogConfigs">Amplifygen3EnvironmentWafLogConfigs</a>[]</code> | *No description.* |

---

##### `creationStack`<sup>Required</sup> <a name="creationStack" id="@cdktn/provider-awscc.amplifygen3Environment.Amplifygen3EnvironmentWafLogConfigsList.property.creationStack"></a>

```typescript
public readonly creationStack: string[];
```

- *Type:* string[]

The creation stack of this resolvable which will be appended to errors thrown during resolution.

If this returns an empty array the stack will not be attached.

---

##### `fqn`<sup>Required</sup> <a name="fqn" id="@cdktn/provider-awscc.amplifygen3Environment.Amplifygen3EnvironmentWafLogConfigsList.property.fqn"></a>

```typescript
public readonly fqn: string;
```

- *Type:* string

---

##### `internalValue`<sup>Optional</sup> <a name="internalValue" id="@cdktn/provider-awscc.amplifygen3Environment.Amplifygen3EnvironmentWafLogConfigsList.property.internalValue"></a>

```typescript
public readonly internalValue: IResolvable | Amplifygen3EnvironmentWafLogConfigs[];
```

- *Type:* cdktn.IResolvable | <a href="#@cdktn/provider-awscc.amplifygen3Environment.Amplifygen3EnvironmentWafLogConfigs">Amplifygen3EnvironmentWafLogConfigs</a>[]

---


### Amplifygen3EnvironmentWafLogConfigsOutputReference <a name="Amplifygen3EnvironmentWafLogConfigsOutputReference" id="@cdktn/provider-awscc.amplifygen3Environment.Amplifygen3EnvironmentWafLogConfigsOutputReference"></a>

#### Initializers <a name="Initializers" id="@cdktn/provider-awscc.amplifygen3Environment.Amplifygen3EnvironmentWafLogConfigsOutputReference.Initializer"></a>

```typescript
import { amplifygen3Environment } from '@cdktn/provider-awscc'

new amplifygen3Environment.Amplifygen3EnvironmentWafLogConfigsOutputReference(terraformResource: IInterpolatingParent, terraformAttribute: string, complexObjectIndex: number, complexObjectIsFromSet: boolean)
```

| **Name** | **Type** | **Description** |
| --- | --- | --- |
| <code><a href="#@cdktn/provider-awscc.amplifygen3Environment.Amplifygen3EnvironmentWafLogConfigsOutputReference.Initializer.parameter.terraformResource">terraformResource</a></code> | <code>cdktn.IInterpolatingParent</code> | The parent resource. |
| <code><a href="#@cdktn/provider-awscc.amplifygen3Environment.Amplifygen3EnvironmentWafLogConfigsOutputReference.Initializer.parameter.terraformAttribute">terraformAttribute</a></code> | <code>string</code> | The attribute on the parent resource this class is referencing. |
| <code><a href="#@cdktn/provider-awscc.amplifygen3Environment.Amplifygen3EnvironmentWafLogConfigsOutputReference.Initializer.parameter.complexObjectIndex">complexObjectIndex</a></code> | <code>number</code> | the index of this item in the list. |
| <code><a href="#@cdktn/provider-awscc.amplifygen3Environment.Amplifygen3EnvironmentWafLogConfigsOutputReference.Initializer.parameter.complexObjectIsFromSet">complexObjectIsFromSet</a></code> | <code>boolean</code> | whether the list is wrapping a set (will add tolist() to be able to access an item via an index). |

---

##### `terraformResource`<sup>Required</sup> <a name="terraformResource" id="@cdktn/provider-awscc.amplifygen3Environment.Amplifygen3EnvironmentWafLogConfigsOutputReference.Initializer.parameter.terraformResource"></a>

- *Type:* cdktn.IInterpolatingParent

The parent resource.

---

##### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-awscc.amplifygen3Environment.Amplifygen3EnvironmentWafLogConfigsOutputReference.Initializer.parameter.terraformAttribute"></a>

- *Type:* string

The attribute on the parent resource this class is referencing.

---

##### `complexObjectIndex`<sup>Required</sup> <a name="complexObjectIndex" id="@cdktn/provider-awscc.amplifygen3Environment.Amplifygen3EnvironmentWafLogConfigsOutputReference.Initializer.parameter.complexObjectIndex"></a>

- *Type:* number

the index of this item in the list.

---

##### `complexObjectIsFromSet`<sup>Required</sup> <a name="complexObjectIsFromSet" id="@cdktn/provider-awscc.amplifygen3Environment.Amplifygen3EnvironmentWafLogConfigsOutputReference.Initializer.parameter.complexObjectIsFromSet"></a>

- *Type:* boolean

whether the list is wrapping a set (will add tolist() to be able to access an item via an index).

---

#### Methods <a name="Methods" id="Methods"></a>

| **Name** | **Description** |
| --- | --- |
| <code><a href="#@cdktn/provider-awscc.amplifygen3Environment.Amplifygen3EnvironmentWafLogConfigsOutputReference.computeFqn">computeFqn</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.amplifygen3Environment.Amplifygen3EnvironmentWafLogConfigsOutputReference.getAnyMapAttribute">getAnyMapAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.amplifygen3Environment.Amplifygen3EnvironmentWafLogConfigsOutputReference.getBooleanAttribute">getBooleanAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.amplifygen3Environment.Amplifygen3EnvironmentWafLogConfigsOutputReference.getBooleanMapAttribute">getBooleanMapAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.amplifygen3Environment.Amplifygen3EnvironmentWafLogConfigsOutputReference.getListAttribute">getListAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.amplifygen3Environment.Amplifygen3EnvironmentWafLogConfigsOutputReference.getNumberAttribute">getNumberAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.amplifygen3Environment.Amplifygen3EnvironmentWafLogConfigsOutputReference.getNumberListAttribute">getNumberListAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.amplifygen3Environment.Amplifygen3EnvironmentWafLogConfigsOutputReference.getNumberMapAttribute">getNumberMapAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.amplifygen3Environment.Amplifygen3EnvironmentWafLogConfigsOutputReference.getStringAttribute">getStringAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.amplifygen3Environment.Amplifygen3EnvironmentWafLogConfigsOutputReference.getStringMapAttribute">getStringMapAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.amplifygen3Environment.Amplifygen3EnvironmentWafLogConfigsOutputReference.interpolationForAttribute">interpolationForAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.amplifygen3Environment.Amplifygen3EnvironmentWafLogConfigsOutputReference.resolve">resolve</a></code> | Produce the Token's value at resolution time. |
| <code><a href="#@cdktn/provider-awscc.amplifygen3Environment.Amplifygen3EnvironmentWafLogConfigsOutputReference.toString">toString</a></code> | Return a string representation of this resolvable object. |
| <code><a href="#@cdktn/provider-awscc.amplifygen3Environment.Amplifygen3EnvironmentWafLogConfigsOutputReference.putCloudwatchLogsConfig">putCloudwatchLogsConfig</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.amplifygen3Environment.Amplifygen3EnvironmentWafLogConfigsOutputReference.putS3Config">putS3Config</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.amplifygen3Environment.Amplifygen3EnvironmentWafLogConfigsOutputReference.resetCloudwatchLogsConfig">resetCloudwatchLogsConfig</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.amplifygen3Environment.Amplifygen3EnvironmentWafLogConfigsOutputReference.resetS3Config">resetS3Config</a></code> | *No description.* |

---

##### `computeFqn` <a name="computeFqn" id="@cdktn/provider-awscc.amplifygen3Environment.Amplifygen3EnvironmentWafLogConfigsOutputReference.computeFqn"></a>

```typescript
public computeFqn(): string
```

##### `getAnyMapAttribute` <a name="getAnyMapAttribute" id="@cdktn/provider-awscc.amplifygen3Environment.Amplifygen3EnvironmentWafLogConfigsOutputReference.getAnyMapAttribute"></a>

```typescript
public getAnyMapAttribute(terraformAttribute: string): {[ key: string ]: any}
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-awscc.amplifygen3Environment.Amplifygen3EnvironmentWafLogConfigsOutputReference.getAnyMapAttribute.parameter.terraformAttribute"></a>

- *Type:* string

---

##### `getBooleanAttribute` <a name="getBooleanAttribute" id="@cdktn/provider-awscc.amplifygen3Environment.Amplifygen3EnvironmentWafLogConfigsOutputReference.getBooleanAttribute"></a>

```typescript
public getBooleanAttribute(terraformAttribute: string): IResolvable
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-awscc.amplifygen3Environment.Amplifygen3EnvironmentWafLogConfigsOutputReference.getBooleanAttribute.parameter.terraformAttribute"></a>

- *Type:* string

---

##### `getBooleanMapAttribute` <a name="getBooleanMapAttribute" id="@cdktn/provider-awscc.amplifygen3Environment.Amplifygen3EnvironmentWafLogConfigsOutputReference.getBooleanMapAttribute"></a>

```typescript
public getBooleanMapAttribute(terraformAttribute: string): {[ key: string ]: boolean}
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-awscc.amplifygen3Environment.Amplifygen3EnvironmentWafLogConfigsOutputReference.getBooleanMapAttribute.parameter.terraformAttribute"></a>

- *Type:* string

---

##### `getListAttribute` <a name="getListAttribute" id="@cdktn/provider-awscc.amplifygen3Environment.Amplifygen3EnvironmentWafLogConfigsOutputReference.getListAttribute"></a>

```typescript
public getListAttribute(terraformAttribute: string): string[]
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-awscc.amplifygen3Environment.Amplifygen3EnvironmentWafLogConfigsOutputReference.getListAttribute.parameter.terraformAttribute"></a>

- *Type:* string

---

##### `getNumberAttribute` <a name="getNumberAttribute" id="@cdktn/provider-awscc.amplifygen3Environment.Amplifygen3EnvironmentWafLogConfigsOutputReference.getNumberAttribute"></a>

```typescript
public getNumberAttribute(terraformAttribute: string): number
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-awscc.amplifygen3Environment.Amplifygen3EnvironmentWafLogConfigsOutputReference.getNumberAttribute.parameter.terraformAttribute"></a>

- *Type:* string

---

##### `getNumberListAttribute` <a name="getNumberListAttribute" id="@cdktn/provider-awscc.amplifygen3Environment.Amplifygen3EnvironmentWafLogConfigsOutputReference.getNumberListAttribute"></a>

```typescript
public getNumberListAttribute(terraformAttribute: string): number[]
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-awscc.amplifygen3Environment.Amplifygen3EnvironmentWafLogConfigsOutputReference.getNumberListAttribute.parameter.terraformAttribute"></a>

- *Type:* string

---

##### `getNumberMapAttribute` <a name="getNumberMapAttribute" id="@cdktn/provider-awscc.amplifygen3Environment.Amplifygen3EnvironmentWafLogConfigsOutputReference.getNumberMapAttribute"></a>

```typescript
public getNumberMapAttribute(terraformAttribute: string): {[ key: string ]: number}
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-awscc.amplifygen3Environment.Amplifygen3EnvironmentWafLogConfigsOutputReference.getNumberMapAttribute.parameter.terraformAttribute"></a>

- *Type:* string

---

##### `getStringAttribute` <a name="getStringAttribute" id="@cdktn/provider-awscc.amplifygen3Environment.Amplifygen3EnvironmentWafLogConfigsOutputReference.getStringAttribute"></a>

```typescript
public getStringAttribute(terraformAttribute: string): string
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-awscc.amplifygen3Environment.Amplifygen3EnvironmentWafLogConfigsOutputReference.getStringAttribute.parameter.terraformAttribute"></a>

- *Type:* string

---

##### `getStringMapAttribute` <a name="getStringMapAttribute" id="@cdktn/provider-awscc.amplifygen3Environment.Amplifygen3EnvironmentWafLogConfigsOutputReference.getStringMapAttribute"></a>

```typescript
public getStringMapAttribute(terraformAttribute: string): {[ key: string ]: string}
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-awscc.amplifygen3Environment.Amplifygen3EnvironmentWafLogConfigsOutputReference.getStringMapAttribute.parameter.terraformAttribute"></a>

- *Type:* string

---

##### `interpolationForAttribute` <a name="interpolationForAttribute" id="@cdktn/provider-awscc.amplifygen3Environment.Amplifygen3EnvironmentWafLogConfigsOutputReference.interpolationForAttribute"></a>

```typescript
public interpolationForAttribute(property: string): IResolvable
```

###### `property`<sup>Required</sup> <a name="property" id="@cdktn/provider-awscc.amplifygen3Environment.Amplifygen3EnvironmentWafLogConfigsOutputReference.interpolationForAttribute.parameter.property"></a>

- *Type:* string

---

##### `resolve` <a name="resolve" id="@cdktn/provider-awscc.amplifygen3Environment.Amplifygen3EnvironmentWafLogConfigsOutputReference.resolve"></a>

```typescript
public resolve(_context: IResolveContext): any
```

Produce the Token's value at resolution time.

###### `_context`<sup>Required</sup> <a name="_context" id="@cdktn/provider-awscc.amplifygen3Environment.Amplifygen3EnvironmentWafLogConfigsOutputReference.resolve.parameter._context"></a>

- *Type:* cdktn.IResolveContext

---

##### `toString` <a name="toString" id="@cdktn/provider-awscc.amplifygen3Environment.Amplifygen3EnvironmentWafLogConfigsOutputReference.toString"></a>

```typescript
public toString(): string
```

Return a string representation of this resolvable object.

Returns a reversible string representation.

##### `putCloudwatchLogsConfig` <a name="putCloudwatchLogsConfig" id="@cdktn/provider-awscc.amplifygen3Environment.Amplifygen3EnvironmentWafLogConfigsOutputReference.putCloudwatchLogsConfig"></a>

```typescript
public putCloudwatchLogsConfig(value: Amplifygen3EnvironmentWafLogConfigsCloudwatchLogsConfig): void
```

###### `value`<sup>Required</sup> <a name="value" id="@cdktn/provider-awscc.amplifygen3Environment.Amplifygen3EnvironmentWafLogConfigsOutputReference.putCloudwatchLogsConfig.parameter.value"></a>

- *Type:* <a href="#@cdktn/provider-awscc.amplifygen3Environment.Amplifygen3EnvironmentWafLogConfigsCloudwatchLogsConfig">Amplifygen3EnvironmentWafLogConfigsCloudwatchLogsConfig</a>

---

##### `putS3Config` <a name="putS3Config" id="@cdktn/provider-awscc.amplifygen3Environment.Amplifygen3EnvironmentWafLogConfigsOutputReference.putS3Config"></a>

```typescript
public putS3Config(value: Amplifygen3EnvironmentWafLogConfigsS3Config): void
```

###### `value`<sup>Required</sup> <a name="value" id="@cdktn/provider-awscc.amplifygen3Environment.Amplifygen3EnvironmentWafLogConfigsOutputReference.putS3Config.parameter.value"></a>

- *Type:* <a href="#@cdktn/provider-awscc.amplifygen3Environment.Amplifygen3EnvironmentWafLogConfigsS3Config">Amplifygen3EnvironmentWafLogConfigsS3Config</a>

---

##### `resetCloudwatchLogsConfig` <a name="resetCloudwatchLogsConfig" id="@cdktn/provider-awscc.amplifygen3Environment.Amplifygen3EnvironmentWafLogConfigsOutputReference.resetCloudwatchLogsConfig"></a>

```typescript
public resetCloudwatchLogsConfig(): void
```

##### `resetS3Config` <a name="resetS3Config" id="@cdktn/provider-awscc.amplifygen3Environment.Amplifygen3EnvironmentWafLogConfigsOutputReference.resetS3Config"></a>

```typescript
public resetS3Config(): void
```


#### Properties <a name="Properties" id="Properties"></a>

| **Name** | **Type** | **Description** |
| --- | --- | --- |
| <code><a href="#@cdktn/provider-awscc.amplifygen3Environment.Amplifygen3EnvironmentWafLogConfigsOutputReference.property.creationStack">creationStack</a></code> | <code>string[]</code> | The creation stack of this resolvable which will be appended to errors thrown during resolution. |
| <code><a href="#@cdktn/provider-awscc.amplifygen3Environment.Amplifygen3EnvironmentWafLogConfigsOutputReference.property.fqn">fqn</a></code> | <code>string</code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.amplifygen3Environment.Amplifygen3EnvironmentWafLogConfigsOutputReference.property.cloudwatchLogsConfig">cloudwatchLogsConfig</a></code> | <code><a href="#@cdktn/provider-awscc.amplifygen3Environment.Amplifygen3EnvironmentWafLogConfigsCloudwatchLogsConfigOutputReference">Amplifygen3EnvironmentWafLogConfigsCloudwatchLogsConfigOutputReference</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.amplifygen3Environment.Amplifygen3EnvironmentWafLogConfigsOutputReference.property.s3Config">s3Config</a></code> | <code><a href="#@cdktn/provider-awscc.amplifygen3Environment.Amplifygen3EnvironmentWafLogConfigsS3ConfigOutputReference">Amplifygen3EnvironmentWafLogConfigsS3ConfigOutputReference</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.amplifygen3Environment.Amplifygen3EnvironmentWafLogConfigsOutputReference.property.cloudwatchLogsConfigInput">cloudwatchLogsConfigInput</a></code> | <code>cdktn.IResolvable \| <a href="#@cdktn/provider-awscc.amplifygen3Environment.Amplifygen3EnvironmentWafLogConfigsCloudwatchLogsConfig">Amplifygen3EnvironmentWafLogConfigsCloudwatchLogsConfig</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.amplifygen3Environment.Amplifygen3EnvironmentWafLogConfigsOutputReference.property.s3ConfigInput">s3ConfigInput</a></code> | <code>cdktn.IResolvable \| <a href="#@cdktn/provider-awscc.amplifygen3Environment.Amplifygen3EnvironmentWafLogConfigsS3Config">Amplifygen3EnvironmentWafLogConfigsS3Config</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.amplifygen3Environment.Amplifygen3EnvironmentWafLogConfigsOutputReference.property.internalValue">internalValue</a></code> | <code>cdktn.IResolvable \| <a href="#@cdktn/provider-awscc.amplifygen3Environment.Amplifygen3EnvironmentWafLogConfigs">Amplifygen3EnvironmentWafLogConfigs</a></code> | *No description.* |

---

##### `creationStack`<sup>Required</sup> <a name="creationStack" id="@cdktn/provider-awscc.amplifygen3Environment.Amplifygen3EnvironmentWafLogConfigsOutputReference.property.creationStack"></a>

```typescript
public readonly creationStack: string[];
```

- *Type:* string[]

The creation stack of this resolvable which will be appended to errors thrown during resolution.

If this returns an empty array the stack will not be attached.

---

##### `fqn`<sup>Required</sup> <a name="fqn" id="@cdktn/provider-awscc.amplifygen3Environment.Amplifygen3EnvironmentWafLogConfigsOutputReference.property.fqn"></a>

```typescript
public readonly fqn: string;
```

- *Type:* string

---

##### `cloudwatchLogsConfig`<sup>Required</sup> <a name="cloudwatchLogsConfig" id="@cdktn/provider-awscc.amplifygen3Environment.Amplifygen3EnvironmentWafLogConfigsOutputReference.property.cloudwatchLogsConfig"></a>

```typescript
public readonly cloudwatchLogsConfig: Amplifygen3EnvironmentWafLogConfigsCloudwatchLogsConfigOutputReference;
```

- *Type:* <a href="#@cdktn/provider-awscc.amplifygen3Environment.Amplifygen3EnvironmentWafLogConfigsCloudwatchLogsConfigOutputReference">Amplifygen3EnvironmentWafLogConfigsCloudwatchLogsConfigOutputReference</a>

---

##### `s3Config`<sup>Required</sup> <a name="s3Config" id="@cdktn/provider-awscc.amplifygen3Environment.Amplifygen3EnvironmentWafLogConfigsOutputReference.property.s3Config"></a>

```typescript
public readonly s3Config: Amplifygen3EnvironmentWafLogConfigsS3ConfigOutputReference;
```

- *Type:* <a href="#@cdktn/provider-awscc.amplifygen3Environment.Amplifygen3EnvironmentWafLogConfigsS3ConfigOutputReference">Amplifygen3EnvironmentWafLogConfigsS3ConfigOutputReference</a>

---

##### `cloudwatchLogsConfigInput`<sup>Optional</sup> <a name="cloudwatchLogsConfigInput" id="@cdktn/provider-awscc.amplifygen3Environment.Amplifygen3EnvironmentWafLogConfigsOutputReference.property.cloudwatchLogsConfigInput"></a>

```typescript
public readonly cloudwatchLogsConfigInput: IResolvable | Amplifygen3EnvironmentWafLogConfigsCloudwatchLogsConfig;
```

- *Type:* cdktn.IResolvable | <a href="#@cdktn/provider-awscc.amplifygen3Environment.Amplifygen3EnvironmentWafLogConfigsCloudwatchLogsConfig">Amplifygen3EnvironmentWafLogConfigsCloudwatchLogsConfig</a>

---

##### `s3ConfigInput`<sup>Optional</sup> <a name="s3ConfigInput" id="@cdktn/provider-awscc.amplifygen3Environment.Amplifygen3EnvironmentWafLogConfigsOutputReference.property.s3ConfigInput"></a>

```typescript
public readonly s3ConfigInput: IResolvable | Amplifygen3EnvironmentWafLogConfigsS3Config;
```

- *Type:* cdktn.IResolvable | <a href="#@cdktn/provider-awscc.amplifygen3Environment.Amplifygen3EnvironmentWafLogConfigsS3Config">Amplifygen3EnvironmentWafLogConfigsS3Config</a>

---

##### `internalValue`<sup>Optional</sup> <a name="internalValue" id="@cdktn/provider-awscc.amplifygen3Environment.Amplifygen3EnvironmentWafLogConfigsOutputReference.property.internalValue"></a>

```typescript
public readonly internalValue: IResolvable | Amplifygen3EnvironmentWafLogConfigs;
```

- *Type:* cdktn.IResolvable | <a href="#@cdktn/provider-awscc.amplifygen3Environment.Amplifygen3EnvironmentWafLogConfigs">Amplifygen3EnvironmentWafLogConfigs</a>

---


### Amplifygen3EnvironmentWafLogConfigsS3ConfigOutputReference <a name="Amplifygen3EnvironmentWafLogConfigsS3ConfigOutputReference" id="@cdktn/provider-awscc.amplifygen3Environment.Amplifygen3EnvironmentWafLogConfigsS3ConfigOutputReference"></a>

#### Initializers <a name="Initializers" id="@cdktn/provider-awscc.amplifygen3Environment.Amplifygen3EnvironmentWafLogConfigsS3ConfigOutputReference.Initializer"></a>

```typescript
import { amplifygen3Environment } from '@cdktn/provider-awscc'

new amplifygen3Environment.Amplifygen3EnvironmentWafLogConfigsS3ConfigOutputReference(terraformResource: IInterpolatingParent, terraformAttribute: string)
```

| **Name** | **Type** | **Description** |
| --- | --- | --- |
| <code><a href="#@cdktn/provider-awscc.amplifygen3Environment.Amplifygen3EnvironmentWafLogConfigsS3ConfigOutputReference.Initializer.parameter.terraformResource">terraformResource</a></code> | <code>cdktn.IInterpolatingParent</code> | The parent resource. |
| <code><a href="#@cdktn/provider-awscc.amplifygen3Environment.Amplifygen3EnvironmentWafLogConfigsS3ConfigOutputReference.Initializer.parameter.terraformAttribute">terraformAttribute</a></code> | <code>string</code> | The attribute on the parent resource this class is referencing. |

---

##### `terraformResource`<sup>Required</sup> <a name="terraformResource" id="@cdktn/provider-awscc.amplifygen3Environment.Amplifygen3EnvironmentWafLogConfigsS3ConfigOutputReference.Initializer.parameter.terraformResource"></a>

- *Type:* cdktn.IInterpolatingParent

The parent resource.

---

##### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-awscc.amplifygen3Environment.Amplifygen3EnvironmentWafLogConfigsS3ConfigOutputReference.Initializer.parameter.terraformAttribute"></a>

- *Type:* string

The attribute on the parent resource this class is referencing.

---

#### Methods <a name="Methods" id="Methods"></a>

| **Name** | **Description** |
| --- | --- |
| <code><a href="#@cdktn/provider-awscc.amplifygen3Environment.Amplifygen3EnvironmentWafLogConfigsS3ConfigOutputReference.computeFqn">computeFqn</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.amplifygen3Environment.Amplifygen3EnvironmentWafLogConfigsS3ConfigOutputReference.getAnyMapAttribute">getAnyMapAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.amplifygen3Environment.Amplifygen3EnvironmentWafLogConfigsS3ConfigOutputReference.getBooleanAttribute">getBooleanAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.amplifygen3Environment.Amplifygen3EnvironmentWafLogConfigsS3ConfigOutputReference.getBooleanMapAttribute">getBooleanMapAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.amplifygen3Environment.Amplifygen3EnvironmentWafLogConfigsS3ConfigOutputReference.getListAttribute">getListAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.amplifygen3Environment.Amplifygen3EnvironmentWafLogConfigsS3ConfigOutputReference.getNumberAttribute">getNumberAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.amplifygen3Environment.Amplifygen3EnvironmentWafLogConfigsS3ConfigOutputReference.getNumberListAttribute">getNumberListAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.amplifygen3Environment.Amplifygen3EnvironmentWafLogConfigsS3ConfigOutputReference.getNumberMapAttribute">getNumberMapAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.amplifygen3Environment.Amplifygen3EnvironmentWafLogConfigsS3ConfigOutputReference.getStringAttribute">getStringAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.amplifygen3Environment.Amplifygen3EnvironmentWafLogConfigsS3ConfigOutputReference.getStringMapAttribute">getStringMapAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.amplifygen3Environment.Amplifygen3EnvironmentWafLogConfigsS3ConfigOutputReference.interpolationForAttribute">interpolationForAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.amplifygen3Environment.Amplifygen3EnvironmentWafLogConfigsS3ConfigOutputReference.resolve">resolve</a></code> | Produce the Token's value at resolution time. |
| <code><a href="#@cdktn/provider-awscc.amplifygen3Environment.Amplifygen3EnvironmentWafLogConfigsS3ConfigOutputReference.toString">toString</a></code> | Return a string representation of this resolvable object. |
| <code><a href="#@cdktn/provider-awscc.amplifygen3Environment.Amplifygen3EnvironmentWafLogConfigsS3ConfigOutputReference.resetBucketArn">resetBucketArn</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.amplifygen3Environment.Amplifygen3EnvironmentWafLogConfigsS3ConfigOutputReference.resetSamplingRate">resetSamplingRate</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.amplifygen3Environment.Amplifygen3EnvironmentWafLogConfigsS3ConfigOutputReference.resetScope">resetScope</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.amplifygen3Environment.Amplifygen3EnvironmentWafLogConfigsS3ConfigOutputReference.resetStatus">resetStatus</a></code> | *No description.* |

---

##### `computeFqn` <a name="computeFqn" id="@cdktn/provider-awscc.amplifygen3Environment.Amplifygen3EnvironmentWafLogConfigsS3ConfigOutputReference.computeFqn"></a>

```typescript
public computeFqn(): string
```

##### `getAnyMapAttribute` <a name="getAnyMapAttribute" id="@cdktn/provider-awscc.amplifygen3Environment.Amplifygen3EnvironmentWafLogConfigsS3ConfigOutputReference.getAnyMapAttribute"></a>

```typescript
public getAnyMapAttribute(terraformAttribute: string): {[ key: string ]: any}
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-awscc.amplifygen3Environment.Amplifygen3EnvironmentWafLogConfigsS3ConfigOutputReference.getAnyMapAttribute.parameter.terraformAttribute"></a>

- *Type:* string

---

##### `getBooleanAttribute` <a name="getBooleanAttribute" id="@cdktn/provider-awscc.amplifygen3Environment.Amplifygen3EnvironmentWafLogConfigsS3ConfigOutputReference.getBooleanAttribute"></a>

```typescript
public getBooleanAttribute(terraformAttribute: string): IResolvable
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-awscc.amplifygen3Environment.Amplifygen3EnvironmentWafLogConfigsS3ConfigOutputReference.getBooleanAttribute.parameter.terraformAttribute"></a>

- *Type:* string

---

##### `getBooleanMapAttribute` <a name="getBooleanMapAttribute" id="@cdktn/provider-awscc.amplifygen3Environment.Amplifygen3EnvironmentWafLogConfigsS3ConfigOutputReference.getBooleanMapAttribute"></a>

```typescript
public getBooleanMapAttribute(terraformAttribute: string): {[ key: string ]: boolean}
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-awscc.amplifygen3Environment.Amplifygen3EnvironmentWafLogConfigsS3ConfigOutputReference.getBooleanMapAttribute.parameter.terraformAttribute"></a>

- *Type:* string

---

##### `getListAttribute` <a name="getListAttribute" id="@cdktn/provider-awscc.amplifygen3Environment.Amplifygen3EnvironmentWafLogConfigsS3ConfigOutputReference.getListAttribute"></a>

```typescript
public getListAttribute(terraformAttribute: string): string[]
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-awscc.amplifygen3Environment.Amplifygen3EnvironmentWafLogConfigsS3ConfigOutputReference.getListAttribute.parameter.terraformAttribute"></a>

- *Type:* string

---

##### `getNumberAttribute` <a name="getNumberAttribute" id="@cdktn/provider-awscc.amplifygen3Environment.Amplifygen3EnvironmentWafLogConfigsS3ConfigOutputReference.getNumberAttribute"></a>

```typescript
public getNumberAttribute(terraformAttribute: string): number
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-awscc.amplifygen3Environment.Amplifygen3EnvironmentWafLogConfigsS3ConfigOutputReference.getNumberAttribute.parameter.terraformAttribute"></a>

- *Type:* string

---

##### `getNumberListAttribute` <a name="getNumberListAttribute" id="@cdktn/provider-awscc.amplifygen3Environment.Amplifygen3EnvironmentWafLogConfigsS3ConfigOutputReference.getNumberListAttribute"></a>

```typescript
public getNumberListAttribute(terraformAttribute: string): number[]
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-awscc.amplifygen3Environment.Amplifygen3EnvironmentWafLogConfigsS3ConfigOutputReference.getNumberListAttribute.parameter.terraformAttribute"></a>

- *Type:* string

---

##### `getNumberMapAttribute` <a name="getNumberMapAttribute" id="@cdktn/provider-awscc.amplifygen3Environment.Amplifygen3EnvironmentWafLogConfigsS3ConfigOutputReference.getNumberMapAttribute"></a>

```typescript
public getNumberMapAttribute(terraformAttribute: string): {[ key: string ]: number}
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-awscc.amplifygen3Environment.Amplifygen3EnvironmentWafLogConfigsS3ConfigOutputReference.getNumberMapAttribute.parameter.terraformAttribute"></a>

- *Type:* string

---

##### `getStringAttribute` <a name="getStringAttribute" id="@cdktn/provider-awscc.amplifygen3Environment.Amplifygen3EnvironmentWafLogConfigsS3ConfigOutputReference.getStringAttribute"></a>

```typescript
public getStringAttribute(terraformAttribute: string): string
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-awscc.amplifygen3Environment.Amplifygen3EnvironmentWafLogConfigsS3ConfigOutputReference.getStringAttribute.parameter.terraformAttribute"></a>

- *Type:* string

---

##### `getStringMapAttribute` <a name="getStringMapAttribute" id="@cdktn/provider-awscc.amplifygen3Environment.Amplifygen3EnvironmentWafLogConfigsS3ConfigOutputReference.getStringMapAttribute"></a>

```typescript
public getStringMapAttribute(terraformAttribute: string): {[ key: string ]: string}
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-awscc.amplifygen3Environment.Amplifygen3EnvironmentWafLogConfigsS3ConfigOutputReference.getStringMapAttribute.parameter.terraformAttribute"></a>

- *Type:* string

---

##### `interpolationForAttribute` <a name="interpolationForAttribute" id="@cdktn/provider-awscc.amplifygen3Environment.Amplifygen3EnvironmentWafLogConfigsS3ConfigOutputReference.interpolationForAttribute"></a>

```typescript
public interpolationForAttribute(property: string): IResolvable
```

###### `property`<sup>Required</sup> <a name="property" id="@cdktn/provider-awscc.amplifygen3Environment.Amplifygen3EnvironmentWafLogConfigsS3ConfigOutputReference.interpolationForAttribute.parameter.property"></a>

- *Type:* string

---

##### `resolve` <a name="resolve" id="@cdktn/provider-awscc.amplifygen3Environment.Amplifygen3EnvironmentWafLogConfigsS3ConfigOutputReference.resolve"></a>

```typescript
public resolve(_context: IResolveContext): any
```

Produce the Token's value at resolution time.

###### `_context`<sup>Required</sup> <a name="_context" id="@cdktn/provider-awscc.amplifygen3Environment.Amplifygen3EnvironmentWafLogConfigsS3ConfigOutputReference.resolve.parameter._context"></a>

- *Type:* cdktn.IResolveContext

---

##### `toString` <a name="toString" id="@cdktn/provider-awscc.amplifygen3Environment.Amplifygen3EnvironmentWafLogConfigsS3ConfigOutputReference.toString"></a>

```typescript
public toString(): string
```

Return a string representation of this resolvable object.

Returns a reversible string representation.

##### `resetBucketArn` <a name="resetBucketArn" id="@cdktn/provider-awscc.amplifygen3Environment.Amplifygen3EnvironmentWafLogConfigsS3ConfigOutputReference.resetBucketArn"></a>

```typescript
public resetBucketArn(): void
```

##### `resetSamplingRate` <a name="resetSamplingRate" id="@cdktn/provider-awscc.amplifygen3Environment.Amplifygen3EnvironmentWafLogConfigsS3ConfigOutputReference.resetSamplingRate"></a>

```typescript
public resetSamplingRate(): void
```

##### `resetScope` <a name="resetScope" id="@cdktn/provider-awscc.amplifygen3Environment.Amplifygen3EnvironmentWafLogConfigsS3ConfigOutputReference.resetScope"></a>

```typescript
public resetScope(): void
```

##### `resetStatus` <a name="resetStatus" id="@cdktn/provider-awscc.amplifygen3Environment.Amplifygen3EnvironmentWafLogConfigsS3ConfigOutputReference.resetStatus"></a>

```typescript
public resetStatus(): void
```


#### Properties <a name="Properties" id="Properties"></a>

| **Name** | **Type** | **Description** |
| --- | --- | --- |
| <code><a href="#@cdktn/provider-awscc.amplifygen3Environment.Amplifygen3EnvironmentWafLogConfigsS3ConfigOutputReference.property.creationStack">creationStack</a></code> | <code>string[]</code> | The creation stack of this resolvable which will be appended to errors thrown during resolution. |
| <code><a href="#@cdktn/provider-awscc.amplifygen3Environment.Amplifygen3EnvironmentWafLogConfigsS3ConfigOutputReference.property.fqn">fqn</a></code> | <code>string</code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.amplifygen3Environment.Amplifygen3EnvironmentWafLogConfigsS3ConfigOutputReference.property.bucketArnInput">bucketArnInput</a></code> | <code>string</code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.amplifygen3Environment.Amplifygen3EnvironmentWafLogConfigsS3ConfigOutputReference.property.samplingRateInput">samplingRateInput</a></code> | <code>number</code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.amplifygen3Environment.Amplifygen3EnvironmentWafLogConfigsS3ConfigOutputReference.property.scopeInput">scopeInput</a></code> | <code>string</code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.amplifygen3Environment.Amplifygen3EnvironmentWafLogConfigsS3ConfigOutputReference.property.statusInput">statusInput</a></code> | <code>string</code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.amplifygen3Environment.Amplifygen3EnvironmentWafLogConfigsS3ConfigOutputReference.property.bucketArn">bucketArn</a></code> | <code>string</code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.amplifygen3Environment.Amplifygen3EnvironmentWafLogConfigsS3ConfigOutputReference.property.samplingRate">samplingRate</a></code> | <code>number</code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.amplifygen3Environment.Amplifygen3EnvironmentWafLogConfigsS3ConfigOutputReference.property.scope">scope</a></code> | <code>string</code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.amplifygen3Environment.Amplifygen3EnvironmentWafLogConfigsS3ConfigOutputReference.property.status">status</a></code> | <code>string</code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.amplifygen3Environment.Amplifygen3EnvironmentWafLogConfigsS3ConfigOutputReference.property.internalValue">internalValue</a></code> | <code>cdktn.IResolvable \| <a href="#@cdktn/provider-awscc.amplifygen3Environment.Amplifygen3EnvironmentWafLogConfigsS3Config">Amplifygen3EnvironmentWafLogConfigsS3Config</a></code> | *No description.* |

---

##### `creationStack`<sup>Required</sup> <a name="creationStack" id="@cdktn/provider-awscc.amplifygen3Environment.Amplifygen3EnvironmentWafLogConfigsS3ConfigOutputReference.property.creationStack"></a>

```typescript
public readonly creationStack: string[];
```

- *Type:* string[]

The creation stack of this resolvable which will be appended to errors thrown during resolution.

If this returns an empty array the stack will not be attached.

---

##### `fqn`<sup>Required</sup> <a name="fqn" id="@cdktn/provider-awscc.amplifygen3Environment.Amplifygen3EnvironmentWafLogConfigsS3ConfigOutputReference.property.fqn"></a>

```typescript
public readonly fqn: string;
```

- *Type:* string

---

##### `bucketArnInput`<sup>Optional</sup> <a name="bucketArnInput" id="@cdktn/provider-awscc.amplifygen3Environment.Amplifygen3EnvironmentWafLogConfigsS3ConfigOutputReference.property.bucketArnInput"></a>

```typescript
public readonly bucketArnInput: string;
```

- *Type:* string

---

##### `samplingRateInput`<sup>Optional</sup> <a name="samplingRateInput" id="@cdktn/provider-awscc.amplifygen3Environment.Amplifygen3EnvironmentWafLogConfigsS3ConfigOutputReference.property.samplingRateInput"></a>

```typescript
public readonly samplingRateInput: number;
```

- *Type:* number

---

##### `scopeInput`<sup>Optional</sup> <a name="scopeInput" id="@cdktn/provider-awscc.amplifygen3Environment.Amplifygen3EnvironmentWafLogConfigsS3ConfigOutputReference.property.scopeInput"></a>

```typescript
public readonly scopeInput: string;
```

- *Type:* string

---

##### `statusInput`<sup>Optional</sup> <a name="statusInput" id="@cdktn/provider-awscc.amplifygen3Environment.Amplifygen3EnvironmentWafLogConfigsS3ConfigOutputReference.property.statusInput"></a>

```typescript
public readonly statusInput: string;
```

- *Type:* string

---

##### `bucketArn`<sup>Required</sup> <a name="bucketArn" id="@cdktn/provider-awscc.amplifygen3Environment.Amplifygen3EnvironmentWafLogConfigsS3ConfigOutputReference.property.bucketArn"></a>

```typescript
public readonly bucketArn: string;
```

- *Type:* string

---

##### `samplingRate`<sup>Required</sup> <a name="samplingRate" id="@cdktn/provider-awscc.amplifygen3Environment.Amplifygen3EnvironmentWafLogConfigsS3ConfigOutputReference.property.samplingRate"></a>

```typescript
public readonly samplingRate: number;
```

- *Type:* number

---

##### `scope`<sup>Required</sup> <a name="scope" id="@cdktn/provider-awscc.amplifygen3Environment.Amplifygen3EnvironmentWafLogConfigsS3ConfigOutputReference.property.scope"></a>

```typescript
public readonly scope: string;
```

- *Type:* string

---

##### `status`<sup>Required</sup> <a name="status" id="@cdktn/provider-awscc.amplifygen3Environment.Amplifygen3EnvironmentWafLogConfigsS3ConfigOutputReference.property.status"></a>

```typescript
public readonly status: string;
```

- *Type:* string

---

##### `internalValue`<sup>Optional</sup> <a name="internalValue" id="@cdktn/provider-awscc.amplifygen3Environment.Amplifygen3EnvironmentWafLogConfigsS3ConfigOutputReference.property.internalValue"></a>

```typescript
public readonly internalValue: IResolvable | Amplifygen3EnvironmentWafLogConfigsS3Config;
```

- *Type:* cdktn.IResolvable | <a href="#@cdktn/provider-awscc.amplifygen3Environment.Amplifygen3EnvironmentWafLogConfigsS3Config">Amplifygen3EnvironmentWafLogConfigsS3Config</a>

---


### Amplifygen3EnvironmentWebAccessLogConfigCloudwatchLogsConfigOutputReference <a name="Amplifygen3EnvironmentWebAccessLogConfigCloudwatchLogsConfigOutputReference" id="@cdktn/provider-awscc.amplifygen3Environment.Amplifygen3EnvironmentWebAccessLogConfigCloudwatchLogsConfigOutputReference"></a>

#### Initializers <a name="Initializers" id="@cdktn/provider-awscc.amplifygen3Environment.Amplifygen3EnvironmentWebAccessLogConfigCloudwatchLogsConfigOutputReference.Initializer"></a>

```typescript
import { amplifygen3Environment } from '@cdktn/provider-awscc'

new amplifygen3Environment.Amplifygen3EnvironmentWebAccessLogConfigCloudwatchLogsConfigOutputReference(terraformResource: IInterpolatingParent, terraformAttribute: string)
```

| **Name** | **Type** | **Description** |
| --- | --- | --- |
| <code><a href="#@cdktn/provider-awscc.amplifygen3Environment.Amplifygen3EnvironmentWebAccessLogConfigCloudwatchLogsConfigOutputReference.Initializer.parameter.terraformResource">terraformResource</a></code> | <code>cdktn.IInterpolatingParent</code> | The parent resource. |
| <code><a href="#@cdktn/provider-awscc.amplifygen3Environment.Amplifygen3EnvironmentWebAccessLogConfigCloudwatchLogsConfigOutputReference.Initializer.parameter.terraformAttribute">terraformAttribute</a></code> | <code>string</code> | The attribute on the parent resource this class is referencing. |

---

##### `terraformResource`<sup>Required</sup> <a name="terraformResource" id="@cdktn/provider-awscc.amplifygen3Environment.Amplifygen3EnvironmentWebAccessLogConfigCloudwatchLogsConfigOutputReference.Initializer.parameter.terraformResource"></a>

- *Type:* cdktn.IInterpolatingParent

The parent resource.

---

##### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-awscc.amplifygen3Environment.Amplifygen3EnvironmentWebAccessLogConfigCloudwatchLogsConfigOutputReference.Initializer.parameter.terraformAttribute"></a>

- *Type:* string

The attribute on the parent resource this class is referencing.

---

#### Methods <a name="Methods" id="Methods"></a>

| **Name** | **Description** |
| --- | --- |
| <code><a href="#@cdktn/provider-awscc.amplifygen3Environment.Amplifygen3EnvironmentWebAccessLogConfigCloudwatchLogsConfigOutputReference.computeFqn">computeFqn</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.amplifygen3Environment.Amplifygen3EnvironmentWebAccessLogConfigCloudwatchLogsConfigOutputReference.getAnyMapAttribute">getAnyMapAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.amplifygen3Environment.Amplifygen3EnvironmentWebAccessLogConfigCloudwatchLogsConfigOutputReference.getBooleanAttribute">getBooleanAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.amplifygen3Environment.Amplifygen3EnvironmentWebAccessLogConfigCloudwatchLogsConfigOutputReference.getBooleanMapAttribute">getBooleanMapAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.amplifygen3Environment.Amplifygen3EnvironmentWebAccessLogConfigCloudwatchLogsConfigOutputReference.getListAttribute">getListAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.amplifygen3Environment.Amplifygen3EnvironmentWebAccessLogConfigCloudwatchLogsConfigOutputReference.getNumberAttribute">getNumberAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.amplifygen3Environment.Amplifygen3EnvironmentWebAccessLogConfigCloudwatchLogsConfigOutputReference.getNumberListAttribute">getNumberListAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.amplifygen3Environment.Amplifygen3EnvironmentWebAccessLogConfigCloudwatchLogsConfigOutputReference.getNumberMapAttribute">getNumberMapAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.amplifygen3Environment.Amplifygen3EnvironmentWebAccessLogConfigCloudwatchLogsConfigOutputReference.getStringAttribute">getStringAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.amplifygen3Environment.Amplifygen3EnvironmentWebAccessLogConfigCloudwatchLogsConfigOutputReference.getStringMapAttribute">getStringMapAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.amplifygen3Environment.Amplifygen3EnvironmentWebAccessLogConfigCloudwatchLogsConfigOutputReference.interpolationForAttribute">interpolationForAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.amplifygen3Environment.Amplifygen3EnvironmentWebAccessLogConfigCloudwatchLogsConfigOutputReference.resolve">resolve</a></code> | Produce the Token's value at resolution time. |
| <code><a href="#@cdktn/provider-awscc.amplifygen3Environment.Amplifygen3EnvironmentWebAccessLogConfigCloudwatchLogsConfigOutputReference.toString">toString</a></code> | Return a string representation of this resolvable object. |
| <code><a href="#@cdktn/provider-awscc.amplifygen3Environment.Amplifygen3EnvironmentWebAccessLogConfigCloudwatchLogsConfigOutputReference.resetSamplingRate">resetSamplingRate</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.amplifygen3Environment.Amplifygen3EnvironmentWebAccessLogConfigCloudwatchLogsConfigOutputReference.resetStatus">resetStatus</a></code> | *No description.* |

---

##### `computeFqn` <a name="computeFqn" id="@cdktn/provider-awscc.amplifygen3Environment.Amplifygen3EnvironmentWebAccessLogConfigCloudwatchLogsConfigOutputReference.computeFqn"></a>

```typescript
public computeFqn(): string
```

##### `getAnyMapAttribute` <a name="getAnyMapAttribute" id="@cdktn/provider-awscc.amplifygen3Environment.Amplifygen3EnvironmentWebAccessLogConfigCloudwatchLogsConfigOutputReference.getAnyMapAttribute"></a>

```typescript
public getAnyMapAttribute(terraformAttribute: string): {[ key: string ]: any}
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-awscc.amplifygen3Environment.Amplifygen3EnvironmentWebAccessLogConfigCloudwatchLogsConfigOutputReference.getAnyMapAttribute.parameter.terraformAttribute"></a>

- *Type:* string

---

##### `getBooleanAttribute` <a name="getBooleanAttribute" id="@cdktn/provider-awscc.amplifygen3Environment.Amplifygen3EnvironmentWebAccessLogConfigCloudwatchLogsConfigOutputReference.getBooleanAttribute"></a>

```typescript
public getBooleanAttribute(terraformAttribute: string): IResolvable
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-awscc.amplifygen3Environment.Amplifygen3EnvironmentWebAccessLogConfigCloudwatchLogsConfigOutputReference.getBooleanAttribute.parameter.terraformAttribute"></a>

- *Type:* string

---

##### `getBooleanMapAttribute` <a name="getBooleanMapAttribute" id="@cdktn/provider-awscc.amplifygen3Environment.Amplifygen3EnvironmentWebAccessLogConfigCloudwatchLogsConfigOutputReference.getBooleanMapAttribute"></a>

```typescript
public getBooleanMapAttribute(terraformAttribute: string): {[ key: string ]: boolean}
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-awscc.amplifygen3Environment.Amplifygen3EnvironmentWebAccessLogConfigCloudwatchLogsConfigOutputReference.getBooleanMapAttribute.parameter.terraformAttribute"></a>

- *Type:* string

---

##### `getListAttribute` <a name="getListAttribute" id="@cdktn/provider-awscc.amplifygen3Environment.Amplifygen3EnvironmentWebAccessLogConfigCloudwatchLogsConfigOutputReference.getListAttribute"></a>

```typescript
public getListAttribute(terraformAttribute: string): string[]
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-awscc.amplifygen3Environment.Amplifygen3EnvironmentWebAccessLogConfigCloudwatchLogsConfigOutputReference.getListAttribute.parameter.terraformAttribute"></a>

- *Type:* string

---

##### `getNumberAttribute` <a name="getNumberAttribute" id="@cdktn/provider-awscc.amplifygen3Environment.Amplifygen3EnvironmentWebAccessLogConfigCloudwatchLogsConfigOutputReference.getNumberAttribute"></a>

```typescript
public getNumberAttribute(terraformAttribute: string): number
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-awscc.amplifygen3Environment.Amplifygen3EnvironmentWebAccessLogConfigCloudwatchLogsConfigOutputReference.getNumberAttribute.parameter.terraformAttribute"></a>

- *Type:* string

---

##### `getNumberListAttribute` <a name="getNumberListAttribute" id="@cdktn/provider-awscc.amplifygen3Environment.Amplifygen3EnvironmentWebAccessLogConfigCloudwatchLogsConfigOutputReference.getNumberListAttribute"></a>

```typescript
public getNumberListAttribute(terraformAttribute: string): number[]
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-awscc.amplifygen3Environment.Amplifygen3EnvironmentWebAccessLogConfigCloudwatchLogsConfigOutputReference.getNumberListAttribute.parameter.terraformAttribute"></a>

- *Type:* string

---

##### `getNumberMapAttribute` <a name="getNumberMapAttribute" id="@cdktn/provider-awscc.amplifygen3Environment.Amplifygen3EnvironmentWebAccessLogConfigCloudwatchLogsConfigOutputReference.getNumberMapAttribute"></a>

```typescript
public getNumberMapAttribute(terraformAttribute: string): {[ key: string ]: number}
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-awscc.amplifygen3Environment.Amplifygen3EnvironmentWebAccessLogConfigCloudwatchLogsConfigOutputReference.getNumberMapAttribute.parameter.terraformAttribute"></a>

- *Type:* string

---

##### `getStringAttribute` <a name="getStringAttribute" id="@cdktn/provider-awscc.amplifygen3Environment.Amplifygen3EnvironmentWebAccessLogConfigCloudwatchLogsConfigOutputReference.getStringAttribute"></a>

```typescript
public getStringAttribute(terraformAttribute: string): string
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-awscc.amplifygen3Environment.Amplifygen3EnvironmentWebAccessLogConfigCloudwatchLogsConfigOutputReference.getStringAttribute.parameter.terraformAttribute"></a>

- *Type:* string

---

##### `getStringMapAttribute` <a name="getStringMapAttribute" id="@cdktn/provider-awscc.amplifygen3Environment.Amplifygen3EnvironmentWebAccessLogConfigCloudwatchLogsConfigOutputReference.getStringMapAttribute"></a>

```typescript
public getStringMapAttribute(terraformAttribute: string): {[ key: string ]: string}
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-awscc.amplifygen3Environment.Amplifygen3EnvironmentWebAccessLogConfigCloudwatchLogsConfigOutputReference.getStringMapAttribute.parameter.terraformAttribute"></a>

- *Type:* string

---

##### `interpolationForAttribute` <a name="interpolationForAttribute" id="@cdktn/provider-awscc.amplifygen3Environment.Amplifygen3EnvironmentWebAccessLogConfigCloudwatchLogsConfigOutputReference.interpolationForAttribute"></a>

```typescript
public interpolationForAttribute(property: string): IResolvable
```

###### `property`<sup>Required</sup> <a name="property" id="@cdktn/provider-awscc.amplifygen3Environment.Amplifygen3EnvironmentWebAccessLogConfigCloudwatchLogsConfigOutputReference.interpolationForAttribute.parameter.property"></a>

- *Type:* string

---

##### `resolve` <a name="resolve" id="@cdktn/provider-awscc.amplifygen3Environment.Amplifygen3EnvironmentWebAccessLogConfigCloudwatchLogsConfigOutputReference.resolve"></a>

```typescript
public resolve(_context: IResolveContext): any
```

Produce the Token's value at resolution time.

###### `_context`<sup>Required</sup> <a name="_context" id="@cdktn/provider-awscc.amplifygen3Environment.Amplifygen3EnvironmentWebAccessLogConfigCloudwatchLogsConfigOutputReference.resolve.parameter._context"></a>

- *Type:* cdktn.IResolveContext

---

##### `toString` <a name="toString" id="@cdktn/provider-awscc.amplifygen3Environment.Amplifygen3EnvironmentWebAccessLogConfigCloudwatchLogsConfigOutputReference.toString"></a>

```typescript
public toString(): string
```

Return a string representation of this resolvable object.

Returns a reversible string representation.

##### `resetSamplingRate` <a name="resetSamplingRate" id="@cdktn/provider-awscc.amplifygen3Environment.Amplifygen3EnvironmentWebAccessLogConfigCloudwatchLogsConfigOutputReference.resetSamplingRate"></a>

```typescript
public resetSamplingRate(): void
```

##### `resetStatus` <a name="resetStatus" id="@cdktn/provider-awscc.amplifygen3Environment.Amplifygen3EnvironmentWebAccessLogConfigCloudwatchLogsConfigOutputReference.resetStatus"></a>

```typescript
public resetStatus(): void
```


#### Properties <a name="Properties" id="Properties"></a>

| **Name** | **Type** | **Description** |
| --- | --- | --- |
| <code><a href="#@cdktn/provider-awscc.amplifygen3Environment.Amplifygen3EnvironmentWebAccessLogConfigCloudwatchLogsConfigOutputReference.property.creationStack">creationStack</a></code> | <code>string[]</code> | The creation stack of this resolvable which will be appended to errors thrown during resolution. |
| <code><a href="#@cdktn/provider-awscc.amplifygen3Environment.Amplifygen3EnvironmentWebAccessLogConfigCloudwatchLogsConfigOutputReference.property.fqn">fqn</a></code> | <code>string</code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.amplifygen3Environment.Amplifygen3EnvironmentWebAccessLogConfigCloudwatchLogsConfigOutputReference.property.logGroupArn">logGroupArn</a></code> | <code>string</code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.amplifygen3Environment.Amplifygen3EnvironmentWebAccessLogConfigCloudwatchLogsConfigOutputReference.property.samplingRateInput">samplingRateInput</a></code> | <code>number</code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.amplifygen3Environment.Amplifygen3EnvironmentWebAccessLogConfigCloudwatchLogsConfigOutputReference.property.statusInput">statusInput</a></code> | <code>string</code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.amplifygen3Environment.Amplifygen3EnvironmentWebAccessLogConfigCloudwatchLogsConfigOutputReference.property.samplingRate">samplingRate</a></code> | <code>number</code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.amplifygen3Environment.Amplifygen3EnvironmentWebAccessLogConfigCloudwatchLogsConfigOutputReference.property.status">status</a></code> | <code>string</code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.amplifygen3Environment.Amplifygen3EnvironmentWebAccessLogConfigCloudwatchLogsConfigOutputReference.property.internalValue">internalValue</a></code> | <code>cdktn.IResolvable \| <a href="#@cdktn/provider-awscc.amplifygen3Environment.Amplifygen3EnvironmentWebAccessLogConfigCloudwatchLogsConfig">Amplifygen3EnvironmentWebAccessLogConfigCloudwatchLogsConfig</a></code> | *No description.* |

---

##### `creationStack`<sup>Required</sup> <a name="creationStack" id="@cdktn/provider-awscc.amplifygen3Environment.Amplifygen3EnvironmentWebAccessLogConfigCloudwatchLogsConfigOutputReference.property.creationStack"></a>

```typescript
public readonly creationStack: string[];
```

- *Type:* string[]

The creation stack of this resolvable which will be appended to errors thrown during resolution.

If this returns an empty array the stack will not be attached.

---

##### `fqn`<sup>Required</sup> <a name="fqn" id="@cdktn/provider-awscc.amplifygen3Environment.Amplifygen3EnvironmentWebAccessLogConfigCloudwatchLogsConfigOutputReference.property.fqn"></a>

```typescript
public readonly fqn: string;
```

- *Type:* string

---

##### `logGroupArn`<sup>Required</sup> <a name="logGroupArn" id="@cdktn/provider-awscc.amplifygen3Environment.Amplifygen3EnvironmentWebAccessLogConfigCloudwatchLogsConfigOutputReference.property.logGroupArn"></a>

```typescript
public readonly logGroupArn: string;
```

- *Type:* string

---

##### `samplingRateInput`<sup>Optional</sup> <a name="samplingRateInput" id="@cdktn/provider-awscc.amplifygen3Environment.Amplifygen3EnvironmentWebAccessLogConfigCloudwatchLogsConfigOutputReference.property.samplingRateInput"></a>

```typescript
public readonly samplingRateInput: number;
```

- *Type:* number

---

##### `statusInput`<sup>Optional</sup> <a name="statusInput" id="@cdktn/provider-awscc.amplifygen3Environment.Amplifygen3EnvironmentWebAccessLogConfigCloudwatchLogsConfigOutputReference.property.statusInput"></a>

```typescript
public readonly statusInput: string;
```

- *Type:* string

---

##### `samplingRate`<sup>Required</sup> <a name="samplingRate" id="@cdktn/provider-awscc.amplifygen3Environment.Amplifygen3EnvironmentWebAccessLogConfigCloudwatchLogsConfigOutputReference.property.samplingRate"></a>

```typescript
public readonly samplingRate: number;
```

- *Type:* number

---

##### `status`<sup>Required</sup> <a name="status" id="@cdktn/provider-awscc.amplifygen3Environment.Amplifygen3EnvironmentWebAccessLogConfigCloudwatchLogsConfigOutputReference.property.status"></a>

```typescript
public readonly status: string;
```

- *Type:* string

---

##### `internalValue`<sup>Optional</sup> <a name="internalValue" id="@cdktn/provider-awscc.amplifygen3Environment.Amplifygen3EnvironmentWebAccessLogConfigCloudwatchLogsConfigOutputReference.property.internalValue"></a>

```typescript
public readonly internalValue: IResolvable | Amplifygen3EnvironmentWebAccessLogConfigCloudwatchLogsConfig;
```

- *Type:* cdktn.IResolvable | <a href="#@cdktn/provider-awscc.amplifygen3Environment.Amplifygen3EnvironmentWebAccessLogConfigCloudwatchLogsConfig">Amplifygen3EnvironmentWebAccessLogConfigCloudwatchLogsConfig</a>

---


### Amplifygen3EnvironmentWebAccessLogConfigOutputReference <a name="Amplifygen3EnvironmentWebAccessLogConfigOutputReference" id="@cdktn/provider-awscc.amplifygen3Environment.Amplifygen3EnvironmentWebAccessLogConfigOutputReference"></a>

#### Initializers <a name="Initializers" id="@cdktn/provider-awscc.amplifygen3Environment.Amplifygen3EnvironmentWebAccessLogConfigOutputReference.Initializer"></a>

```typescript
import { amplifygen3Environment } from '@cdktn/provider-awscc'

new amplifygen3Environment.Amplifygen3EnvironmentWebAccessLogConfigOutputReference(terraformResource: IInterpolatingParent, terraformAttribute: string)
```

| **Name** | **Type** | **Description** |
| --- | --- | --- |
| <code><a href="#@cdktn/provider-awscc.amplifygen3Environment.Amplifygen3EnvironmentWebAccessLogConfigOutputReference.Initializer.parameter.terraformResource">terraformResource</a></code> | <code>cdktn.IInterpolatingParent</code> | The parent resource. |
| <code><a href="#@cdktn/provider-awscc.amplifygen3Environment.Amplifygen3EnvironmentWebAccessLogConfigOutputReference.Initializer.parameter.terraformAttribute">terraformAttribute</a></code> | <code>string</code> | The attribute on the parent resource this class is referencing. |

---

##### `terraformResource`<sup>Required</sup> <a name="terraformResource" id="@cdktn/provider-awscc.amplifygen3Environment.Amplifygen3EnvironmentWebAccessLogConfigOutputReference.Initializer.parameter.terraformResource"></a>

- *Type:* cdktn.IInterpolatingParent

The parent resource.

---

##### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-awscc.amplifygen3Environment.Amplifygen3EnvironmentWebAccessLogConfigOutputReference.Initializer.parameter.terraformAttribute"></a>

- *Type:* string

The attribute on the parent resource this class is referencing.

---

#### Methods <a name="Methods" id="Methods"></a>

| **Name** | **Description** |
| --- | --- |
| <code><a href="#@cdktn/provider-awscc.amplifygen3Environment.Amplifygen3EnvironmentWebAccessLogConfigOutputReference.computeFqn">computeFqn</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.amplifygen3Environment.Amplifygen3EnvironmentWebAccessLogConfigOutputReference.getAnyMapAttribute">getAnyMapAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.amplifygen3Environment.Amplifygen3EnvironmentWebAccessLogConfigOutputReference.getBooleanAttribute">getBooleanAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.amplifygen3Environment.Amplifygen3EnvironmentWebAccessLogConfigOutputReference.getBooleanMapAttribute">getBooleanMapAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.amplifygen3Environment.Amplifygen3EnvironmentWebAccessLogConfigOutputReference.getListAttribute">getListAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.amplifygen3Environment.Amplifygen3EnvironmentWebAccessLogConfigOutputReference.getNumberAttribute">getNumberAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.amplifygen3Environment.Amplifygen3EnvironmentWebAccessLogConfigOutputReference.getNumberListAttribute">getNumberListAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.amplifygen3Environment.Amplifygen3EnvironmentWebAccessLogConfigOutputReference.getNumberMapAttribute">getNumberMapAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.amplifygen3Environment.Amplifygen3EnvironmentWebAccessLogConfigOutputReference.getStringAttribute">getStringAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.amplifygen3Environment.Amplifygen3EnvironmentWebAccessLogConfigOutputReference.getStringMapAttribute">getStringMapAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.amplifygen3Environment.Amplifygen3EnvironmentWebAccessLogConfigOutputReference.interpolationForAttribute">interpolationForAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.amplifygen3Environment.Amplifygen3EnvironmentWebAccessLogConfigOutputReference.resolve">resolve</a></code> | Produce the Token's value at resolution time. |
| <code><a href="#@cdktn/provider-awscc.amplifygen3Environment.Amplifygen3EnvironmentWebAccessLogConfigOutputReference.toString">toString</a></code> | Return a string representation of this resolvable object. |
| <code><a href="#@cdktn/provider-awscc.amplifygen3Environment.Amplifygen3EnvironmentWebAccessLogConfigOutputReference.putCloudwatchLogsConfig">putCloudwatchLogsConfig</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.amplifygen3Environment.Amplifygen3EnvironmentWebAccessLogConfigOutputReference.putS3Config">putS3Config</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.amplifygen3Environment.Amplifygen3EnvironmentWebAccessLogConfigOutputReference.resetCloudwatchLogsConfig">resetCloudwatchLogsConfig</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.amplifygen3Environment.Amplifygen3EnvironmentWebAccessLogConfigOutputReference.resetS3Config">resetS3Config</a></code> | *No description.* |

---

##### `computeFqn` <a name="computeFqn" id="@cdktn/provider-awscc.amplifygen3Environment.Amplifygen3EnvironmentWebAccessLogConfigOutputReference.computeFqn"></a>

```typescript
public computeFqn(): string
```

##### `getAnyMapAttribute` <a name="getAnyMapAttribute" id="@cdktn/provider-awscc.amplifygen3Environment.Amplifygen3EnvironmentWebAccessLogConfigOutputReference.getAnyMapAttribute"></a>

```typescript
public getAnyMapAttribute(terraformAttribute: string): {[ key: string ]: any}
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-awscc.amplifygen3Environment.Amplifygen3EnvironmentWebAccessLogConfigOutputReference.getAnyMapAttribute.parameter.terraformAttribute"></a>

- *Type:* string

---

##### `getBooleanAttribute` <a name="getBooleanAttribute" id="@cdktn/provider-awscc.amplifygen3Environment.Amplifygen3EnvironmentWebAccessLogConfigOutputReference.getBooleanAttribute"></a>

```typescript
public getBooleanAttribute(terraformAttribute: string): IResolvable
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-awscc.amplifygen3Environment.Amplifygen3EnvironmentWebAccessLogConfigOutputReference.getBooleanAttribute.parameter.terraformAttribute"></a>

- *Type:* string

---

##### `getBooleanMapAttribute` <a name="getBooleanMapAttribute" id="@cdktn/provider-awscc.amplifygen3Environment.Amplifygen3EnvironmentWebAccessLogConfigOutputReference.getBooleanMapAttribute"></a>

```typescript
public getBooleanMapAttribute(terraformAttribute: string): {[ key: string ]: boolean}
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-awscc.amplifygen3Environment.Amplifygen3EnvironmentWebAccessLogConfigOutputReference.getBooleanMapAttribute.parameter.terraformAttribute"></a>

- *Type:* string

---

##### `getListAttribute` <a name="getListAttribute" id="@cdktn/provider-awscc.amplifygen3Environment.Amplifygen3EnvironmentWebAccessLogConfigOutputReference.getListAttribute"></a>

```typescript
public getListAttribute(terraformAttribute: string): string[]
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-awscc.amplifygen3Environment.Amplifygen3EnvironmentWebAccessLogConfigOutputReference.getListAttribute.parameter.terraformAttribute"></a>

- *Type:* string

---

##### `getNumberAttribute` <a name="getNumberAttribute" id="@cdktn/provider-awscc.amplifygen3Environment.Amplifygen3EnvironmentWebAccessLogConfigOutputReference.getNumberAttribute"></a>

```typescript
public getNumberAttribute(terraformAttribute: string): number
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-awscc.amplifygen3Environment.Amplifygen3EnvironmentWebAccessLogConfigOutputReference.getNumberAttribute.parameter.terraformAttribute"></a>

- *Type:* string

---

##### `getNumberListAttribute` <a name="getNumberListAttribute" id="@cdktn/provider-awscc.amplifygen3Environment.Amplifygen3EnvironmentWebAccessLogConfigOutputReference.getNumberListAttribute"></a>

```typescript
public getNumberListAttribute(terraformAttribute: string): number[]
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-awscc.amplifygen3Environment.Amplifygen3EnvironmentWebAccessLogConfigOutputReference.getNumberListAttribute.parameter.terraformAttribute"></a>

- *Type:* string

---

##### `getNumberMapAttribute` <a name="getNumberMapAttribute" id="@cdktn/provider-awscc.amplifygen3Environment.Amplifygen3EnvironmentWebAccessLogConfigOutputReference.getNumberMapAttribute"></a>

```typescript
public getNumberMapAttribute(terraformAttribute: string): {[ key: string ]: number}
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-awscc.amplifygen3Environment.Amplifygen3EnvironmentWebAccessLogConfigOutputReference.getNumberMapAttribute.parameter.terraformAttribute"></a>

- *Type:* string

---

##### `getStringAttribute` <a name="getStringAttribute" id="@cdktn/provider-awscc.amplifygen3Environment.Amplifygen3EnvironmentWebAccessLogConfigOutputReference.getStringAttribute"></a>

```typescript
public getStringAttribute(terraformAttribute: string): string
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-awscc.amplifygen3Environment.Amplifygen3EnvironmentWebAccessLogConfigOutputReference.getStringAttribute.parameter.terraformAttribute"></a>

- *Type:* string

---

##### `getStringMapAttribute` <a name="getStringMapAttribute" id="@cdktn/provider-awscc.amplifygen3Environment.Amplifygen3EnvironmentWebAccessLogConfigOutputReference.getStringMapAttribute"></a>

```typescript
public getStringMapAttribute(terraformAttribute: string): {[ key: string ]: string}
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-awscc.amplifygen3Environment.Amplifygen3EnvironmentWebAccessLogConfigOutputReference.getStringMapAttribute.parameter.terraformAttribute"></a>

- *Type:* string

---

##### `interpolationForAttribute` <a name="interpolationForAttribute" id="@cdktn/provider-awscc.amplifygen3Environment.Amplifygen3EnvironmentWebAccessLogConfigOutputReference.interpolationForAttribute"></a>

```typescript
public interpolationForAttribute(property: string): IResolvable
```

###### `property`<sup>Required</sup> <a name="property" id="@cdktn/provider-awscc.amplifygen3Environment.Amplifygen3EnvironmentWebAccessLogConfigOutputReference.interpolationForAttribute.parameter.property"></a>

- *Type:* string

---

##### `resolve` <a name="resolve" id="@cdktn/provider-awscc.amplifygen3Environment.Amplifygen3EnvironmentWebAccessLogConfigOutputReference.resolve"></a>

```typescript
public resolve(_context: IResolveContext): any
```

Produce the Token's value at resolution time.

###### `_context`<sup>Required</sup> <a name="_context" id="@cdktn/provider-awscc.amplifygen3Environment.Amplifygen3EnvironmentWebAccessLogConfigOutputReference.resolve.parameter._context"></a>

- *Type:* cdktn.IResolveContext

---

##### `toString` <a name="toString" id="@cdktn/provider-awscc.amplifygen3Environment.Amplifygen3EnvironmentWebAccessLogConfigOutputReference.toString"></a>

```typescript
public toString(): string
```

Return a string representation of this resolvable object.

Returns a reversible string representation.

##### `putCloudwatchLogsConfig` <a name="putCloudwatchLogsConfig" id="@cdktn/provider-awscc.amplifygen3Environment.Amplifygen3EnvironmentWebAccessLogConfigOutputReference.putCloudwatchLogsConfig"></a>

```typescript
public putCloudwatchLogsConfig(value: Amplifygen3EnvironmentWebAccessLogConfigCloudwatchLogsConfig): void
```

###### `value`<sup>Required</sup> <a name="value" id="@cdktn/provider-awscc.amplifygen3Environment.Amplifygen3EnvironmentWebAccessLogConfigOutputReference.putCloudwatchLogsConfig.parameter.value"></a>

- *Type:* <a href="#@cdktn/provider-awscc.amplifygen3Environment.Amplifygen3EnvironmentWebAccessLogConfigCloudwatchLogsConfig">Amplifygen3EnvironmentWebAccessLogConfigCloudwatchLogsConfig</a>

---

##### `putS3Config` <a name="putS3Config" id="@cdktn/provider-awscc.amplifygen3Environment.Amplifygen3EnvironmentWebAccessLogConfigOutputReference.putS3Config"></a>

```typescript
public putS3Config(value: Amplifygen3EnvironmentWebAccessLogConfigS3Config): void
```

###### `value`<sup>Required</sup> <a name="value" id="@cdktn/provider-awscc.amplifygen3Environment.Amplifygen3EnvironmentWebAccessLogConfigOutputReference.putS3Config.parameter.value"></a>

- *Type:* <a href="#@cdktn/provider-awscc.amplifygen3Environment.Amplifygen3EnvironmentWebAccessLogConfigS3Config">Amplifygen3EnvironmentWebAccessLogConfigS3Config</a>

---

##### `resetCloudwatchLogsConfig` <a name="resetCloudwatchLogsConfig" id="@cdktn/provider-awscc.amplifygen3Environment.Amplifygen3EnvironmentWebAccessLogConfigOutputReference.resetCloudwatchLogsConfig"></a>

```typescript
public resetCloudwatchLogsConfig(): void
```

##### `resetS3Config` <a name="resetS3Config" id="@cdktn/provider-awscc.amplifygen3Environment.Amplifygen3EnvironmentWebAccessLogConfigOutputReference.resetS3Config"></a>

```typescript
public resetS3Config(): void
```


#### Properties <a name="Properties" id="Properties"></a>

| **Name** | **Type** | **Description** |
| --- | --- | --- |
| <code><a href="#@cdktn/provider-awscc.amplifygen3Environment.Amplifygen3EnvironmentWebAccessLogConfigOutputReference.property.creationStack">creationStack</a></code> | <code>string[]</code> | The creation stack of this resolvable which will be appended to errors thrown during resolution. |
| <code><a href="#@cdktn/provider-awscc.amplifygen3Environment.Amplifygen3EnvironmentWebAccessLogConfigOutputReference.property.fqn">fqn</a></code> | <code>string</code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.amplifygen3Environment.Amplifygen3EnvironmentWebAccessLogConfigOutputReference.property.cloudwatchLogsConfig">cloudwatchLogsConfig</a></code> | <code><a href="#@cdktn/provider-awscc.amplifygen3Environment.Amplifygen3EnvironmentWebAccessLogConfigCloudwatchLogsConfigOutputReference">Amplifygen3EnvironmentWebAccessLogConfigCloudwatchLogsConfigOutputReference</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.amplifygen3Environment.Amplifygen3EnvironmentWebAccessLogConfigOutputReference.property.s3Config">s3Config</a></code> | <code><a href="#@cdktn/provider-awscc.amplifygen3Environment.Amplifygen3EnvironmentWebAccessLogConfigS3ConfigOutputReference">Amplifygen3EnvironmentWebAccessLogConfigS3ConfigOutputReference</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.amplifygen3Environment.Amplifygen3EnvironmentWebAccessLogConfigOutputReference.property.cloudwatchLogsConfigInput">cloudwatchLogsConfigInput</a></code> | <code>cdktn.IResolvable \| <a href="#@cdktn/provider-awscc.amplifygen3Environment.Amplifygen3EnvironmentWebAccessLogConfigCloudwatchLogsConfig">Amplifygen3EnvironmentWebAccessLogConfigCloudwatchLogsConfig</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.amplifygen3Environment.Amplifygen3EnvironmentWebAccessLogConfigOutputReference.property.s3ConfigInput">s3ConfigInput</a></code> | <code>cdktn.IResolvable \| <a href="#@cdktn/provider-awscc.amplifygen3Environment.Amplifygen3EnvironmentWebAccessLogConfigS3Config">Amplifygen3EnvironmentWebAccessLogConfigS3Config</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.amplifygen3Environment.Amplifygen3EnvironmentWebAccessLogConfigOutputReference.property.internalValue">internalValue</a></code> | <code>cdktn.IResolvable \| <a href="#@cdktn/provider-awscc.amplifygen3Environment.Amplifygen3EnvironmentWebAccessLogConfig">Amplifygen3EnvironmentWebAccessLogConfig</a></code> | *No description.* |

---

##### `creationStack`<sup>Required</sup> <a name="creationStack" id="@cdktn/provider-awscc.amplifygen3Environment.Amplifygen3EnvironmentWebAccessLogConfigOutputReference.property.creationStack"></a>

```typescript
public readonly creationStack: string[];
```

- *Type:* string[]

The creation stack of this resolvable which will be appended to errors thrown during resolution.

If this returns an empty array the stack will not be attached.

---

##### `fqn`<sup>Required</sup> <a name="fqn" id="@cdktn/provider-awscc.amplifygen3Environment.Amplifygen3EnvironmentWebAccessLogConfigOutputReference.property.fqn"></a>

```typescript
public readonly fqn: string;
```

- *Type:* string

---

##### `cloudwatchLogsConfig`<sup>Required</sup> <a name="cloudwatchLogsConfig" id="@cdktn/provider-awscc.amplifygen3Environment.Amplifygen3EnvironmentWebAccessLogConfigOutputReference.property.cloudwatchLogsConfig"></a>

```typescript
public readonly cloudwatchLogsConfig: Amplifygen3EnvironmentWebAccessLogConfigCloudwatchLogsConfigOutputReference;
```

- *Type:* <a href="#@cdktn/provider-awscc.amplifygen3Environment.Amplifygen3EnvironmentWebAccessLogConfigCloudwatchLogsConfigOutputReference">Amplifygen3EnvironmentWebAccessLogConfigCloudwatchLogsConfigOutputReference</a>

---

##### `s3Config`<sup>Required</sup> <a name="s3Config" id="@cdktn/provider-awscc.amplifygen3Environment.Amplifygen3EnvironmentWebAccessLogConfigOutputReference.property.s3Config"></a>

```typescript
public readonly s3Config: Amplifygen3EnvironmentWebAccessLogConfigS3ConfigOutputReference;
```

- *Type:* <a href="#@cdktn/provider-awscc.amplifygen3Environment.Amplifygen3EnvironmentWebAccessLogConfigS3ConfigOutputReference">Amplifygen3EnvironmentWebAccessLogConfigS3ConfigOutputReference</a>

---

##### `cloudwatchLogsConfigInput`<sup>Optional</sup> <a name="cloudwatchLogsConfigInput" id="@cdktn/provider-awscc.amplifygen3Environment.Amplifygen3EnvironmentWebAccessLogConfigOutputReference.property.cloudwatchLogsConfigInput"></a>

```typescript
public readonly cloudwatchLogsConfigInput: IResolvable | Amplifygen3EnvironmentWebAccessLogConfigCloudwatchLogsConfig;
```

- *Type:* cdktn.IResolvable | <a href="#@cdktn/provider-awscc.amplifygen3Environment.Amplifygen3EnvironmentWebAccessLogConfigCloudwatchLogsConfig">Amplifygen3EnvironmentWebAccessLogConfigCloudwatchLogsConfig</a>

---

##### `s3ConfigInput`<sup>Optional</sup> <a name="s3ConfigInput" id="@cdktn/provider-awscc.amplifygen3Environment.Amplifygen3EnvironmentWebAccessLogConfigOutputReference.property.s3ConfigInput"></a>

```typescript
public readonly s3ConfigInput: IResolvable | Amplifygen3EnvironmentWebAccessLogConfigS3Config;
```

- *Type:* cdktn.IResolvable | <a href="#@cdktn/provider-awscc.amplifygen3Environment.Amplifygen3EnvironmentWebAccessLogConfigS3Config">Amplifygen3EnvironmentWebAccessLogConfigS3Config</a>

---

##### `internalValue`<sup>Optional</sup> <a name="internalValue" id="@cdktn/provider-awscc.amplifygen3Environment.Amplifygen3EnvironmentWebAccessLogConfigOutputReference.property.internalValue"></a>

```typescript
public readonly internalValue: IResolvable | Amplifygen3EnvironmentWebAccessLogConfig;
```

- *Type:* cdktn.IResolvable | <a href="#@cdktn/provider-awscc.amplifygen3Environment.Amplifygen3EnvironmentWebAccessLogConfig">Amplifygen3EnvironmentWebAccessLogConfig</a>

---


### Amplifygen3EnvironmentWebAccessLogConfigS3ConfigOutputReference <a name="Amplifygen3EnvironmentWebAccessLogConfigS3ConfigOutputReference" id="@cdktn/provider-awscc.amplifygen3Environment.Amplifygen3EnvironmentWebAccessLogConfigS3ConfigOutputReference"></a>

#### Initializers <a name="Initializers" id="@cdktn/provider-awscc.amplifygen3Environment.Amplifygen3EnvironmentWebAccessLogConfigS3ConfigOutputReference.Initializer"></a>

```typescript
import { amplifygen3Environment } from '@cdktn/provider-awscc'

new amplifygen3Environment.Amplifygen3EnvironmentWebAccessLogConfigS3ConfigOutputReference(terraformResource: IInterpolatingParent, terraformAttribute: string)
```

| **Name** | **Type** | **Description** |
| --- | --- | --- |
| <code><a href="#@cdktn/provider-awscc.amplifygen3Environment.Amplifygen3EnvironmentWebAccessLogConfigS3ConfigOutputReference.Initializer.parameter.terraformResource">terraformResource</a></code> | <code>cdktn.IInterpolatingParent</code> | The parent resource. |
| <code><a href="#@cdktn/provider-awscc.amplifygen3Environment.Amplifygen3EnvironmentWebAccessLogConfigS3ConfigOutputReference.Initializer.parameter.terraformAttribute">terraformAttribute</a></code> | <code>string</code> | The attribute on the parent resource this class is referencing. |

---

##### `terraformResource`<sup>Required</sup> <a name="terraformResource" id="@cdktn/provider-awscc.amplifygen3Environment.Amplifygen3EnvironmentWebAccessLogConfigS3ConfigOutputReference.Initializer.parameter.terraformResource"></a>

- *Type:* cdktn.IInterpolatingParent

The parent resource.

---

##### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-awscc.amplifygen3Environment.Amplifygen3EnvironmentWebAccessLogConfigS3ConfigOutputReference.Initializer.parameter.terraformAttribute"></a>

- *Type:* string

The attribute on the parent resource this class is referencing.

---

#### Methods <a name="Methods" id="Methods"></a>

| **Name** | **Description** |
| --- | --- |
| <code><a href="#@cdktn/provider-awscc.amplifygen3Environment.Amplifygen3EnvironmentWebAccessLogConfigS3ConfigOutputReference.computeFqn">computeFqn</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.amplifygen3Environment.Amplifygen3EnvironmentWebAccessLogConfigS3ConfigOutputReference.getAnyMapAttribute">getAnyMapAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.amplifygen3Environment.Amplifygen3EnvironmentWebAccessLogConfigS3ConfigOutputReference.getBooleanAttribute">getBooleanAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.amplifygen3Environment.Amplifygen3EnvironmentWebAccessLogConfigS3ConfigOutputReference.getBooleanMapAttribute">getBooleanMapAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.amplifygen3Environment.Amplifygen3EnvironmentWebAccessLogConfigS3ConfigOutputReference.getListAttribute">getListAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.amplifygen3Environment.Amplifygen3EnvironmentWebAccessLogConfigS3ConfigOutputReference.getNumberAttribute">getNumberAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.amplifygen3Environment.Amplifygen3EnvironmentWebAccessLogConfigS3ConfigOutputReference.getNumberListAttribute">getNumberListAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.amplifygen3Environment.Amplifygen3EnvironmentWebAccessLogConfigS3ConfigOutputReference.getNumberMapAttribute">getNumberMapAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.amplifygen3Environment.Amplifygen3EnvironmentWebAccessLogConfigS3ConfigOutputReference.getStringAttribute">getStringAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.amplifygen3Environment.Amplifygen3EnvironmentWebAccessLogConfigS3ConfigOutputReference.getStringMapAttribute">getStringMapAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.amplifygen3Environment.Amplifygen3EnvironmentWebAccessLogConfigS3ConfigOutputReference.interpolationForAttribute">interpolationForAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.amplifygen3Environment.Amplifygen3EnvironmentWebAccessLogConfigS3ConfigOutputReference.resolve">resolve</a></code> | Produce the Token's value at resolution time. |
| <code><a href="#@cdktn/provider-awscc.amplifygen3Environment.Amplifygen3EnvironmentWebAccessLogConfigS3ConfigOutputReference.toString">toString</a></code> | Return a string representation of this resolvable object. |
| <code><a href="#@cdktn/provider-awscc.amplifygen3Environment.Amplifygen3EnvironmentWebAccessLogConfigS3ConfigOutputReference.resetBucketArn">resetBucketArn</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.amplifygen3Environment.Amplifygen3EnvironmentWebAccessLogConfigS3ConfigOutputReference.resetSamplingRate">resetSamplingRate</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.amplifygen3Environment.Amplifygen3EnvironmentWebAccessLogConfigS3ConfigOutputReference.resetStatus">resetStatus</a></code> | *No description.* |

---

##### `computeFqn` <a name="computeFqn" id="@cdktn/provider-awscc.amplifygen3Environment.Amplifygen3EnvironmentWebAccessLogConfigS3ConfigOutputReference.computeFqn"></a>

```typescript
public computeFqn(): string
```

##### `getAnyMapAttribute` <a name="getAnyMapAttribute" id="@cdktn/provider-awscc.amplifygen3Environment.Amplifygen3EnvironmentWebAccessLogConfigS3ConfigOutputReference.getAnyMapAttribute"></a>

```typescript
public getAnyMapAttribute(terraformAttribute: string): {[ key: string ]: any}
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-awscc.amplifygen3Environment.Amplifygen3EnvironmentWebAccessLogConfigS3ConfigOutputReference.getAnyMapAttribute.parameter.terraformAttribute"></a>

- *Type:* string

---

##### `getBooleanAttribute` <a name="getBooleanAttribute" id="@cdktn/provider-awscc.amplifygen3Environment.Amplifygen3EnvironmentWebAccessLogConfigS3ConfigOutputReference.getBooleanAttribute"></a>

```typescript
public getBooleanAttribute(terraformAttribute: string): IResolvable
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-awscc.amplifygen3Environment.Amplifygen3EnvironmentWebAccessLogConfigS3ConfigOutputReference.getBooleanAttribute.parameter.terraformAttribute"></a>

- *Type:* string

---

##### `getBooleanMapAttribute` <a name="getBooleanMapAttribute" id="@cdktn/provider-awscc.amplifygen3Environment.Amplifygen3EnvironmentWebAccessLogConfigS3ConfigOutputReference.getBooleanMapAttribute"></a>

```typescript
public getBooleanMapAttribute(terraformAttribute: string): {[ key: string ]: boolean}
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-awscc.amplifygen3Environment.Amplifygen3EnvironmentWebAccessLogConfigS3ConfigOutputReference.getBooleanMapAttribute.parameter.terraformAttribute"></a>

- *Type:* string

---

##### `getListAttribute` <a name="getListAttribute" id="@cdktn/provider-awscc.amplifygen3Environment.Amplifygen3EnvironmentWebAccessLogConfigS3ConfigOutputReference.getListAttribute"></a>

```typescript
public getListAttribute(terraformAttribute: string): string[]
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-awscc.amplifygen3Environment.Amplifygen3EnvironmentWebAccessLogConfigS3ConfigOutputReference.getListAttribute.parameter.terraformAttribute"></a>

- *Type:* string

---

##### `getNumberAttribute` <a name="getNumberAttribute" id="@cdktn/provider-awscc.amplifygen3Environment.Amplifygen3EnvironmentWebAccessLogConfigS3ConfigOutputReference.getNumberAttribute"></a>

```typescript
public getNumberAttribute(terraformAttribute: string): number
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-awscc.amplifygen3Environment.Amplifygen3EnvironmentWebAccessLogConfigS3ConfigOutputReference.getNumberAttribute.parameter.terraformAttribute"></a>

- *Type:* string

---

##### `getNumberListAttribute` <a name="getNumberListAttribute" id="@cdktn/provider-awscc.amplifygen3Environment.Amplifygen3EnvironmentWebAccessLogConfigS3ConfigOutputReference.getNumberListAttribute"></a>

```typescript
public getNumberListAttribute(terraformAttribute: string): number[]
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-awscc.amplifygen3Environment.Amplifygen3EnvironmentWebAccessLogConfigS3ConfigOutputReference.getNumberListAttribute.parameter.terraformAttribute"></a>

- *Type:* string

---

##### `getNumberMapAttribute` <a name="getNumberMapAttribute" id="@cdktn/provider-awscc.amplifygen3Environment.Amplifygen3EnvironmentWebAccessLogConfigS3ConfigOutputReference.getNumberMapAttribute"></a>

```typescript
public getNumberMapAttribute(terraformAttribute: string): {[ key: string ]: number}
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-awscc.amplifygen3Environment.Amplifygen3EnvironmentWebAccessLogConfigS3ConfigOutputReference.getNumberMapAttribute.parameter.terraformAttribute"></a>

- *Type:* string

---

##### `getStringAttribute` <a name="getStringAttribute" id="@cdktn/provider-awscc.amplifygen3Environment.Amplifygen3EnvironmentWebAccessLogConfigS3ConfigOutputReference.getStringAttribute"></a>

```typescript
public getStringAttribute(terraformAttribute: string): string
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-awscc.amplifygen3Environment.Amplifygen3EnvironmentWebAccessLogConfigS3ConfigOutputReference.getStringAttribute.parameter.terraformAttribute"></a>

- *Type:* string

---

##### `getStringMapAttribute` <a name="getStringMapAttribute" id="@cdktn/provider-awscc.amplifygen3Environment.Amplifygen3EnvironmentWebAccessLogConfigS3ConfigOutputReference.getStringMapAttribute"></a>

```typescript
public getStringMapAttribute(terraformAttribute: string): {[ key: string ]: string}
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-awscc.amplifygen3Environment.Amplifygen3EnvironmentWebAccessLogConfigS3ConfigOutputReference.getStringMapAttribute.parameter.terraformAttribute"></a>

- *Type:* string

---

##### `interpolationForAttribute` <a name="interpolationForAttribute" id="@cdktn/provider-awscc.amplifygen3Environment.Amplifygen3EnvironmentWebAccessLogConfigS3ConfigOutputReference.interpolationForAttribute"></a>

```typescript
public interpolationForAttribute(property: string): IResolvable
```

###### `property`<sup>Required</sup> <a name="property" id="@cdktn/provider-awscc.amplifygen3Environment.Amplifygen3EnvironmentWebAccessLogConfigS3ConfigOutputReference.interpolationForAttribute.parameter.property"></a>

- *Type:* string

---

##### `resolve` <a name="resolve" id="@cdktn/provider-awscc.amplifygen3Environment.Amplifygen3EnvironmentWebAccessLogConfigS3ConfigOutputReference.resolve"></a>

```typescript
public resolve(_context: IResolveContext): any
```

Produce the Token's value at resolution time.

###### `_context`<sup>Required</sup> <a name="_context" id="@cdktn/provider-awscc.amplifygen3Environment.Amplifygen3EnvironmentWebAccessLogConfigS3ConfigOutputReference.resolve.parameter._context"></a>

- *Type:* cdktn.IResolveContext

---

##### `toString` <a name="toString" id="@cdktn/provider-awscc.amplifygen3Environment.Amplifygen3EnvironmentWebAccessLogConfigS3ConfigOutputReference.toString"></a>

```typescript
public toString(): string
```

Return a string representation of this resolvable object.

Returns a reversible string representation.

##### `resetBucketArn` <a name="resetBucketArn" id="@cdktn/provider-awscc.amplifygen3Environment.Amplifygen3EnvironmentWebAccessLogConfigS3ConfigOutputReference.resetBucketArn"></a>

```typescript
public resetBucketArn(): void
```

##### `resetSamplingRate` <a name="resetSamplingRate" id="@cdktn/provider-awscc.amplifygen3Environment.Amplifygen3EnvironmentWebAccessLogConfigS3ConfigOutputReference.resetSamplingRate"></a>

```typescript
public resetSamplingRate(): void
```

##### `resetStatus` <a name="resetStatus" id="@cdktn/provider-awscc.amplifygen3Environment.Amplifygen3EnvironmentWebAccessLogConfigS3ConfigOutputReference.resetStatus"></a>

```typescript
public resetStatus(): void
```


#### Properties <a name="Properties" id="Properties"></a>

| **Name** | **Type** | **Description** |
| --- | --- | --- |
| <code><a href="#@cdktn/provider-awscc.amplifygen3Environment.Amplifygen3EnvironmentWebAccessLogConfigS3ConfigOutputReference.property.creationStack">creationStack</a></code> | <code>string[]</code> | The creation stack of this resolvable which will be appended to errors thrown during resolution. |
| <code><a href="#@cdktn/provider-awscc.amplifygen3Environment.Amplifygen3EnvironmentWebAccessLogConfigS3ConfigOutputReference.property.fqn">fqn</a></code> | <code>string</code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.amplifygen3Environment.Amplifygen3EnvironmentWebAccessLogConfigS3ConfigOutputReference.property.bucketArnInput">bucketArnInput</a></code> | <code>string</code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.amplifygen3Environment.Amplifygen3EnvironmentWebAccessLogConfigS3ConfigOutputReference.property.samplingRateInput">samplingRateInput</a></code> | <code>number</code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.amplifygen3Environment.Amplifygen3EnvironmentWebAccessLogConfigS3ConfigOutputReference.property.statusInput">statusInput</a></code> | <code>string</code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.amplifygen3Environment.Amplifygen3EnvironmentWebAccessLogConfigS3ConfigOutputReference.property.bucketArn">bucketArn</a></code> | <code>string</code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.amplifygen3Environment.Amplifygen3EnvironmentWebAccessLogConfigS3ConfigOutputReference.property.samplingRate">samplingRate</a></code> | <code>number</code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.amplifygen3Environment.Amplifygen3EnvironmentWebAccessLogConfigS3ConfigOutputReference.property.status">status</a></code> | <code>string</code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.amplifygen3Environment.Amplifygen3EnvironmentWebAccessLogConfigS3ConfigOutputReference.property.internalValue">internalValue</a></code> | <code>cdktn.IResolvable \| <a href="#@cdktn/provider-awscc.amplifygen3Environment.Amplifygen3EnvironmentWebAccessLogConfigS3Config">Amplifygen3EnvironmentWebAccessLogConfigS3Config</a></code> | *No description.* |

---

##### `creationStack`<sup>Required</sup> <a name="creationStack" id="@cdktn/provider-awscc.amplifygen3Environment.Amplifygen3EnvironmentWebAccessLogConfigS3ConfigOutputReference.property.creationStack"></a>

```typescript
public readonly creationStack: string[];
```

- *Type:* string[]

The creation stack of this resolvable which will be appended to errors thrown during resolution.

If this returns an empty array the stack will not be attached.

---

##### `fqn`<sup>Required</sup> <a name="fqn" id="@cdktn/provider-awscc.amplifygen3Environment.Amplifygen3EnvironmentWebAccessLogConfigS3ConfigOutputReference.property.fqn"></a>

```typescript
public readonly fqn: string;
```

- *Type:* string

---

##### `bucketArnInput`<sup>Optional</sup> <a name="bucketArnInput" id="@cdktn/provider-awscc.amplifygen3Environment.Amplifygen3EnvironmentWebAccessLogConfigS3ConfigOutputReference.property.bucketArnInput"></a>

```typescript
public readonly bucketArnInput: string;
```

- *Type:* string

---

##### `samplingRateInput`<sup>Optional</sup> <a name="samplingRateInput" id="@cdktn/provider-awscc.amplifygen3Environment.Amplifygen3EnvironmentWebAccessLogConfigS3ConfigOutputReference.property.samplingRateInput"></a>

```typescript
public readonly samplingRateInput: number;
```

- *Type:* number

---

##### `statusInput`<sup>Optional</sup> <a name="statusInput" id="@cdktn/provider-awscc.amplifygen3Environment.Amplifygen3EnvironmentWebAccessLogConfigS3ConfigOutputReference.property.statusInput"></a>

```typescript
public readonly statusInput: string;
```

- *Type:* string

---

##### `bucketArn`<sup>Required</sup> <a name="bucketArn" id="@cdktn/provider-awscc.amplifygen3Environment.Amplifygen3EnvironmentWebAccessLogConfigS3ConfigOutputReference.property.bucketArn"></a>

```typescript
public readonly bucketArn: string;
```

- *Type:* string

---

##### `samplingRate`<sup>Required</sup> <a name="samplingRate" id="@cdktn/provider-awscc.amplifygen3Environment.Amplifygen3EnvironmentWebAccessLogConfigS3ConfigOutputReference.property.samplingRate"></a>

```typescript
public readonly samplingRate: number;
```

- *Type:* number

---

##### `status`<sup>Required</sup> <a name="status" id="@cdktn/provider-awscc.amplifygen3Environment.Amplifygen3EnvironmentWebAccessLogConfigS3ConfigOutputReference.property.status"></a>

```typescript
public readonly status: string;
```

- *Type:* string

---

##### `internalValue`<sup>Optional</sup> <a name="internalValue" id="@cdktn/provider-awscc.amplifygen3Environment.Amplifygen3EnvironmentWebAccessLogConfigS3ConfigOutputReference.property.internalValue"></a>

```typescript
public readonly internalValue: IResolvable | Amplifygen3EnvironmentWebAccessLogConfigS3Config;
```

- *Type:* cdktn.IResolvable | <a href="#@cdktn/provider-awscc.amplifygen3Environment.Amplifygen3EnvironmentWebAccessLogConfigS3Config">Amplifygen3EnvironmentWebAccessLogConfigS3Config</a>

---


### Amplifygen3EnvironmentWebEnvironmentAliasConfigOutputReference <a name="Amplifygen3EnvironmentWebEnvironmentAliasConfigOutputReference" id="@cdktn/provider-awscc.amplifygen3Environment.Amplifygen3EnvironmentWebEnvironmentAliasConfigOutputReference"></a>

#### Initializers <a name="Initializers" id="@cdktn/provider-awscc.amplifygen3Environment.Amplifygen3EnvironmentWebEnvironmentAliasConfigOutputReference.Initializer"></a>

```typescript
import { amplifygen3Environment } from '@cdktn/provider-awscc'

new amplifygen3Environment.Amplifygen3EnvironmentWebEnvironmentAliasConfigOutputReference(terraformResource: IInterpolatingParent, terraformAttribute: string)
```

| **Name** | **Type** | **Description** |
| --- | --- | --- |
| <code><a href="#@cdktn/provider-awscc.amplifygen3Environment.Amplifygen3EnvironmentWebEnvironmentAliasConfigOutputReference.Initializer.parameter.terraformResource">terraformResource</a></code> | <code>cdktn.IInterpolatingParent</code> | The parent resource. |
| <code><a href="#@cdktn/provider-awscc.amplifygen3Environment.Amplifygen3EnvironmentWebEnvironmentAliasConfigOutputReference.Initializer.parameter.terraformAttribute">terraformAttribute</a></code> | <code>string</code> | The attribute on the parent resource this class is referencing. |

---

##### `terraformResource`<sup>Required</sup> <a name="terraformResource" id="@cdktn/provider-awscc.amplifygen3Environment.Amplifygen3EnvironmentWebEnvironmentAliasConfigOutputReference.Initializer.parameter.terraformResource"></a>

- *Type:* cdktn.IInterpolatingParent

The parent resource.

---

##### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-awscc.amplifygen3Environment.Amplifygen3EnvironmentWebEnvironmentAliasConfigOutputReference.Initializer.parameter.terraformAttribute"></a>

- *Type:* string

The attribute on the parent resource this class is referencing.

---

#### Methods <a name="Methods" id="Methods"></a>

| **Name** | **Description** |
| --- | --- |
| <code><a href="#@cdktn/provider-awscc.amplifygen3Environment.Amplifygen3EnvironmentWebEnvironmentAliasConfigOutputReference.computeFqn">computeFqn</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.amplifygen3Environment.Amplifygen3EnvironmentWebEnvironmentAliasConfigOutputReference.getAnyMapAttribute">getAnyMapAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.amplifygen3Environment.Amplifygen3EnvironmentWebEnvironmentAliasConfigOutputReference.getBooleanAttribute">getBooleanAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.amplifygen3Environment.Amplifygen3EnvironmentWebEnvironmentAliasConfigOutputReference.getBooleanMapAttribute">getBooleanMapAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.amplifygen3Environment.Amplifygen3EnvironmentWebEnvironmentAliasConfigOutputReference.getListAttribute">getListAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.amplifygen3Environment.Amplifygen3EnvironmentWebEnvironmentAliasConfigOutputReference.getNumberAttribute">getNumberAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.amplifygen3Environment.Amplifygen3EnvironmentWebEnvironmentAliasConfigOutputReference.getNumberListAttribute">getNumberListAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.amplifygen3Environment.Amplifygen3EnvironmentWebEnvironmentAliasConfigOutputReference.getNumberMapAttribute">getNumberMapAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.amplifygen3Environment.Amplifygen3EnvironmentWebEnvironmentAliasConfigOutputReference.getStringAttribute">getStringAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.amplifygen3Environment.Amplifygen3EnvironmentWebEnvironmentAliasConfigOutputReference.getStringMapAttribute">getStringMapAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.amplifygen3Environment.Amplifygen3EnvironmentWebEnvironmentAliasConfigOutputReference.interpolationForAttribute">interpolationForAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.amplifygen3Environment.Amplifygen3EnvironmentWebEnvironmentAliasConfigOutputReference.resolve">resolve</a></code> | Produce the Token's value at resolution time. |
| <code><a href="#@cdktn/provider-awscc.amplifygen3Environment.Amplifygen3EnvironmentWebEnvironmentAliasConfigOutputReference.toString">toString</a></code> | Return a string representation of this resolvable object. |
| <code><a href="#@cdktn/provider-awscc.amplifygen3Environment.Amplifygen3EnvironmentWebEnvironmentAliasConfigOutputReference.resetRoutingMode">resetRoutingMode</a></code> | *No description.* |

---

##### `computeFqn` <a name="computeFqn" id="@cdktn/provider-awscc.amplifygen3Environment.Amplifygen3EnvironmentWebEnvironmentAliasConfigOutputReference.computeFqn"></a>

```typescript
public computeFqn(): string
```

##### `getAnyMapAttribute` <a name="getAnyMapAttribute" id="@cdktn/provider-awscc.amplifygen3Environment.Amplifygen3EnvironmentWebEnvironmentAliasConfigOutputReference.getAnyMapAttribute"></a>

```typescript
public getAnyMapAttribute(terraformAttribute: string): {[ key: string ]: any}
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-awscc.amplifygen3Environment.Amplifygen3EnvironmentWebEnvironmentAliasConfigOutputReference.getAnyMapAttribute.parameter.terraformAttribute"></a>

- *Type:* string

---

##### `getBooleanAttribute` <a name="getBooleanAttribute" id="@cdktn/provider-awscc.amplifygen3Environment.Amplifygen3EnvironmentWebEnvironmentAliasConfigOutputReference.getBooleanAttribute"></a>

```typescript
public getBooleanAttribute(terraformAttribute: string): IResolvable
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-awscc.amplifygen3Environment.Amplifygen3EnvironmentWebEnvironmentAliasConfigOutputReference.getBooleanAttribute.parameter.terraformAttribute"></a>

- *Type:* string

---

##### `getBooleanMapAttribute` <a name="getBooleanMapAttribute" id="@cdktn/provider-awscc.amplifygen3Environment.Amplifygen3EnvironmentWebEnvironmentAliasConfigOutputReference.getBooleanMapAttribute"></a>

```typescript
public getBooleanMapAttribute(terraformAttribute: string): {[ key: string ]: boolean}
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-awscc.amplifygen3Environment.Amplifygen3EnvironmentWebEnvironmentAliasConfigOutputReference.getBooleanMapAttribute.parameter.terraformAttribute"></a>

- *Type:* string

---

##### `getListAttribute` <a name="getListAttribute" id="@cdktn/provider-awscc.amplifygen3Environment.Amplifygen3EnvironmentWebEnvironmentAliasConfigOutputReference.getListAttribute"></a>

```typescript
public getListAttribute(terraformAttribute: string): string[]
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-awscc.amplifygen3Environment.Amplifygen3EnvironmentWebEnvironmentAliasConfigOutputReference.getListAttribute.parameter.terraformAttribute"></a>

- *Type:* string

---

##### `getNumberAttribute` <a name="getNumberAttribute" id="@cdktn/provider-awscc.amplifygen3Environment.Amplifygen3EnvironmentWebEnvironmentAliasConfigOutputReference.getNumberAttribute"></a>

```typescript
public getNumberAttribute(terraformAttribute: string): number
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-awscc.amplifygen3Environment.Amplifygen3EnvironmentWebEnvironmentAliasConfigOutputReference.getNumberAttribute.parameter.terraformAttribute"></a>

- *Type:* string

---

##### `getNumberListAttribute` <a name="getNumberListAttribute" id="@cdktn/provider-awscc.amplifygen3Environment.Amplifygen3EnvironmentWebEnvironmentAliasConfigOutputReference.getNumberListAttribute"></a>

```typescript
public getNumberListAttribute(terraformAttribute: string): number[]
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-awscc.amplifygen3Environment.Amplifygen3EnvironmentWebEnvironmentAliasConfigOutputReference.getNumberListAttribute.parameter.terraformAttribute"></a>

- *Type:* string

---

##### `getNumberMapAttribute` <a name="getNumberMapAttribute" id="@cdktn/provider-awscc.amplifygen3Environment.Amplifygen3EnvironmentWebEnvironmentAliasConfigOutputReference.getNumberMapAttribute"></a>

```typescript
public getNumberMapAttribute(terraformAttribute: string): {[ key: string ]: number}
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-awscc.amplifygen3Environment.Amplifygen3EnvironmentWebEnvironmentAliasConfigOutputReference.getNumberMapAttribute.parameter.terraformAttribute"></a>

- *Type:* string

---

##### `getStringAttribute` <a name="getStringAttribute" id="@cdktn/provider-awscc.amplifygen3Environment.Amplifygen3EnvironmentWebEnvironmentAliasConfigOutputReference.getStringAttribute"></a>

```typescript
public getStringAttribute(terraformAttribute: string): string
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-awscc.amplifygen3Environment.Amplifygen3EnvironmentWebEnvironmentAliasConfigOutputReference.getStringAttribute.parameter.terraformAttribute"></a>

- *Type:* string

---

##### `getStringMapAttribute` <a name="getStringMapAttribute" id="@cdktn/provider-awscc.amplifygen3Environment.Amplifygen3EnvironmentWebEnvironmentAliasConfigOutputReference.getStringMapAttribute"></a>

```typescript
public getStringMapAttribute(terraformAttribute: string): {[ key: string ]: string}
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-awscc.amplifygen3Environment.Amplifygen3EnvironmentWebEnvironmentAliasConfigOutputReference.getStringMapAttribute.parameter.terraformAttribute"></a>

- *Type:* string

---

##### `interpolationForAttribute` <a name="interpolationForAttribute" id="@cdktn/provider-awscc.amplifygen3Environment.Amplifygen3EnvironmentWebEnvironmentAliasConfigOutputReference.interpolationForAttribute"></a>

```typescript
public interpolationForAttribute(property: string): IResolvable
```

###### `property`<sup>Required</sup> <a name="property" id="@cdktn/provider-awscc.amplifygen3Environment.Amplifygen3EnvironmentWebEnvironmentAliasConfigOutputReference.interpolationForAttribute.parameter.property"></a>

- *Type:* string

---

##### `resolve` <a name="resolve" id="@cdktn/provider-awscc.amplifygen3Environment.Amplifygen3EnvironmentWebEnvironmentAliasConfigOutputReference.resolve"></a>

```typescript
public resolve(_context: IResolveContext): any
```

Produce the Token's value at resolution time.

###### `_context`<sup>Required</sup> <a name="_context" id="@cdktn/provider-awscc.amplifygen3Environment.Amplifygen3EnvironmentWebEnvironmentAliasConfigOutputReference.resolve.parameter._context"></a>

- *Type:* cdktn.IResolveContext

---

##### `toString` <a name="toString" id="@cdktn/provider-awscc.amplifygen3Environment.Amplifygen3EnvironmentWebEnvironmentAliasConfigOutputReference.toString"></a>

```typescript
public toString(): string
```

Return a string representation of this resolvable object.

Returns a reversible string representation.

##### `resetRoutingMode` <a name="resetRoutingMode" id="@cdktn/provider-awscc.amplifygen3Environment.Amplifygen3EnvironmentWebEnvironmentAliasConfigOutputReference.resetRoutingMode"></a>

```typescript
public resetRoutingMode(): void
```


#### Properties <a name="Properties" id="Properties"></a>

| **Name** | **Type** | **Description** |
| --- | --- | --- |
| <code><a href="#@cdktn/provider-awscc.amplifygen3Environment.Amplifygen3EnvironmentWebEnvironmentAliasConfigOutputReference.property.creationStack">creationStack</a></code> | <code>string[]</code> | The creation stack of this resolvable which will be appended to errors thrown during resolution. |
| <code><a href="#@cdktn/provider-awscc.amplifygen3Environment.Amplifygen3EnvironmentWebEnvironmentAliasConfigOutputReference.property.fqn">fqn</a></code> | <code>string</code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.amplifygen3Environment.Amplifygen3EnvironmentWebEnvironmentAliasConfigOutputReference.property.routingModeInput">routingModeInput</a></code> | <code>string</code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.amplifygen3Environment.Amplifygen3EnvironmentWebEnvironmentAliasConfigOutputReference.property.routingMode">routingMode</a></code> | <code>string</code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.amplifygen3Environment.Amplifygen3EnvironmentWebEnvironmentAliasConfigOutputReference.property.internalValue">internalValue</a></code> | <code>cdktn.IResolvable \| <a href="#@cdktn/provider-awscc.amplifygen3Environment.Amplifygen3EnvironmentWebEnvironmentAliasConfig">Amplifygen3EnvironmentWebEnvironmentAliasConfig</a></code> | *No description.* |

---

##### `creationStack`<sup>Required</sup> <a name="creationStack" id="@cdktn/provider-awscc.amplifygen3Environment.Amplifygen3EnvironmentWebEnvironmentAliasConfigOutputReference.property.creationStack"></a>

```typescript
public readonly creationStack: string[];
```

- *Type:* string[]

The creation stack of this resolvable which will be appended to errors thrown during resolution.

If this returns an empty array the stack will not be attached.

---

##### `fqn`<sup>Required</sup> <a name="fqn" id="@cdktn/provider-awscc.amplifygen3Environment.Amplifygen3EnvironmentWebEnvironmentAliasConfigOutputReference.property.fqn"></a>

```typescript
public readonly fqn: string;
```

- *Type:* string

---

##### `routingModeInput`<sup>Optional</sup> <a name="routingModeInput" id="@cdktn/provider-awscc.amplifygen3Environment.Amplifygen3EnvironmentWebEnvironmentAliasConfigOutputReference.property.routingModeInput"></a>

```typescript
public readonly routingModeInput: string;
```

- *Type:* string

---

##### `routingMode`<sup>Required</sup> <a name="routingMode" id="@cdktn/provider-awscc.amplifygen3Environment.Amplifygen3EnvironmentWebEnvironmentAliasConfigOutputReference.property.routingMode"></a>

```typescript
public readonly routingMode: string;
```

- *Type:* string

---

##### `internalValue`<sup>Optional</sup> <a name="internalValue" id="@cdktn/provider-awscc.amplifygen3Environment.Amplifygen3EnvironmentWebEnvironmentAliasConfigOutputReference.property.internalValue"></a>

```typescript
public readonly internalValue: IResolvable | Amplifygen3EnvironmentWebEnvironmentAliasConfig;
```

- *Type:* cdktn.IResolvable | <a href="#@cdktn/provider-awscc.amplifygen3Environment.Amplifygen3EnvironmentWebEnvironmentAliasConfig">Amplifygen3EnvironmentWebEnvironmentAliasConfig</a>

---


### Amplifygen3EnvironmentWebOutputReference <a name="Amplifygen3EnvironmentWebOutputReference" id="@cdktn/provider-awscc.amplifygen3Environment.Amplifygen3EnvironmentWebOutputReference"></a>

#### Initializers <a name="Initializers" id="@cdktn/provider-awscc.amplifygen3Environment.Amplifygen3EnvironmentWebOutputReference.Initializer"></a>

```typescript
import { amplifygen3Environment } from '@cdktn/provider-awscc'

new amplifygen3Environment.Amplifygen3EnvironmentWebOutputReference(terraformResource: IInterpolatingParent, terraformAttribute: string)
```

| **Name** | **Type** | **Description** |
| --- | --- | --- |
| <code><a href="#@cdktn/provider-awscc.amplifygen3Environment.Amplifygen3EnvironmentWebOutputReference.Initializer.parameter.terraformResource">terraformResource</a></code> | <code>cdktn.IInterpolatingParent</code> | The parent resource. |
| <code><a href="#@cdktn/provider-awscc.amplifygen3Environment.Amplifygen3EnvironmentWebOutputReference.Initializer.parameter.terraformAttribute">terraformAttribute</a></code> | <code>string</code> | The attribute on the parent resource this class is referencing. |

---

##### `terraformResource`<sup>Required</sup> <a name="terraformResource" id="@cdktn/provider-awscc.amplifygen3Environment.Amplifygen3EnvironmentWebOutputReference.Initializer.parameter.terraformResource"></a>

- *Type:* cdktn.IInterpolatingParent

The parent resource.

---

##### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-awscc.amplifygen3Environment.Amplifygen3EnvironmentWebOutputReference.Initializer.parameter.terraformAttribute"></a>

- *Type:* string

The attribute on the parent resource this class is referencing.

---

#### Methods <a name="Methods" id="Methods"></a>

| **Name** | **Description** |
| --- | --- |
| <code><a href="#@cdktn/provider-awscc.amplifygen3Environment.Amplifygen3EnvironmentWebOutputReference.computeFqn">computeFqn</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.amplifygen3Environment.Amplifygen3EnvironmentWebOutputReference.getAnyMapAttribute">getAnyMapAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.amplifygen3Environment.Amplifygen3EnvironmentWebOutputReference.getBooleanAttribute">getBooleanAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.amplifygen3Environment.Amplifygen3EnvironmentWebOutputReference.getBooleanMapAttribute">getBooleanMapAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.amplifygen3Environment.Amplifygen3EnvironmentWebOutputReference.getListAttribute">getListAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.amplifygen3Environment.Amplifygen3EnvironmentWebOutputReference.getNumberAttribute">getNumberAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.amplifygen3Environment.Amplifygen3EnvironmentWebOutputReference.getNumberListAttribute">getNumberListAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.amplifygen3Environment.Amplifygen3EnvironmentWebOutputReference.getNumberMapAttribute">getNumberMapAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.amplifygen3Environment.Amplifygen3EnvironmentWebOutputReference.getStringAttribute">getStringAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.amplifygen3Environment.Amplifygen3EnvironmentWebOutputReference.getStringMapAttribute">getStringMapAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.amplifygen3Environment.Amplifygen3EnvironmentWebOutputReference.interpolationForAttribute">interpolationForAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.amplifygen3Environment.Amplifygen3EnvironmentWebOutputReference.resolve">resolve</a></code> | Produce the Token's value at resolution time. |
| <code><a href="#@cdktn/provider-awscc.amplifygen3Environment.Amplifygen3EnvironmentWebOutputReference.toString">toString</a></code> | Return a string representation of this resolvable object. |
| <code><a href="#@cdktn/provider-awscc.amplifygen3Environment.Amplifygen3EnvironmentWebOutputReference.putAccessLogConfig">putAccessLogConfig</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.amplifygen3Environment.Amplifygen3EnvironmentWebOutputReference.putEnvironmentAliasConfig">putEnvironmentAliasConfig</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.amplifygen3Environment.Amplifygen3EnvironmentWebOutputReference.putSkewProtectionConfig">putSkewProtectionConfig</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.amplifygen3Environment.Amplifygen3EnvironmentWebOutputReference.resetAccessLogConfig">resetAccessLogConfig</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.amplifygen3Environment.Amplifygen3EnvironmentWebOutputReference.resetEnvironmentAliasConfig">resetEnvironmentAliasConfig</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.amplifygen3Environment.Amplifygen3EnvironmentWebOutputReference.resetSkewProtectionConfig">resetSkewProtectionConfig</a></code> | *No description.* |

---

##### `computeFqn` <a name="computeFqn" id="@cdktn/provider-awscc.amplifygen3Environment.Amplifygen3EnvironmentWebOutputReference.computeFqn"></a>

```typescript
public computeFqn(): string
```

##### `getAnyMapAttribute` <a name="getAnyMapAttribute" id="@cdktn/provider-awscc.amplifygen3Environment.Amplifygen3EnvironmentWebOutputReference.getAnyMapAttribute"></a>

```typescript
public getAnyMapAttribute(terraformAttribute: string): {[ key: string ]: any}
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-awscc.amplifygen3Environment.Amplifygen3EnvironmentWebOutputReference.getAnyMapAttribute.parameter.terraformAttribute"></a>

- *Type:* string

---

##### `getBooleanAttribute` <a name="getBooleanAttribute" id="@cdktn/provider-awscc.amplifygen3Environment.Amplifygen3EnvironmentWebOutputReference.getBooleanAttribute"></a>

```typescript
public getBooleanAttribute(terraformAttribute: string): IResolvable
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-awscc.amplifygen3Environment.Amplifygen3EnvironmentWebOutputReference.getBooleanAttribute.parameter.terraformAttribute"></a>

- *Type:* string

---

##### `getBooleanMapAttribute` <a name="getBooleanMapAttribute" id="@cdktn/provider-awscc.amplifygen3Environment.Amplifygen3EnvironmentWebOutputReference.getBooleanMapAttribute"></a>

```typescript
public getBooleanMapAttribute(terraformAttribute: string): {[ key: string ]: boolean}
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-awscc.amplifygen3Environment.Amplifygen3EnvironmentWebOutputReference.getBooleanMapAttribute.parameter.terraformAttribute"></a>

- *Type:* string

---

##### `getListAttribute` <a name="getListAttribute" id="@cdktn/provider-awscc.amplifygen3Environment.Amplifygen3EnvironmentWebOutputReference.getListAttribute"></a>

```typescript
public getListAttribute(terraformAttribute: string): string[]
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-awscc.amplifygen3Environment.Amplifygen3EnvironmentWebOutputReference.getListAttribute.parameter.terraformAttribute"></a>

- *Type:* string

---

##### `getNumberAttribute` <a name="getNumberAttribute" id="@cdktn/provider-awscc.amplifygen3Environment.Amplifygen3EnvironmentWebOutputReference.getNumberAttribute"></a>

```typescript
public getNumberAttribute(terraformAttribute: string): number
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-awscc.amplifygen3Environment.Amplifygen3EnvironmentWebOutputReference.getNumberAttribute.parameter.terraformAttribute"></a>

- *Type:* string

---

##### `getNumberListAttribute` <a name="getNumberListAttribute" id="@cdktn/provider-awscc.amplifygen3Environment.Amplifygen3EnvironmentWebOutputReference.getNumberListAttribute"></a>

```typescript
public getNumberListAttribute(terraformAttribute: string): number[]
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-awscc.amplifygen3Environment.Amplifygen3EnvironmentWebOutputReference.getNumberListAttribute.parameter.terraformAttribute"></a>

- *Type:* string

---

##### `getNumberMapAttribute` <a name="getNumberMapAttribute" id="@cdktn/provider-awscc.amplifygen3Environment.Amplifygen3EnvironmentWebOutputReference.getNumberMapAttribute"></a>

```typescript
public getNumberMapAttribute(terraformAttribute: string): {[ key: string ]: number}
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-awscc.amplifygen3Environment.Amplifygen3EnvironmentWebOutputReference.getNumberMapAttribute.parameter.terraformAttribute"></a>

- *Type:* string

---

##### `getStringAttribute` <a name="getStringAttribute" id="@cdktn/provider-awscc.amplifygen3Environment.Amplifygen3EnvironmentWebOutputReference.getStringAttribute"></a>

```typescript
public getStringAttribute(terraformAttribute: string): string
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-awscc.amplifygen3Environment.Amplifygen3EnvironmentWebOutputReference.getStringAttribute.parameter.terraformAttribute"></a>

- *Type:* string

---

##### `getStringMapAttribute` <a name="getStringMapAttribute" id="@cdktn/provider-awscc.amplifygen3Environment.Amplifygen3EnvironmentWebOutputReference.getStringMapAttribute"></a>

```typescript
public getStringMapAttribute(terraformAttribute: string): {[ key: string ]: string}
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-awscc.amplifygen3Environment.Amplifygen3EnvironmentWebOutputReference.getStringMapAttribute.parameter.terraformAttribute"></a>

- *Type:* string

---

##### `interpolationForAttribute` <a name="interpolationForAttribute" id="@cdktn/provider-awscc.amplifygen3Environment.Amplifygen3EnvironmentWebOutputReference.interpolationForAttribute"></a>

```typescript
public interpolationForAttribute(property: string): IResolvable
```

###### `property`<sup>Required</sup> <a name="property" id="@cdktn/provider-awscc.amplifygen3Environment.Amplifygen3EnvironmentWebOutputReference.interpolationForAttribute.parameter.property"></a>

- *Type:* string

---

##### `resolve` <a name="resolve" id="@cdktn/provider-awscc.amplifygen3Environment.Amplifygen3EnvironmentWebOutputReference.resolve"></a>

```typescript
public resolve(_context: IResolveContext): any
```

Produce the Token's value at resolution time.

###### `_context`<sup>Required</sup> <a name="_context" id="@cdktn/provider-awscc.amplifygen3Environment.Amplifygen3EnvironmentWebOutputReference.resolve.parameter._context"></a>

- *Type:* cdktn.IResolveContext

---

##### `toString` <a name="toString" id="@cdktn/provider-awscc.amplifygen3Environment.Amplifygen3EnvironmentWebOutputReference.toString"></a>

```typescript
public toString(): string
```

Return a string representation of this resolvable object.

Returns a reversible string representation.

##### `putAccessLogConfig` <a name="putAccessLogConfig" id="@cdktn/provider-awscc.amplifygen3Environment.Amplifygen3EnvironmentWebOutputReference.putAccessLogConfig"></a>

```typescript
public putAccessLogConfig(value: Amplifygen3EnvironmentWebAccessLogConfig): void
```

###### `value`<sup>Required</sup> <a name="value" id="@cdktn/provider-awscc.amplifygen3Environment.Amplifygen3EnvironmentWebOutputReference.putAccessLogConfig.parameter.value"></a>

- *Type:* <a href="#@cdktn/provider-awscc.amplifygen3Environment.Amplifygen3EnvironmentWebAccessLogConfig">Amplifygen3EnvironmentWebAccessLogConfig</a>

---

##### `putEnvironmentAliasConfig` <a name="putEnvironmentAliasConfig" id="@cdktn/provider-awscc.amplifygen3Environment.Amplifygen3EnvironmentWebOutputReference.putEnvironmentAliasConfig"></a>

```typescript
public putEnvironmentAliasConfig(value: Amplifygen3EnvironmentWebEnvironmentAliasConfig): void
```

###### `value`<sup>Required</sup> <a name="value" id="@cdktn/provider-awscc.amplifygen3Environment.Amplifygen3EnvironmentWebOutputReference.putEnvironmentAliasConfig.parameter.value"></a>

- *Type:* <a href="#@cdktn/provider-awscc.amplifygen3Environment.Amplifygen3EnvironmentWebEnvironmentAliasConfig">Amplifygen3EnvironmentWebEnvironmentAliasConfig</a>

---

##### `putSkewProtectionConfig` <a name="putSkewProtectionConfig" id="@cdktn/provider-awscc.amplifygen3Environment.Amplifygen3EnvironmentWebOutputReference.putSkewProtectionConfig"></a>

```typescript
public putSkewProtectionConfig(value: Amplifygen3EnvironmentWebSkewProtectionConfig): void
```

###### `value`<sup>Required</sup> <a name="value" id="@cdktn/provider-awscc.amplifygen3Environment.Amplifygen3EnvironmentWebOutputReference.putSkewProtectionConfig.parameter.value"></a>

- *Type:* <a href="#@cdktn/provider-awscc.amplifygen3Environment.Amplifygen3EnvironmentWebSkewProtectionConfig">Amplifygen3EnvironmentWebSkewProtectionConfig</a>

---

##### `resetAccessLogConfig` <a name="resetAccessLogConfig" id="@cdktn/provider-awscc.amplifygen3Environment.Amplifygen3EnvironmentWebOutputReference.resetAccessLogConfig"></a>

```typescript
public resetAccessLogConfig(): void
```

##### `resetEnvironmentAliasConfig` <a name="resetEnvironmentAliasConfig" id="@cdktn/provider-awscc.amplifygen3Environment.Amplifygen3EnvironmentWebOutputReference.resetEnvironmentAliasConfig"></a>

```typescript
public resetEnvironmentAliasConfig(): void
```

##### `resetSkewProtectionConfig` <a name="resetSkewProtectionConfig" id="@cdktn/provider-awscc.amplifygen3Environment.Amplifygen3EnvironmentWebOutputReference.resetSkewProtectionConfig"></a>

```typescript
public resetSkewProtectionConfig(): void
```


#### Properties <a name="Properties" id="Properties"></a>

| **Name** | **Type** | **Description** |
| --- | --- | --- |
| <code><a href="#@cdktn/provider-awscc.amplifygen3Environment.Amplifygen3EnvironmentWebOutputReference.property.creationStack">creationStack</a></code> | <code>string[]</code> | The creation stack of this resolvable which will be appended to errors thrown during resolution. |
| <code><a href="#@cdktn/provider-awscc.amplifygen3Environment.Amplifygen3EnvironmentWebOutputReference.property.fqn">fqn</a></code> | <code>string</code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.amplifygen3Environment.Amplifygen3EnvironmentWebOutputReference.property.accessLogConfig">accessLogConfig</a></code> | <code><a href="#@cdktn/provider-awscc.amplifygen3Environment.Amplifygen3EnvironmentWebAccessLogConfigOutputReference">Amplifygen3EnvironmentWebAccessLogConfigOutputReference</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.amplifygen3Environment.Amplifygen3EnvironmentWebOutputReference.property.environmentAliasConfig">environmentAliasConfig</a></code> | <code><a href="#@cdktn/provider-awscc.amplifygen3Environment.Amplifygen3EnvironmentWebEnvironmentAliasConfigOutputReference">Amplifygen3EnvironmentWebEnvironmentAliasConfigOutputReference</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.amplifygen3Environment.Amplifygen3EnvironmentWebOutputReference.property.skewProtectionConfig">skewProtectionConfig</a></code> | <code><a href="#@cdktn/provider-awscc.amplifygen3Environment.Amplifygen3EnvironmentWebSkewProtectionConfigOutputReference">Amplifygen3EnvironmentWebSkewProtectionConfigOutputReference</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.amplifygen3Environment.Amplifygen3EnvironmentWebOutputReference.property.accessLogConfigInput">accessLogConfigInput</a></code> | <code>cdktn.IResolvable \| <a href="#@cdktn/provider-awscc.amplifygen3Environment.Amplifygen3EnvironmentWebAccessLogConfig">Amplifygen3EnvironmentWebAccessLogConfig</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.amplifygen3Environment.Amplifygen3EnvironmentWebOutputReference.property.environmentAliasConfigInput">environmentAliasConfigInput</a></code> | <code>cdktn.IResolvable \| <a href="#@cdktn/provider-awscc.amplifygen3Environment.Amplifygen3EnvironmentWebEnvironmentAliasConfig">Amplifygen3EnvironmentWebEnvironmentAliasConfig</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.amplifygen3Environment.Amplifygen3EnvironmentWebOutputReference.property.skewProtectionConfigInput">skewProtectionConfigInput</a></code> | <code>cdktn.IResolvable \| <a href="#@cdktn/provider-awscc.amplifygen3Environment.Amplifygen3EnvironmentWebSkewProtectionConfig">Amplifygen3EnvironmentWebSkewProtectionConfig</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.amplifygen3Environment.Amplifygen3EnvironmentWebOutputReference.property.internalValue">internalValue</a></code> | <code>cdktn.IResolvable \| <a href="#@cdktn/provider-awscc.amplifygen3Environment.Amplifygen3EnvironmentWeb">Amplifygen3EnvironmentWeb</a></code> | *No description.* |

---

##### `creationStack`<sup>Required</sup> <a name="creationStack" id="@cdktn/provider-awscc.amplifygen3Environment.Amplifygen3EnvironmentWebOutputReference.property.creationStack"></a>

```typescript
public readonly creationStack: string[];
```

- *Type:* string[]

The creation stack of this resolvable which will be appended to errors thrown during resolution.

If this returns an empty array the stack will not be attached.

---

##### `fqn`<sup>Required</sup> <a name="fqn" id="@cdktn/provider-awscc.amplifygen3Environment.Amplifygen3EnvironmentWebOutputReference.property.fqn"></a>

```typescript
public readonly fqn: string;
```

- *Type:* string

---

##### `accessLogConfig`<sup>Required</sup> <a name="accessLogConfig" id="@cdktn/provider-awscc.amplifygen3Environment.Amplifygen3EnvironmentWebOutputReference.property.accessLogConfig"></a>

```typescript
public readonly accessLogConfig: Amplifygen3EnvironmentWebAccessLogConfigOutputReference;
```

- *Type:* <a href="#@cdktn/provider-awscc.amplifygen3Environment.Amplifygen3EnvironmentWebAccessLogConfigOutputReference">Amplifygen3EnvironmentWebAccessLogConfigOutputReference</a>

---

##### `environmentAliasConfig`<sup>Required</sup> <a name="environmentAliasConfig" id="@cdktn/provider-awscc.amplifygen3Environment.Amplifygen3EnvironmentWebOutputReference.property.environmentAliasConfig"></a>

```typescript
public readonly environmentAliasConfig: Amplifygen3EnvironmentWebEnvironmentAliasConfigOutputReference;
```

- *Type:* <a href="#@cdktn/provider-awscc.amplifygen3Environment.Amplifygen3EnvironmentWebEnvironmentAliasConfigOutputReference">Amplifygen3EnvironmentWebEnvironmentAliasConfigOutputReference</a>

---

##### `skewProtectionConfig`<sup>Required</sup> <a name="skewProtectionConfig" id="@cdktn/provider-awscc.amplifygen3Environment.Amplifygen3EnvironmentWebOutputReference.property.skewProtectionConfig"></a>

```typescript
public readonly skewProtectionConfig: Amplifygen3EnvironmentWebSkewProtectionConfigOutputReference;
```

- *Type:* <a href="#@cdktn/provider-awscc.amplifygen3Environment.Amplifygen3EnvironmentWebSkewProtectionConfigOutputReference">Amplifygen3EnvironmentWebSkewProtectionConfigOutputReference</a>

---

##### `accessLogConfigInput`<sup>Optional</sup> <a name="accessLogConfigInput" id="@cdktn/provider-awscc.amplifygen3Environment.Amplifygen3EnvironmentWebOutputReference.property.accessLogConfigInput"></a>

```typescript
public readonly accessLogConfigInput: IResolvable | Amplifygen3EnvironmentWebAccessLogConfig;
```

- *Type:* cdktn.IResolvable | <a href="#@cdktn/provider-awscc.amplifygen3Environment.Amplifygen3EnvironmentWebAccessLogConfig">Amplifygen3EnvironmentWebAccessLogConfig</a>

---

##### `environmentAliasConfigInput`<sup>Optional</sup> <a name="environmentAliasConfigInput" id="@cdktn/provider-awscc.amplifygen3Environment.Amplifygen3EnvironmentWebOutputReference.property.environmentAliasConfigInput"></a>

```typescript
public readonly environmentAliasConfigInput: IResolvable | Amplifygen3EnvironmentWebEnvironmentAliasConfig;
```

- *Type:* cdktn.IResolvable | <a href="#@cdktn/provider-awscc.amplifygen3Environment.Amplifygen3EnvironmentWebEnvironmentAliasConfig">Amplifygen3EnvironmentWebEnvironmentAliasConfig</a>

---

##### `skewProtectionConfigInput`<sup>Optional</sup> <a name="skewProtectionConfigInput" id="@cdktn/provider-awscc.amplifygen3Environment.Amplifygen3EnvironmentWebOutputReference.property.skewProtectionConfigInput"></a>

```typescript
public readonly skewProtectionConfigInput: IResolvable | Amplifygen3EnvironmentWebSkewProtectionConfig;
```

- *Type:* cdktn.IResolvable | <a href="#@cdktn/provider-awscc.amplifygen3Environment.Amplifygen3EnvironmentWebSkewProtectionConfig">Amplifygen3EnvironmentWebSkewProtectionConfig</a>

---

##### `internalValue`<sup>Optional</sup> <a name="internalValue" id="@cdktn/provider-awscc.amplifygen3Environment.Amplifygen3EnvironmentWebOutputReference.property.internalValue"></a>

```typescript
public readonly internalValue: IResolvable | Amplifygen3EnvironmentWeb;
```

- *Type:* cdktn.IResolvable | <a href="#@cdktn/provider-awscc.amplifygen3Environment.Amplifygen3EnvironmentWeb">Amplifygen3EnvironmentWeb</a>

---


### Amplifygen3EnvironmentWebSkewProtectionConfigOutputReference <a name="Amplifygen3EnvironmentWebSkewProtectionConfigOutputReference" id="@cdktn/provider-awscc.amplifygen3Environment.Amplifygen3EnvironmentWebSkewProtectionConfigOutputReference"></a>

#### Initializers <a name="Initializers" id="@cdktn/provider-awscc.amplifygen3Environment.Amplifygen3EnvironmentWebSkewProtectionConfigOutputReference.Initializer"></a>

```typescript
import { amplifygen3Environment } from '@cdktn/provider-awscc'

new amplifygen3Environment.Amplifygen3EnvironmentWebSkewProtectionConfigOutputReference(terraformResource: IInterpolatingParent, terraformAttribute: string)
```

| **Name** | **Type** | **Description** |
| --- | --- | --- |
| <code><a href="#@cdktn/provider-awscc.amplifygen3Environment.Amplifygen3EnvironmentWebSkewProtectionConfigOutputReference.Initializer.parameter.terraformResource">terraformResource</a></code> | <code>cdktn.IInterpolatingParent</code> | The parent resource. |
| <code><a href="#@cdktn/provider-awscc.amplifygen3Environment.Amplifygen3EnvironmentWebSkewProtectionConfigOutputReference.Initializer.parameter.terraformAttribute">terraformAttribute</a></code> | <code>string</code> | The attribute on the parent resource this class is referencing. |

---

##### `terraformResource`<sup>Required</sup> <a name="terraformResource" id="@cdktn/provider-awscc.amplifygen3Environment.Amplifygen3EnvironmentWebSkewProtectionConfigOutputReference.Initializer.parameter.terraformResource"></a>

- *Type:* cdktn.IInterpolatingParent

The parent resource.

---

##### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-awscc.amplifygen3Environment.Amplifygen3EnvironmentWebSkewProtectionConfigOutputReference.Initializer.parameter.terraformAttribute"></a>

- *Type:* string

The attribute on the parent resource this class is referencing.

---

#### Methods <a name="Methods" id="Methods"></a>

| **Name** | **Description** |
| --- | --- |
| <code><a href="#@cdktn/provider-awscc.amplifygen3Environment.Amplifygen3EnvironmentWebSkewProtectionConfigOutputReference.computeFqn">computeFqn</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.amplifygen3Environment.Amplifygen3EnvironmentWebSkewProtectionConfigOutputReference.getAnyMapAttribute">getAnyMapAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.amplifygen3Environment.Amplifygen3EnvironmentWebSkewProtectionConfigOutputReference.getBooleanAttribute">getBooleanAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.amplifygen3Environment.Amplifygen3EnvironmentWebSkewProtectionConfigOutputReference.getBooleanMapAttribute">getBooleanMapAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.amplifygen3Environment.Amplifygen3EnvironmentWebSkewProtectionConfigOutputReference.getListAttribute">getListAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.amplifygen3Environment.Amplifygen3EnvironmentWebSkewProtectionConfigOutputReference.getNumberAttribute">getNumberAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.amplifygen3Environment.Amplifygen3EnvironmentWebSkewProtectionConfigOutputReference.getNumberListAttribute">getNumberListAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.amplifygen3Environment.Amplifygen3EnvironmentWebSkewProtectionConfigOutputReference.getNumberMapAttribute">getNumberMapAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.amplifygen3Environment.Amplifygen3EnvironmentWebSkewProtectionConfigOutputReference.getStringAttribute">getStringAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.amplifygen3Environment.Amplifygen3EnvironmentWebSkewProtectionConfigOutputReference.getStringMapAttribute">getStringMapAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.amplifygen3Environment.Amplifygen3EnvironmentWebSkewProtectionConfigOutputReference.interpolationForAttribute">interpolationForAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.amplifygen3Environment.Amplifygen3EnvironmentWebSkewProtectionConfigOutputReference.resolve">resolve</a></code> | Produce the Token's value at resolution time. |
| <code><a href="#@cdktn/provider-awscc.amplifygen3Environment.Amplifygen3EnvironmentWebSkewProtectionConfigOutputReference.toString">toString</a></code> | Return a string representation of this resolvable object. |
| <code><a href="#@cdktn/provider-awscc.amplifygen3Environment.Amplifygen3EnvironmentWebSkewProtectionConfigOutputReference.resetCookieMaxAgeSeconds">resetCookieMaxAgeSeconds</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.amplifygen3Environment.Amplifygen3EnvironmentWebSkewProtectionConfigOutputReference.resetStatus">resetStatus</a></code> | *No description.* |

---

##### `computeFqn` <a name="computeFqn" id="@cdktn/provider-awscc.amplifygen3Environment.Amplifygen3EnvironmentWebSkewProtectionConfigOutputReference.computeFqn"></a>

```typescript
public computeFqn(): string
```

##### `getAnyMapAttribute` <a name="getAnyMapAttribute" id="@cdktn/provider-awscc.amplifygen3Environment.Amplifygen3EnvironmentWebSkewProtectionConfigOutputReference.getAnyMapAttribute"></a>

```typescript
public getAnyMapAttribute(terraformAttribute: string): {[ key: string ]: any}
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-awscc.amplifygen3Environment.Amplifygen3EnvironmentWebSkewProtectionConfigOutputReference.getAnyMapAttribute.parameter.terraformAttribute"></a>

- *Type:* string

---

##### `getBooleanAttribute` <a name="getBooleanAttribute" id="@cdktn/provider-awscc.amplifygen3Environment.Amplifygen3EnvironmentWebSkewProtectionConfigOutputReference.getBooleanAttribute"></a>

```typescript
public getBooleanAttribute(terraformAttribute: string): IResolvable
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-awscc.amplifygen3Environment.Amplifygen3EnvironmentWebSkewProtectionConfigOutputReference.getBooleanAttribute.parameter.terraformAttribute"></a>

- *Type:* string

---

##### `getBooleanMapAttribute` <a name="getBooleanMapAttribute" id="@cdktn/provider-awscc.amplifygen3Environment.Amplifygen3EnvironmentWebSkewProtectionConfigOutputReference.getBooleanMapAttribute"></a>

```typescript
public getBooleanMapAttribute(terraformAttribute: string): {[ key: string ]: boolean}
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-awscc.amplifygen3Environment.Amplifygen3EnvironmentWebSkewProtectionConfigOutputReference.getBooleanMapAttribute.parameter.terraformAttribute"></a>

- *Type:* string

---

##### `getListAttribute` <a name="getListAttribute" id="@cdktn/provider-awscc.amplifygen3Environment.Amplifygen3EnvironmentWebSkewProtectionConfigOutputReference.getListAttribute"></a>

```typescript
public getListAttribute(terraformAttribute: string): string[]
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-awscc.amplifygen3Environment.Amplifygen3EnvironmentWebSkewProtectionConfigOutputReference.getListAttribute.parameter.terraformAttribute"></a>

- *Type:* string

---

##### `getNumberAttribute` <a name="getNumberAttribute" id="@cdktn/provider-awscc.amplifygen3Environment.Amplifygen3EnvironmentWebSkewProtectionConfigOutputReference.getNumberAttribute"></a>

```typescript
public getNumberAttribute(terraformAttribute: string): number
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-awscc.amplifygen3Environment.Amplifygen3EnvironmentWebSkewProtectionConfigOutputReference.getNumberAttribute.parameter.terraformAttribute"></a>

- *Type:* string

---

##### `getNumberListAttribute` <a name="getNumberListAttribute" id="@cdktn/provider-awscc.amplifygen3Environment.Amplifygen3EnvironmentWebSkewProtectionConfigOutputReference.getNumberListAttribute"></a>

```typescript
public getNumberListAttribute(terraformAttribute: string): number[]
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-awscc.amplifygen3Environment.Amplifygen3EnvironmentWebSkewProtectionConfigOutputReference.getNumberListAttribute.parameter.terraformAttribute"></a>

- *Type:* string

---

##### `getNumberMapAttribute` <a name="getNumberMapAttribute" id="@cdktn/provider-awscc.amplifygen3Environment.Amplifygen3EnvironmentWebSkewProtectionConfigOutputReference.getNumberMapAttribute"></a>

```typescript
public getNumberMapAttribute(terraformAttribute: string): {[ key: string ]: number}
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-awscc.amplifygen3Environment.Amplifygen3EnvironmentWebSkewProtectionConfigOutputReference.getNumberMapAttribute.parameter.terraformAttribute"></a>

- *Type:* string

---

##### `getStringAttribute` <a name="getStringAttribute" id="@cdktn/provider-awscc.amplifygen3Environment.Amplifygen3EnvironmentWebSkewProtectionConfigOutputReference.getStringAttribute"></a>

```typescript
public getStringAttribute(terraformAttribute: string): string
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-awscc.amplifygen3Environment.Amplifygen3EnvironmentWebSkewProtectionConfigOutputReference.getStringAttribute.parameter.terraformAttribute"></a>

- *Type:* string

---

##### `getStringMapAttribute` <a name="getStringMapAttribute" id="@cdktn/provider-awscc.amplifygen3Environment.Amplifygen3EnvironmentWebSkewProtectionConfigOutputReference.getStringMapAttribute"></a>

```typescript
public getStringMapAttribute(terraformAttribute: string): {[ key: string ]: string}
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-awscc.amplifygen3Environment.Amplifygen3EnvironmentWebSkewProtectionConfigOutputReference.getStringMapAttribute.parameter.terraformAttribute"></a>

- *Type:* string

---

##### `interpolationForAttribute` <a name="interpolationForAttribute" id="@cdktn/provider-awscc.amplifygen3Environment.Amplifygen3EnvironmentWebSkewProtectionConfigOutputReference.interpolationForAttribute"></a>

```typescript
public interpolationForAttribute(property: string): IResolvable
```

###### `property`<sup>Required</sup> <a name="property" id="@cdktn/provider-awscc.amplifygen3Environment.Amplifygen3EnvironmentWebSkewProtectionConfigOutputReference.interpolationForAttribute.parameter.property"></a>

- *Type:* string

---

##### `resolve` <a name="resolve" id="@cdktn/provider-awscc.amplifygen3Environment.Amplifygen3EnvironmentWebSkewProtectionConfigOutputReference.resolve"></a>

```typescript
public resolve(_context: IResolveContext): any
```

Produce the Token's value at resolution time.

###### `_context`<sup>Required</sup> <a name="_context" id="@cdktn/provider-awscc.amplifygen3Environment.Amplifygen3EnvironmentWebSkewProtectionConfigOutputReference.resolve.parameter._context"></a>

- *Type:* cdktn.IResolveContext

---

##### `toString` <a name="toString" id="@cdktn/provider-awscc.amplifygen3Environment.Amplifygen3EnvironmentWebSkewProtectionConfigOutputReference.toString"></a>

```typescript
public toString(): string
```

Return a string representation of this resolvable object.

Returns a reversible string representation.

##### `resetCookieMaxAgeSeconds` <a name="resetCookieMaxAgeSeconds" id="@cdktn/provider-awscc.amplifygen3Environment.Amplifygen3EnvironmentWebSkewProtectionConfigOutputReference.resetCookieMaxAgeSeconds"></a>

```typescript
public resetCookieMaxAgeSeconds(): void
```

##### `resetStatus` <a name="resetStatus" id="@cdktn/provider-awscc.amplifygen3Environment.Amplifygen3EnvironmentWebSkewProtectionConfigOutputReference.resetStatus"></a>

```typescript
public resetStatus(): void
```


#### Properties <a name="Properties" id="Properties"></a>

| **Name** | **Type** | **Description** |
| --- | --- | --- |
| <code><a href="#@cdktn/provider-awscc.amplifygen3Environment.Amplifygen3EnvironmentWebSkewProtectionConfigOutputReference.property.creationStack">creationStack</a></code> | <code>string[]</code> | The creation stack of this resolvable which will be appended to errors thrown during resolution. |
| <code><a href="#@cdktn/provider-awscc.amplifygen3Environment.Amplifygen3EnvironmentWebSkewProtectionConfigOutputReference.property.fqn">fqn</a></code> | <code>string</code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.amplifygen3Environment.Amplifygen3EnvironmentWebSkewProtectionConfigOutputReference.property.cookieMaxAgeSecondsInput">cookieMaxAgeSecondsInput</a></code> | <code>number</code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.amplifygen3Environment.Amplifygen3EnvironmentWebSkewProtectionConfigOutputReference.property.statusInput">statusInput</a></code> | <code>string</code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.amplifygen3Environment.Amplifygen3EnvironmentWebSkewProtectionConfigOutputReference.property.cookieMaxAgeSeconds">cookieMaxAgeSeconds</a></code> | <code>number</code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.amplifygen3Environment.Amplifygen3EnvironmentWebSkewProtectionConfigOutputReference.property.status">status</a></code> | <code>string</code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.amplifygen3Environment.Amplifygen3EnvironmentWebSkewProtectionConfigOutputReference.property.internalValue">internalValue</a></code> | <code>cdktn.IResolvable \| <a href="#@cdktn/provider-awscc.amplifygen3Environment.Amplifygen3EnvironmentWebSkewProtectionConfig">Amplifygen3EnvironmentWebSkewProtectionConfig</a></code> | *No description.* |

---

##### `creationStack`<sup>Required</sup> <a name="creationStack" id="@cdktn/provider-awscc.amplifygen3Environment.Amplifygen3EnvironmentWebSkewProtectionConfigOutputReference.property.creationStack"></a>

```typescript
public readonly creationStack: string[];
```

- *Type:* string[]

The creation stack of this resolvable which will be appended to errors thrown during resolution.

If this returns an empty array the stack will not be attached.

---

##### `fqn`<sup>Required</sup> <a name="fqn" id="@cdktn/provider-awscc.amplifygen3Environment.Amplifygen3EnvironmentWebSkewProtectionConfigOutputReference.property.fqn"></a>

```typescript
public readonly fqn: string;
```

- *Type:* string

---

##### `cookieMaxAgeSecondsInput`<sup>Optional</sup> <a name="cookieMaxAgeSecondsInput" id="@cdktn/provider-awscc.amplifygen3Environment.Amplifygen3EnvironmentWebSkewProtectionConfigOutputReference.property.cookieMaxAgeSecondsInput"></a>

```typescript
public readonly cookieMaxAgeSecondsInput: number;
```

- *Type:* number

---

##### `statusInput`<sup>Optional</sup> <a name="statusInput" id="@cdktn/provider-awscc.amplifygen3Environment.Amplifygen3EnvironmentWebSkewProtectionConfigOutputReference.property.statusInput"></a>

```typescript
public readonly statusInput: string;
```

- *Type:* string

---

##### `cookieMaxAgeSeconds`<sup>Required</sup> <a name="cookieMaxAgeSeconds" id="@cdktn/provider-awscc.amplifygen3Environment.Amplifygen3EnvironmentWebSkewProtectionConfigOutputReference.property.cookieMaxAgeSeconds"></a>

```typescript
public readonly cookieMaxAgeSeconds: number;
```

- *Type:* number

---

##### `status`<sup>Required</sup> <a name="status" id="@cdktn/provider-awscc.amplifygen3Environment.Amplifygen3EnvironmentWebSkewProtectionConfigOutputReference.property.status"></a>

```typescript
public readonly status: string;
```

- *Type:* string

---

##### `internalValue`<sup>Optional</sup> <a name="internalValue" id="@cdktn/provider-awscc.amplifygen3Environment.Amplifygen3EnvironmentWebSkewProtectionConfigOutputReference.property.internalValue"></a>

```typescript
public readonly internalValue: IResolvable | Amplifygen3EnvironmentWebSkewProtectionConfig;
```

- *Type:* cdktn.IResolvable | <a href="#@cdktn/provider-awscc.amplifygen3Environment.Amplifygen3EnvironmentWebSkewProtectionConfig">Amplifygen3EnvironmentWebSkewProtectionConfig</a>

---



