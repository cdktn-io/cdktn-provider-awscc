# `dataAwsccCredentialbrokerCredentialProviderPool` Submodule <a name="`dataAwsccCredentialbrokerCredentialProviderPool` Submodule" id="@cdktn/provider-awscc.dataAwsccCredentialbrokerCredentialProviderPool"></a>

## Constructs <a name="Constructs" id="Constructs"></a>

### DataAwsccCredentialbrokerCredentialProviderPool <a name="DataAwsccCredentialbrokerCredentialProviderPool" id="@cdktn/provider-awscc.dataAwsccCredentialbrokerCredentialProviderPool.DataAwsccCredentialbrokerCredentialProviderPool"></a>

- *Implements:* github.com/aws/constructs-go/constructs/v10.IConstruct, github.com/aws/constructs-go/constructs/v10.IDependable, github.com/open-constructs/cdk-terrain-go/cdktn.ITerraformResource, github.com/open-constructs/cdk-terrain-go/cdktn.ITerraformDependable, github.com/open-constructs/cdk-terrain-go/cdktn.ITerraformAddressable, github.com/open-constructs/cdk-terrain-go/cdktn.IInterpolatingParent

Represents a {@link https://registry.terraform.io/providers/hashicorp/awscc/1.112.0/docs/data-sources/credentialbroker_credential_provider_pool | awscc_credentialbroker_credential_provider_pool}.

#### Initializers <a name="Initializers" id="@cdktn/provider-awscc.dataAwsccCredentialbrokerCredentialProviderPool.DataAwsccCredentialbrokerCredentialProviderPool.Initializer"></a>

```go
import "github.com/cdktn-io/cdktn-provider-awscc-go/credentialbroker/v3/dataawscccredentialbrokercredentialproviderpool"

dataawscccredentialbrokercredentialproviderpool.NewDataAwsccCredentialbrokerCredentialProviderPool(scope Construct, id *string, config DataAwsccCredentialbrokerCredentialProviderPoolConfig) DataAwsccCredentialbrokerCredentialProviderPool
```

| **Name** | **Type** | **Description** |
| --- | --- | --- |
| <code><a href="#@cdktn/provider-awscc.dataAwsccCredentialbrokerCredentialProviderPool.DataAwsccCredentialbrokerCredentialProviderPool.Initializer.parameter.scope">scope</a></code> | <code>github.com/aws/constructs-go/constructs/v10.Construct</code> | The scope in which to define this construct. |
| <code><a href="#@cdktn/provider-awscc.dataAwsccCredentialbrokerCredentialProviderPool.DataAwsccCredentialbrokerCredentialProviderPool.Initializer.parameter.id">id</a></code> | <code>*string</code> | The scoped construct ID. |
| <code><a href="#@cdktn/provider-awscc.dataAwsccCredentialbrokerCredentialProviderPool.DataAwsccCredentialbrokerCredentialProviderPool.Initializer.parameter.config">config</a></code> | <code><a href="#@cdktn/provider-awscc.dataAwsccCredentialbrokerCredentialProviderPool.DataAwsccCredentialbrokerCredentialProviderPoolConfig">DataAwsccCredentialbrokerCredentialProviderPoolConfig</a></code> | *No description.* |

---

##### `scope`<sup>Required</sup> <a name="scope" id="@cdktn/provider-awscc.dataAwsccCredentialbrokerCredentialProviderPool.DataAwsccCredentialbrokerCredentialProviderPool.Initializer.parameter.scope"></a>

- *Type:* github.com/aws/constructs-go/constructs/v10.Construct

The scope in which to define this construct.

---

##### `id`<sup>Required</sup> <a name="id" id="@cdktn/provider-awscc.dataAwsccCredentialbrokerCredentialProviderPool.DataAwsccCredentialbrokerCredentialProviderPool.Initializer.parameter.id"></a>

- *Type:* *string

The scoped construct ID.

Must be unique amongst siblings in the same scope

---

##### `config`<sup>Required</sup> <a name="config" id="@cdktn/provider-awscc.dataAwsccCredentialbrokerCredentialProviderPool.DataAwsccCredentialbrokerCredentialProviderPool.Initializer.parameter.config"></a>

- *Type:* <a href="#@cdktn/provider-awscc.dataAwsccCredentialbrokerCredentialProviderPool.DataAwsccCredentialbrokerCredentialProviderPoolConfig">DataAwsccCredentialbrokerCredentialProviderPoolConfig</a>

---

#### Methods <a name="Methods" id="Methods"></a>

| **Name** | **Description** |
| --- | --- |
| <code><a href="#@cdktn/provider-awscc.dataAwsccCredentialbrokerCredentialProviderPool.DataAwsccCredentialbrokerCredentialProviderPool.toString">ToString</a></code> | Returns a string representation of this construct. |
| <code><a href="#@cdktn/provider-awscc.dataAwsccCredentialbrokerCredentialProviderPool.DataAwsccCredentialbrokerCredentialProviderPool.with">With</a></code> | Applies one or more mixins to this construct. |
| <code><a href="#@cdktn/provider-awscc.dataAwsccCredentialbrokerCredentialProviderPool.DataAwsccCredentialbrokerCredentialProviderPool.addOverride">AddOverride</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.dataAwsccCredentialbrokerCredentialProviderPool.DataAwsccCredentialbrokerCredentialProviderPool.overrideLogicalId">OverrideLogicalId</a></code> | Overrides the auto-generated logical ID with a specific ID. |
| <code><a href="#@cdktn/provider-awscc.dataAwsccCredentialbrokerCredentialProviderPool.DataAwsccCredentialbrokerCredentialProviderPool.resetOverrideLogicalId">ResetOverrideLogicalId</a></code> | Resets a previously passed logical Id to use the auto-generated logical id again. |
| <code><a href="#@cdktn/provider-awscc.dataAwsccCredentialbrokerCredentialProviderPool.DataAwsccCredentialbrokerCredentialProviderPool.toHclTerraform">ToHclTerraform</a></code> | Adds this resource to the terraform JSON output. |
| <code><a href="#@cdktn/provider-awscc.dataAwsccCredentialbrokerCredentialProviderPool.DataAwsccCredentialbrokerCredentialProviderPool.toMetadata">ToMetadata</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.dataAwsccCredentialbrokerCredentialProviderPool.DataAwsccCredentialbrokerCredentialProviderPool.toTerraform">ToTerraform</a></code> | Adds this resource to the terraform JSON output. |
| <code><a href="#@cdktn/provider-awscc.dataAwsccCredentialbrokerCredentialProviderPool.DataAwsccCredentialbrokerCredentialProviderPool.addDependsOn">AddDependsOn</a></code> | Adds a dependency on another element, rendered in `depends_on` after the existing entries of `dependsOn`. |
| <code><a href="#@cdktn/provider-awscc.dataAwsccCredentialbrokerCredentialProviderPool.DataAwsccCredentialbrokerCredentialProviderPool.getAnyMapAttribute">GetAnyMapAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.dataAwsccCredentialbrokerCredentialProviderPool.DataAwsccCredentialbrokerCredentialProviderPool.getBooleanAttribute">GetBooleanAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.dataAwsccCredentialbrokerCredentialProviderPool.DataAwsccCredentialbrokerCredentialProviderPool.getBooleanMapAttribute">GetBooleanMapAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.dataAwsccCredentialbrokerCredentialProviderPool.DataAwsccCredentialbrokerCredentialProviderPool.getListAttribute">GetListAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.dataAwsccCredentialbrokerCredentialProviderPool.DataAwsccCredentialbrokerCredentialProviderPool.getNumberAttribute">GetNumberAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.dataAwsccCredentialbrokerCredentialProviderPool.DataAwsccCredentialbrokerCredentialProviderPool.getNumberListAttribute">GetNumberListAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.dataAwsccCredentialbrokerCredentialProviderPool.DataAwsccCredentialbrokerCredentialProviderPool.getNumberMapAttribute">GetNumberMapAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.dataAwsccCredentialbrokerCredentialProviderPool.DataAwsccCredentialbrokerCredentialProviderPool.getStringAttribute">GetStringAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.dataAwsccCredentialbrokerCredentialProviderPool.DataAwsccCredentialbrokerCredentialProviderPool.getStringMapAttribute">GetStringMapAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.dataAwsccCredentialbrokerCredentialProviderPool.DataAwsccCredentialbrokerCredentialProviderPool.instanceFqn">InstanceFqn</a></code> | Address of one instance of this data source when it was created with `forEach` or `count`, usable wherever an `fqn` is, e.g. to reach an attribute of that instance with `Fn.lookupNested(res.instanceFqn("key"), ["attr"])`, which renders `data.type.id["key"].attr`. `Fn.lookupNested(res.fqn, ["key", "attr"])` would render `data.type.id.key.attr`, which Terraform rejects for `for_each`. |
| <code><a href="#@cdktn/provider-awscc.dataAwsccCredentialbrokerCredentialProviderPool.DataAwsccCredentialbrokerCredentialProviderPool.interpolationForAttribute">InterpolationForAttribute</a></code> | *No description.* |

---

##### `ToString` <a name="ToString" id="@cdktn/provider-awscc.dataAwsccCredentialbrokerCredentialProviderPool.DataAwsccCredentialbrokerCredentialProviderPool.toString"></a>

```go
func ToString() *string
```

Returns a string representation of this construct.

##### `With` <a name="With" id="@cdktn/provider-awscc.dataAwsccCredentialbrokerCredentialProviderPool.DataAwsccCredentialbrokerCredentialProviderPool.with"></a>

```go
func With(mixins ...IMixin) IConstruct
```

Applies one or more mixins to this construct.

Mixins are applied in order. The list of constructs is captured at the
start of the call, so constructs added by a mixin will not be visited.
Use multiple `with()` calls if subsequent mixins should apply to added
constructs.

###### `mixins`<sup>Required</sup> <a name="mixins" id="@cdktn/provider-awscc.dataAwsccCredentialbrokerCredentialProviderPool.DataAwsccCredentialbrokerCredentialProviderPool.with.parameter.mixins"></a>

- *Type:* ...github.com/aws/constructs-go/constructs/v10.IMixin

The mixins to apply.

---

##### `AddOverride` <a name="AddOverride" id="@cdktn/provider-awscc.dataAwsccCredentialbrokerCredentialProviderPool.DataAwsccCredentialbrokerCredentialProviderPool.addOverride"></a>

```go
func AddOverride(path *string, value interface{})
```

###### `path`<sup>Required</sup> <a name="path" id="@cdktn/provider-awscc.dataAwsccCredentialbrokerCredentialProviderPool.DataAwsccCredentialbrokerCredentialProviderPool.addOverride.parameter.path"></a>

- *Type:* *string

---

###### `value`<sup>Required</sup> <a name="value" id="@cdktn/provider-awscc.dataAwsccCredentialbrokerCredentialProviderPool.DataAwsccCredentialbrokerCredentialProviderPool.addOverride.parameter.value"></a>

- *Type:* interface{}

---

##### `OverrideLogicalId` <a name="OverrideLogicalId" id="@cdktn/provider-awscc.dataAwsccCredentialbrokerCredentialProviderPool.DataAwsccCredentialbrokerCredentialProviderPool.overrideLogicalId"></a>

```go
func OverrideLogicalId(newLogicalId *string)
```

Overrides the auto-generated logical ID with a specific ID.

###### `newLogicalId`<sup>Required</sup> <a name="newLogicalId" id="@cdktn/provider-awscc.dataAwsccCredentialbrokerCredentialProviderPool.DataAwsccCredentialbrokerCredentialProviderPool.overrideLogicalId.parameter.newLogicalId"></a>

- *Type:* *string

The new logical ID to use for this stack element.

---

##### `ResetOverrideLogicalId` <a name="ResetOverrideLogicalId" id="@cdktn/provider-awscc.dataAwsccCredentialbrokerCredentialProviderPool.DataAwsccCredentialbrokerCredentialProviderPool.resetOverrideLogicalId"></a>

```go
func ResetOverrideLogicalId()
```

Resets a previously passed logical Id to use the auto-generated logical id again.

##### `ToHclTerraform` <a name="ToHclTerraform" id="@cdktn/provider-awscc.dataAwsccCredentialbrokerCredentialProviderPool.DataAwsccCredentialbrokerCredentialProviderPool.toHclTerraform"></a>

```go
func ToHclTerraform() interface{}
```

Adds this resource to the terraform JSON output.

##### `ToMetadata` <a name="ToMetadata" id="@cdktn/provider-awscc.dataAwsccCredentialbrokerCredentialProviderPool.DataAwsccCredentialbrokerCredentialProviderPool.toMetadata"></a>

```go
func ToMetadata() interface{}
```

##### `ToTerraform` <a name="ToTerraform" id="@cdktn/provider-awscc.dataAwsccCredentialbrokerCredentialProviderPool.DataAwsccCredentialbrokerCredentialProviderPool.toTerraform"></a>

```go
func ToTerraform() interface{}
```

Adds this resource to the terraform JSON output.

##### `AddDependsOn` <a name="AddDependsOn" id="@cdktn/provider-awscc.dataAwsccCredentialbrokerCredentialProviderPool.DataAwsccCredentialbrokerCredentialProviderPool.addDependsOn"></a>

```go
func AddDependsOn(dependency ITerraformDependable)
```

Adds a dependency on another element, rendered in `depends_on` after the existing entries of `dependsOn`.

###### `dependency`<sup>Required</sup> <a name="dependency" id="@cdktn/provider-awscc.dataAwsccCredentialbrokerCredentialProviderPool.DataAwsccCredentialbrokerCredentialProviderPool.addDependsOn.parameter.dependency"></a>

- *Type:* github.com/open-constructs/cdk-terrain-go/cdktn.ITerraformDependable

---

##### `GetAnyMapAttribute` <a name="GetAnyMapAttribute" id="@cdktn/provider-awscc.dataAwsccCredentialbrokerCredentialProviderPool.DataAwsccCredentialbrokerCredentialProviderPool.getAnyMapAttribute"></a>

```go
func GetAnyMapAttribute(terraformAttribute *string) *map[string]interface{}
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-awscc.dataAwsccCredentialbrokerCredentialProviderPool.DataAwsccCredentialbrokerCredentialProviderPool.getAnyMapAttribute.parameter.terraformAttribute"></a>

- *Type:* *string

---

##### `GetBooleanAttribute` <a name="GetBooleanAttribute" id="@cdktn/provider-awscc.dataAwsccCredentialbrokerCredentialProviderPool.DataAwsccCredentialbrokerCredentialProviderPool.getBooleanAttribute"></a>

```go
func GetBooleanAttribute(terraformAttribute *string) IResolvable
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-awscc.dataAwsccCredentialbrokerCredentialProviderPool.DataAwsccCredentialbrokerCredentialProviderPool.getBooleanAttribute.parameter.terraformAttribute"></a>

- *Type:* *string

---

##### `GetBooleanMapAttribute` <a name="GetBooleanMapAttribute" id="@cdktn/provider-awscc.dataAwsccCredentialbrokerCredentialProviderPool.DataAwsccCredentialbrokerCredentialProviderPool.getBooleanMapAttribute"></a>

```go
func GetBooleanMapAttribute(terraformAttribute *string) *map[string]*bool
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-awscc.dataAwsccCredentialbrokerCredentialProviderPool.DataAwsccCredentialbrokerCredentialProviderPool.getBooleanMapAttribute.parameter.terraformAttribute"></a>

- *Type:* *string

---

##### `GetListAttribute` <a name="GetListAttribute" id="@cdktn/provider-awscc.dataAwsccCredentialbrokerCredentialProviderPool.DataAwsccCredentialbrokerCredentialProviderPool.getListAttribute"></a>

```go
func GetListAttribute(terraformAttribute *string) *[]*string
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-awscc.dataAwsccCredentialbrokerCredentialProviderPool.DataAwsccCredentialbrokerCredentialProviderPool.getListAttribute.parameter.terraformAttribute"></a>

- *Type:* *string

---

##### `GetNumberAttribute` <a name="GetNumberAttribute" id="@cdktn/provider-awscc.dataAwsccCredentialbrokerCredentialProviderPool.DataAwsccCredentialbrokerCredentialProviderPool.getNumberAttribute"></a>

```go
func GetNumberAttribute(terraformAttribute *string) *f64
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-awscc.dataAwsccCredentialbrokerCredentialProviderPool.DataAwsccCredentialbrokerCredentialProviderPool.getNumberAttribute.parameter.terraformAttribute"></a>

- *Type:* *string

---

##### `GetNumberListAttribute` <a name="GetNumberListAttribute" id="@cdktn/provider-awscc.dataAwsccCredentialbrokerCredentialProviderPool.DataAwsccCredentialbrokerCredentialProviderPool.getNumberListAttribute"></a>

```go
func GetNumberListAttribute(terraformAttribute *string) *[]*f64
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-awscc.dataAwsccCredentialbrokerCredentialProviderPool.DataAwsccCredentialbrokerCredentialProviderPool.getNumberListAttribute.parameter.terraformAttribute"></a>

- *Type:* *string

---

##### `GetNumberMapAttribute` <a name="GetNumberMapAttribute" id="@cdktn/provider-awscc.dataAwsccCredentialbrokerCredentialProviderPool.DataAwsccCredentialbrokerCredentialProviderPool.getNumberMapAttribute"></a>

```go
func GetNumberMapAttribute(terraformAttribute *string) *map[string]*f64
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-awscc.dataAwsccCredentialbrokerCredentialProviderPool.DataAwsccCredentialbrokerCredentialProviderPool.getNumberMapAttribute.parameter.terraformAttribute"></a>

- *Type:* *string

---

##### `GetStringAttribute` <a name="GetStringAttribute" id="@cdktn/provider-awscc.dataAwsccCredentialbrokerCredentialProviderPool.DataAwsccCredentialbrokerCredentialProviderPool.getStringAttribute"></a>

```go
func GetStringAttribute(terraformAttribute *string) *string
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-awscc.dataAwsccCredentialbrokerCredentialProviderPool.DataAwsccCredentialbrokerCredentialProviderPool.getStringAttribute.parameter.terraformAttribute"></a>

- *Type:* *string

---

##### `GetStringMapAttribute` <a name="GetStringMapAttribute" id="@cdktn/provider-awscc.dataAwsccCredentialbrokerCredentialProviderPool.DataAwsccCredentialbrokerCredentialProviderPool.getStringMapAttribute"></a>

```go
func GetStringMapAttribute(terraformAttribute *string) *map[string]*string
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-awscc.dataAwsccCredentialbrokerCredentialProviderPool.DataAwsccCredentialbrokerCredentialProviderPool.getStringMapAttribute.parameter.terraformAttribute"></a>

- *Type:* *string

---

##### `InstanceFqn` <a name="InstanceFqn" id="@cdktn/provider-awscc.dataAwsccCredentialbrokerCredentialProviderPool.DataAwsccCredentialbrokerCredentialProviderPool.instanceFqn"></a>

```go
func InstanceFqn(key interface{}) *string
```

Address of one instance of this data source when it was created with `forEach` or `count`, usable wherever an `fqn` is, e.g. to reach an attribute of that instance with `Fn.lookupNested(res.instanceFqn("key"), ["attr"])`, which renders `data.type.id["key"].attr`. `Fn.lookupNested(res.fqn, ["key", "attr"])` would render `data.type.id.key.attr`, which Terraform rejects for `for_each`.

###### `key`<sup>Required</sup> <a name="key" id="@cdktn/provider-awscc.dataAwsccCredentialbrokerCredentialProviderPool.DataAwsccCredentialbrokerCredentialProviderPool.instanceFqn.parameter.key"></a>

- *Type:* interface{}

the `for_each` key (string) or `count` index (number);

may be a
token, in which case it renders as `data.type.id[<expression>]`

---

##### `InterpolationForAttribute` <a name="InterpolationForAttribute" id="@cdktn/provider-awscc.dataAwsccCredentialbrokerCredentialProviderPool.DataAwsccCredentialbrokerCredentialProviderPool.interpolationForAttribute"></a>

```go
func InterpolationForAttribute(terraformAttribute *string) IResolvable
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-awscc.dataAwsccCredentialbrokerCredentialProviderPool.DataAwsccCredentialbrokerCredentialProviderPool.interpolationForAttribute.parameter.terraformAttribute"></a>

- *Type:* *string

---

#### Static Functions <a name="Static Functions" id="Static Functions"></a>

| **Name** | **Description** |
| --- | --- |
| <code><a href="#@cdktn/provider-awscc.dataAwsccCredentialbrokerCredentialProviderPool.DataAwsccCredentialbrokerCredentialProviderPool.isConstruct">IsConstruct</a></code> | Checks if `x` is a construct. |
| <code><a href="#@cdktn/provider-awscc.dataAwsccCredentialbrokerCredentialProviderPool.DataAwsccCredentialbrokerCredentialProviderPool.isTerraformElement">IsTerraformElement</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.dataAwsccCredentialbrokerCredentialProviderPool.DataAwsccCredentialbrokerCredentialProviderPool.isTerraformDataSource">IsTerraformDataSource</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.dataAwsccCredentialbrokerCredentialProviderPool.DataAwsccCredentialbrokerCredentialProviderPool.generateConfigForImport">GenerateConfigForImport</a></code> | Generates CDKTN code for importing a DataAwsccCredentialbrokerCredentialProviderPool resource upon running "cdktn plan <stack-name>". |

---

##### `IsConstruct` <a name="IsConstruct" id="@cdktn/provider-awscc.dataAwsccCredentialbrokerCredentialProviderPool.DataAwsccCredentialbrokerCredentialProviderPool.isConstruct"></a>

```go
import "github.com/cdktn-io/cdktn-provider-awscc-go/credentialbroker/v3/dataawscccredentialbrokercredentialproviderpool"

dataawscccredentialbrokercredentialproviderpool.DataAwsccCredentialbrokerCredentialProviderPool_IsConstruct(x interface{}) *bool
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

###### `x`<sup>Required</sup> <a name="x" id="@cdktn/provider-awscc.dataAwsccCredentialbrokerCredentialProviderPool.DataAwsccCredentialbrokerCredentialProviderPool.isConstruct.parameter.x"></a>

- *Type:* interface{}

Any object.

---

##### `IsTerraformElement` <a name="IsTerraformElement" id="@cdktn/provider-awscc.dataAwsccCredentialbrokerCredentialProviderPool.DataAwsccCredentialbrokerCredentialProviderPool.isTerraformElement"></a>

```go
import "github.com/cdktn-io/cdktn-provider-awscc-go/credentialbroker/v3/dataawscccredentialbrokercredentialproviderpool"

dataawscccredentialbrokercredentialproviderpool.DataAwsccCredentialbrokerCredentialProviderPool_IsTerraformElement(x interface{}) *bool
```

###### `x`<sup>Required</sup> <a name="x" id="@cdktn/provider-awscc.dataAwsccCredentialbrokerCredentialProviderPool.DataAwsccCredentialbrokerCredentialProviderPool.isTerraformElement.parameter.x"></a>

- *Type:* interface{}

---

##### `IsTerraformDataSource` <a name="IsTerraformDataSource" id="@cdktn/provider-awscc.dataAwsccCredentialbrokerCredentialProviderPool.DataAwsccCredentialbrokerCredentialProviderPool.isTerraformDataSource"></a>

```go
import "github.com/cdktn-io/cdktn-provider-awscc-go/credentialbroker/v3/dataawscccredentialbrokercredentialproviderpool"

dataawscccredentialbrokercredentialproviderpool.DataAwsccCredentialbrokerCredentialProviderPool_IsTerraformDataSource(x interface{}) *bool
```

###### `x`<sup>Required</sup> <a name="x" id="@cdktn/provider-awscc.dataAwsccCredentialbrokerCredentialProviderPool.DataAwsccCredentialbrokerCredentialProviderPool.isTerraformDataSource.parameter.x"></a>

- *Type:* interface{}

---

##### `GenerateConfigForImport` <a name="GenerateConfigForImport" id="@cdktn/provider-awscc.dataAwsccCredentialbrokerCredentialProviderPool.DataAwsccCredentialbrokerCredentialProviderPool.generateConfigForImport"></a>

```go
import "github.com/cdktn-io/cdktn-provider-awscc-go/credentialbroker/v3/dataawscccredentialbrokercredentialproviderpool"

dataawscccredentialbrokercredentialproviderpool.DataAwsccCredentialbrokerCredentialProviderPool_GenerateConfigForImport(scope Construct, importToId *string, importFromId *string, provider TerraformProvider) ImportableResource
```

Generates CDKTN code for importing a DataAwsccCredentialbrokerCredentialProviderPool resource upon running "cdktn plan <stack-name>".

###### `scope`<sup>Required</sup> <a name="scope" id="@cdktn/provider-awscc.dataAwsccCredentialbrokerCredentialProviderPool.DataAwsccCredentialbrokerCredentialProviderPool.generateConfigForImport.parameter.scope"></a>

- *Type:* github.com/aws/constructs-go/constructs/v10.Construct

The scope in which to define this construct.

---

###### `importToId`<sup>Required</sup> <a name="importToId" id="@cdktn/provider-awscc.dataAwsccCredentialbrokerCredentialProviderPool.DataAwsccCredentialbrokerCredentialProviderPool.generateConfigForImport.parameter.importToId"></a>

- *Type:* *string

The construct id used in the generated config for the DataAwsccCredentialbrokerCredentialProviderPool to import.

---

###### `importFromId`<sup>Required</sup> <a name="importFromId" id="@cdktn/provider-awscc.dataAwsccCredentialbrokerCredentialProviderPool.DataAwsccCredentialbrokerCredentialProviderPool.generateConfigForImport.parameter.importFromId"></a>

- *Type:* *string

The id of the existing DataAwsccCredentialbrokerCredentialProviderPool that should be imported.

Refer to the {@link https://registry.terraform.io/providers/hashicorp/awscc/1.112.0/docs/data-sources/credentialbroker_credential_provider_pool#import | import section} in the documentation of this resource for the id to use

---

###### `provider`<sup>Optional</sup> <a name="provider" id="@cdktn/provider-awscc.dataAwsccCredentialbrokerCredentialProviderPool.DataAwsccCredentialbrokerCredentialProviderPool.generateConfigForImport.parameter.provider"></a>

- *Type:* github.com/open-constructs/cdk-terrain-go/cdktn.TerraformProvider

? Optional instance of the provider where the DataAwsccCredentialbrokerCredentialProviderPool to import is found.

---

#### Properties <a name="Properties" id="Properties"></a>

| **Name** | **Type** | **Description** |
| --- | --- | --- |
| <code><a href="#@cdktn/provider-awscc.dataAwsccCredentialbrokerCredentialProviderPool.DataAwsccCredentialbrokerCredentialProviderPool.property.node">Node</a></code> | <code>github.com/aws/constructs-go/constructs/v10.Node</code> | The tree node. |
| <code><a href="#@cdktn/provider-awscc.dataAwsccCredentialbrokerCredentialProviderPool.DataAwsccCredentialbrokerCredentialProviderPool.property.cdktfStack">CdktfStack</a></code> | <code>github.com/open-constructs/cdk-terrain-go/cdktn.TerraformStack</code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.dataAwsccCredentialbrokerCredentialProviderPool.DataAwsccCredentialbrokerCredentialProviderPool.property.fqn">Fqn</a></code> | <code>*string</code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.dataAwsccCredentialbrokerCredentialProviderPool.DataAwsccCredentialbrokerCredentialProviderPool.property.friendlyUniqueId">FriendlyUniqueId</a></code> | <code>*string</code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.dataAwsccCredentialbrokerCredentialProviderPool.DataAwsccCredentialbrokerCredentialProviderPool.property.terraformMetaArguments">TerraformMetaArguments</a></code> | <code>*map[string]interface{}</code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.dataAwsccCredentialbrokerCredentialProviderPool.DataAwsccCredentialbrokerCredentialProviderPool.property.terraformResourceType">TerraformResourceType</a></code> | <code>*string</code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.dataAwsccCredentialbrokerCredentialProviderPool.DataAwsccCredentialbrokerCredentialProviderPool.property.terraformGeneratorMetadata">TerraformGeneratorMetadata</a></code> | <code>github.com/open-constructs/cdk-terrain-go/cdktn.TerraformProviderGeneratorMetadata</code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.dataAwsccCredentialbrokerCredentialProviderPool.DataAwsccCredentialbrokerCredentialProviderPool.property.count">Count</a></code> | <code>interface{}</code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.dataAwsccCredentialbrokerCredentialProviderPool.DataAwsccCredentialbrokerCredentialProviderPool.property.dependsOn">DependsOn</a></code> | <code>*[]*string</code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.dataAwsccCredentialbrokerCredentialProviderPool.DataAwsccCredentialbrokerCredentialProviderPool.property.forEach">ForEach</a></code> | <code>github.com/open-constructs/cdk-terrain-go/cdktn.ITerraformIterator</code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.dataAwsccCredentialbrokerCredentialProviderPool.DataAwsccCredentialbrokerCredentialProviderPool.property.lifecycle">Lifecycle</a></code> | <code>github.com/open-constructs/cdk-terrain-go/cdktn.TerraformResourceLifecycle</code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.dataAwsccCredentialbrokerCredentialProviderPool.DataAwsccCredentialbrokerCredentialProviderPool.property.provider">Provider</a></code> | <code>github.com/open-constructs/cdk-terrain-go/cdktn.TerraformProvider</code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.dataAwsccCredentialbrokerCredentialProviderPool.DataAwsccCredentialbrokerCredentialProviderPool.property.createdAt">CreatedAt</a></code> | <code>*string</code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.dataAwsccCredentialbrokerCredentialProviderPool.DataAwsccCredentialbrokerCredentialProviderPool.property.credentialProviderPoolArn">CredentialProviderPoolArn</a></code> | <code>*string</code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.dataAwsccCredentialbrokerCredentialProviderPool.DataAwsccCredentialbrokerCredentialProviderPool.property.credentialProviderPoolIdentifier">CredentialProviderPoolIdentifier</a></code> | <code>*string</code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.dataAwsccCredentialbrokerCredentialProviderPool.DataAwsccCredentialbrokerCredentialProviderPool.property.encryptionConfiguration">EncryptionConfiguration</a></code> | <code><a href="#@cdktn/provider-awscc.dataAwsccCredentialbrokerCredentialProviderPool.DataAwsccCredentialbrokerCredentialProviderPoolEncryptionConfigurationOutputReference">DataAwsccCredentialbrokerCredentialProviderPoolEncryptionConfigurationOutputReference</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.dataAwsccCredentialbrokerCredentialProviderPool.DataAwsccCredentialbrokerCredentialProviderPool.property.identityCenterApplicationArn">IdentityCenterApplicationArn</a></code> | <code>*string</code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.dataAwsccCredentialbrokerCredentialProviderPool.DataAwsccCredentialbrokerCredentialProviderPool.property.identityCenterConfiguration">IdentityCenterConfiguration</a></code> | <code><a href="#@cdktn/provider-awscc.dataAwsccCredentialbrokerCredentialProviderPool.DataAwsccCredentialbrokerCredentialProviderPoolIdentityCenterConfigurationOutputReference">DataAwsccCredentialbrokerCredentialProviderPoolIdentityCenterConfigurationOutputReference</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.dataAwsccCredentialbrokerCredentialProviderPool.DataAwsccCredentialbrokerCredentialProviderPool.property.name">Name</a></code> | <code>*string</code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.dataAwsccCredentialbrokerCredentialProviderPool.DataAwsccCredentialbrokerCredentialProviderPool.property.status">Status</a></code> | <code>*string</code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.dataAwsccCredentialbrokerCredentialProviderPool.DataAwsccCredentialbrokerCredentialProviderPool.property.tags">Tags</a></code> | <code><a href="#@cdktn/provider-awscc.dataAwsccCredentialbrokerCredentialProviderPool.DataAwsccCredentialbrokerCredentialProviderPoolTagsList">DataAwsccCredentialbrokerCredentialProviderPoolTagsList</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.dataAwsccCredentialbrokerCredentialProviderPool.DataAwsccCredentialbrokerCredentialProviderPool.property.updatedAt">UpdatedAt</a></code> | <code>*string</code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.dataAwsccCredentialbrokerCredentialProviderPool.DataAwsccCredentialbrokerCredentialProviderPool.property.idInput">IdInput</a></code> | <code>*string</code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.dataAwsccCredentialbrokerCredentialProviderPool.DataAwsccCredentialbrokerCredentialProviderPool.property.id">Id</a></code> | <code>*string</code> | *No description.* |

---

##### `Node`<sup>Required</sup> <a name="Node" id="@cdktn/provider-awscc.dataAwsccCredentialbrokerCredentialProviderPool.DataAwsccCredentialbrokerCredentialProviderPool.property.node"></a>

```go
func Node() Node
```

- *Type:* github.com/aws/constructs-go/constructs/v10.Node

The tree node.

---

##### `CdktfStack`<sup>Required</sup> <a name="CdktfStack" id="@cdktn/provider-awscc.dataAwsccCredentialbrokerCredentialProviderPool.DataAwsccCredentialbrokerCredentialProviderPool.property.cdktfStack"></a>

```go
func CdktfStack() TerraformStack
```

- *Type:* github.com/open-constructs/cdk-terrain-go/cdktn.TerraformStack

---

##### `Fqn`<sup>Required</sup> <a name="Fqn" id="@cdktn/provider-awscc.dataAwsccCredentialbrokerCredentialProviderPool.DataAwsccCredentialbrokerCredentialProviderPool.property.fqn"></a>

```go
func Fqn() *string
```

- *Type:* *string

---

##### `FriendlyUniqueId`<sup>Required</sup> <a name="FriendlyUniqueId" id="@cdktn/provider-awscc.dataAwsccCredentialbrokerCredentialProviderPool.DataAwsccCredentialbrokerCredentialProviderPool.property.friendlyUniqueId"></a>

```go
func FriendlyUniqueId() *string
```

- *Type:* *string

---

##### `TerraformMetaArguments`<sup>Required</sup> <a name="TerraformMetaArguments" id="@cdktn/provider-awscc.dataAwsccCredentialbrokerCredentialProviderPool.DataAwsccCredentialbrokerCredentialProviderPool.property.terraformMetaArguments"></a>

```go
func TerraformMetaArguments() *map[string]interface{}
```

- *Type:* *map[string]interface{}

---

##### `TerraformResourceType`<sup>Required</sup> <a name="TerraformResourceType" id="@cdktn/provider-awscc.dataAwsccCredentialbrokerCredentialProviderPool.DataAwsccCredentialbrokerCredentialProviderPool.property.terraformResourceType"></a>

```go
func TerraformResourceType() *string
```

- *Type:* *string

---

##### `TerraformGeneratorMetadata`<sup>Optional</sup> <a name="TerraformGeneratorMetadata" id="@cdktn/provider-awscc.dataAwsccCredentialbrokerCredentialProviderPool.DataAwsccCredentialbrokerCredentialProviderPool.property.terraformGeneratorMetadata"></a>

```go
func TerraformGeneratorMetadata() TerraformProviderGeneratorMetadata
```

- *Type:* github.com/open-constructs/cdk-terrain-go/cdktn.TerraformProviderGeneratorMetadata

---

##### `Count`<sup>Optional</sup> <a name="Count" id="@cdktn/provider-awscc.dataAwsccCredentialbrokerCredentialProviderPool.DataAwsccCredentialbrokerCredentialProviderPool.property.count"></a>

```go
func Count() interface{}
```

- *Type:* interface{}

---

##### `DependsOn`<sup>Optional</sup> <a name="DependsOn" id="@cdktn/provider-awscc.dataAwsccCredentialbrokerCredentialProviderPool.DataAwsccCredentialbrokerCredentialProviderPool.property.dependsOn"></a>

```go
func DependsOn() *[]*string
```

- *Type:* *[]*string

---

##### `ForEach`<sup>Optional</sup> <a name="ForEach" id="@cdktn/provider-awscc.dataAwsccCredentialbrokerCredentialProviderPool.DataAwsccCredentialbrokerCredentialProviderPool.property.forEach"></a>

```go
func ForEach() ITerraformIterator
```

- *Type:* github.com/open-constructs/cdk-terrain-go/cdktn.ITerraformIterator

---

##### `Lifecycle`<sup>Optional</sup> <a name="Lifecycle" id="@cdktn/provider-awscc.dataAwsccCredentialbrokerCredentialProviderPool.DataAwsccCredentialbrokerCredentialProviderPool.property.lifecycle"></a>

```go
func Lifecycle() TerraformResourceLifecycle
```

- *Type:* github.com/open-constructs/cdk-terrain-go/cdktn.TerraformResourceLifecycle

---

##### `Provider`<sup>Optional</sup> <a name="Provider" id="@cdktn/provider-awscc.dataAwsccCredentialbrokerCredentialProviderPool.DataAwsccCredentialbrokerCredentialProviderPool.property.provider"></a>

```go
func Provider() TerraformProvider
```

- *Type:* github.com/open-constructs/cdk-terrain-go/cdktn.TerraformProvider

---

##### `CreatedAt`<sup>Required</sup> <a name="CreatedAt" id="@cdktn/provider-awscc.dataAwsccCredentialbrokerCredentialProviderPool.DataAwsccCredentialbrokerCredentialProviderPool.property.createdAt"></a>

```go
func CreatedAt() *string
```

- *Type:* *string

---

##### `CredentialProviderPoolArn`<sup>Required</sup> <a name="CredentialProviderPoolArn" id="@cdktn/provider-awscc.dataAwsccCredentialbrokerCredentialProviderPool.DataAwsccCredentialbrokerCredentialProviderPool.property.credentialProviderPoolArn"></a>

```go
func CredentialProviderPoolArn() *string
```

- *Type:* *string

---

##### `CredentialProviderPoolIdentifier`<sup>Required</sup> <a name="CredentialProviderPoolIdentifier" id="@cdktn/provider-awscc.dataAwsccCredentialbrokerCredentialProviderPool.DataAwsccCredentialbrokerCredentialProviderPool.property.credentialProviderPoolIdentifier"></a>

```go
func CredentialProviderPoolIdentifier() *string
```

- *Type:* *string

---

##### `EncryptionConfiguration`<sup>Required</sup> <a name="EncryptionConfiguration" id="@cdktn/provider-awscc.dataAwsccCredentialbrokerCredentialProviderPool.DataAwsccCredentialbrokerCredentialProviderPool.property.encryptionConfiguration"></a>

```go
func EncryptionConfiguration() DataAwsccCredentialbrokerCredentialProviderPoolEncryptionConfigurationOutputReference
```

- *Type:* <a href="#@cdktn/provider-awscc.dataAwsccCredentialbrokerCredentialProviderPool.DataAwsccCredentialbrokerCredentialProviderPoolEncryptionConfigurationOutputReference">DataAwsccCredentialbrokerCredentialProviderPoolEncryptionConfigurationOutputReference</a>

---

##### `IdentityCenterApplicationArn`<sup>Required</sup> <a name="IdentityCenterApplicationArn" id="@cdktn/provider-awscc.dataAwsccCredentialbrokerCredentialProviderPool.DataAwsccCredentialbrokerCredentialProviderPool.property.identityCenterApplicationArn"></a>

```go
func IdentityCenterApplicationArn() *string
```

- *Type:* *string

---

##### `IdentityCenterConfiguration`<sup>Required</sup> <a name="IdentityCenterConfiguration" id="@cdktn/provider-awscc.dataAwsccCredentialbrokerCredentialProviderPool.DataAwsccCredentialbrokerCredentialProviderPool.property.identityCenterConfiguration"></a>

```go
func IdentityCenterConfiguration() DataAwsccCredentialbrokerCredentialProviderPoolIdentityCenterConfigurationOutputReference
```

- *Type:* <a href="#@cdktn/provider-awscc.dataAwsccCredentialbrokerCredentialProviderPool.DataAwsccCredentialbrokerCredentialProviderPoolIdentityCenterConfigurationOutputReference">DataAwsccCredentialbrokerCredentialProviderPoolIdentityCenterConfigurationOutputReference</a>

---

##### `Name`<sup>Required</sup> <a name="Name" id="@cdktn/provider-awscc.dataAwsccCredentialbrokerCredentialProviderPool.DataAwsccCredentialbrokerCredentialProviderPool.property.name"></a>

```go
func Name() *string
```

- *Type:* *string

---

##### `Status`<sup>Required</sup> <a name="Status" id="@cdktn/provider-awscc.dataAwsccCredentialbrokerCredentialProviderPool.DataAwsccCredentialbrokerCredentialProviderPool.property.status"></a>

```go
func Status() *string
```

- *Type:* *string

---

##### `Tags`<sup>Required</sup> <a name="Tags" id="@cdktn/provider-awscc.dataAwsccCredentialbrokerCredentialProviderPool.DataAwsccCredentialbrokerCredentialProviderPool.property.tags"></a>

```go
func Tags() DataAwsccCredentialbrokerCredentialProviderPoolTagsList
```

- *Type:* <a href="#@cdktn/provider-awscc.dataAwsccCredentialbrokerCredentialProviderPool.DataAwsccCredentialbrokerCredentialProviderPoolTagsList">DataAwsccCredentialbrokerCredentialProviderPoolTagsList</a>

---

##### `UpdatedAt`<sup>Required</sup> <a name="UpdatedAt" id="@cdktn/provider-awscc.dataAwsccCredentialbrokerCredentialProviderPool.DataAwsccCredentialbrokerCredentialProviderPool.property.updatedAt"></a>

```go
func UpdatedAt() *string
```

- *Type:* *string

---

##### `IdInput`<sup>Optional</sup> <a name="IdInput" id="@cdktn/provider-awscc.dataAwsccCredentialbrokerCredentialProviderPool.DataAwsccCredentialbrokerCredentialProviderPool.property.idInput"></a>

```go
func IdInput() *string
```

- *Type:* *string

---

##### `Id`<sup>Required</sup> <a name="Id" id="@cdktn/provider-awscc.dataAwsccCredentialbrokerCredentialProviderPool.DataAwsccCredentialbrokerCredentialProviderPool.property.id"></a>

```go
func Id() *string
```

- *Type:* *string

---

#### Constants <a name="Constants" id="Constants"></a>

| **Name** | **Type** | **Description** |
| --- | --- | --- |
| <code><a href="#@cdktn/provider-awscc.dataAwsccCredentialbrokerCredentialProviderPool.DataAwsccCredentialbrokerCredentialProviderPool.property.tfResourceType">TfResourceType</a></code> | <code>*string</code> | *No description.* |

---

##### `TfResourceType`<sup>Required</sup> <a name="TfResourceType" id="@cdktn/provider-awscc.dataAwsccCredentialbrokerCredentialProviderPool.DataAwsccCredentialbrokerCredentialProviderPool.property.tfResourceType"></a>

```go
func TfResourceType() *string
```

- *Type:* *string

---

## Structs <a name="Structs" id="Structs"></a>

### DataAwsccCredentialbrokerCredentialProviderPoolConfig <a name="DataAwsccCredentialbrokerCredentialProviderPoolConfig" id="@cdktn/provider-awscc.dataAwsccCredentialbrokerCredentialProviderPool.DataAwsccCredentialbrokerCredentialProviderPoolConfig"></a>

#### Initializer <a name="Initializer" id="@cdktn/provider-awscc.dataAwsccCredentialbrokerCredentialProviderPool.DataAwsccCredentialbrokerCredentialProviderPoolConfig.Initializer"></a>

```go
import "github.com/cdktn-io/cdktn-provider-awscc-go/credentialbroker/v3/dataawscccredentialbrokercredentialproviderpool"

&dataawscccredentialbrokercredentialproviderpool.DataAwsccCredentialbrokerCredentialProviderPoolConfig {
	Connection: interface{},
	Count: interface{},
	DependsOn: *[]github.com/open-constructs/cdk-terrain-go/cdktn.ITerraformDependable,
	ForEach: github.com/open-constructs/cdk-terrain-go/cdktn.ITerraformIterator,
	Lifecycle: github.com/open-constructs/cdk-terrain-go/cdktn.TerraformResourceLifecycle,
	Provider: github.com/open-constructs/cdk-terrain-go/cdktn.TerraformProvider,
	Provisioners: *[]interface{},
	Id: *string,
}
```

#### Properties <a name="Properties" id="Properties"></a>

| **Name** | **Type** | **Description** |
| --- | --- | --- |
| <code><a href="#@cdktn/provider-awscc.dataAwsccCredentialbrokerCredentialProviderPool.DataAwsccCredentialbrokerCredentialProviderPoolConfig.property.connection">Connection</a></code> | <code>interface{}</code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.dataAwsccCredentialbrokerCredentialProviderPool.DataAwsccCredentialbrokerCredentialProviderPoolConfig.property.count">Count</a></code> | <code>interface{}</code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.dataAwsccCredentialbrokerCredentialProviderPool.DataAwsccCredentialbrokerCredentialProviderPoolConfig.property.dependsOn">DependsOn</a></code> | <code>*[]github.com/open-constructs/cdk-terrain-go/cdktn.ITerraformDependable</code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.dataAwsccCredentialbrokerCredentialProviderPool.DataAwsccCredentialbrokerCredentialProviderPoolConfig.property.forEach">ForEach</a></code> | <code>github.com/open-constructs/cdk-terrain-go/cdktn.ITerraformIterator</code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.dataAwsccCredentialbrokerCredentialProviderPool.DataAwsccCredentialbrokerCredentialProviderPoolConfig.property.lifecycle">Lifecycle</a></code> | <code>github.com/open-constructs/cdk-terrain-go/cdktn.TerraformResourceLifecycle</code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.dataAwsccCredentialbrokerCredentialProviderPool.DataAwsccCredentialbrokerCredentialProviderPoolConfig.property.provider">Provider</a></code> | <code>github.com/open-constructs/cdk-terrain-go/cdktn.TerraformProvider</code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.dataAwsccCredentialbrokerCredentialProviderPool.DataAwsccCredentialbrokerCredentialProviderPoolConfig.property.provisioners">Provisioners</a></code> | <code>*[]interface{}</code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.dataAwsccCredentialbrokerCredentialProviderPool.DataAwsccCredentialbrokerCredentialProviderPoolConfig.property.id">Id</a></code> | <code>*string</code> | Uniquely identifies the resource. |

---

##### `Connection`<sup>Optional</sup> <a name="Connection" id="@cdktn/provider-awscc.dataAwsccCredentialbrokerCredentialProviderPool.DataAwsccCredentialbrokerCredentialProviderPoolConfig.property.connection"></a>

```go
Connection interface{}
```

- *Type:* interface{}

---

##### `Count`<sup>Optional</sup> <a name="Count" id="@cdktn/provider-awscc.dataAwsccCredentialbrokerCredentialProviderPool.DataAwsccCredentialbrokerCredentialProviderPoolConfig.property.count"></a>

```go
Count interface{}
```

- *Type:* interface{}

---

##### `DependsOn`<sup>Optional</sup> <a name="DependsOn" id="@cdktn/provider-awscc.dataAwsccCredentialbrokerCredentialProviderPool.DataAwsccCredentialbrokerCredentialProviderPoolConfig.property.dependsOn"></a>

```go
DependsOn *[]ITerraformDependable
```

- *Type:* *[]github.com/open-constructs/cdk-terrain-go/cdktn.ITerraformDependable

---

##### `ForEach`<sup>Optional</sup> <a name="ForEach" id="@cdktn/provider-awscc.dataAwsccCredentialbrokerCredentialProviderPool.DataAwsccCredentialbrokerCredentialProviderPoolConfig.property.forEach"></a>

```go
ForEach ITerraformIterator
```

- *Type:* github.com/open-constructs/cdk-terrain-go/cdktn.ITerraformIterator

---

##### `Lifecycle`<sup>Optional</sup> <a name="Lifecycle" id="@cdktn/provider-awscc.dataAwsccCredentialbrokerCredentialProviderPool.DataAwsccCredentialbrokerCredentialProviderPoolConfig.property.lifecycle"></a>

```go
Lifecycle TerraformResourceLifecycle
```

- *Type:* github.com/open-constructs/cdk-terrain-go/cdktn.TerraformResourceLifecycle

---

##### `Provider`<sup>Optional</sup> <a name="Provider" id="@cdktn/provider-awscc.dataAwsccCredentialbrokerCredentialProviderPool.DataAwsccCredentialbrokerCredentialProviderPoolConfig.property.provider"></a>

```go
Provider TerraformProvider
```

- *Type:* github.com/open-constructs/cdk-terrain-go/cdktn.TerraformProvider

---

##### `Provisioners`<sup>Optional</sup> <a name="Provisioners" id="@cdktn/provider-awscc.dataAwsccCredentialbrokerCredentialProviderPool.DataAwsccCredentialbrokerCredentialProviderPoolConfig.property.provisioners"></a>

```go
Provisioners *[]interface{}
```

- *Type:* *[]interface{}

---

##### `Id`<sup>Required</sup> <a name="Id" id="@cdktn/provider-awscc.dataAwsccCredentialbrokerCredentialProviderPool.DataAwsccCredentialbrokerCredentialProviderPoolConfig.property.id"></a>

```go
Id *string
```

- *Type:* *string

Uniquely identifies the resource.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/awscc/1.112.0/docs/data-sources/credentialbroker_credential_provider_pool#id | DataAwsccCredentialbrokerCredentialProviderPool#id}

Please be aware that the id field is automatically added to all resources in Terraform providers using a Terraform provider SDK version below 2.
If you experience problems setting this value it might not be settable. Please take a look at the provider documentation to ensure it should be settable.

---

### DataAwsccCredentialbrokerCredentialProviderPoolEncryptionConfiguration <a name="DataAwsccCredentialbrokerCredentialProviderPoolEncryptionConfiguration" id="@cdktn/provider-awscc.dataAwsccCredentialbrokerCredentialProviderPool.DataAwsccCredentialbrokerCredentialProviderPoolEncryptionConfiguration"></a>

#### Initializer <a name="Initializer" id="@cdktn/provider-awscc.dataAwsccCredentialbrokerCredentialProviderPool.DataAwsccCredentialbrokerCredentialProviderPoolEncryptionConfiguration.Initializer"></a>

```go
import "github.com/cdktn-io/cdktn-provider-awscc-go/credentialbroker/v3/dataawscccredentialbrokercredentialproviderpool"

&dataawscccredentialbrokercredentialproviderpool.DataAwsccCredentialbrokerCredentialProviderPoolEncryptionConfiguration {

}
```


### DataAwsccCredentialbrokerCredentialProviderPoolEncryptionConfigurationCustomerManaged <a name="DataAwsccCredentialbrokerCredentialProviderPoolEncryptionConfigurationCustomerManaged" id="@cdktn/provider-awscc.dataAwsccCredentialbrokerCredentialProviderPool.DataAwsccCredentialbrokerCredentialProviderPoolEncryptionConfigurationCustomerManaged"></a>

#### Initializer <a name="Initializer" id="@cdktn/provider-awscc.dataAwsccCredentialbrokerCredentialProviderPool.DataAwsccCredentialbrokerCredentialProviderPoolEncryptionConfigurationCustomerManaged.Initializer"></a>

```go
import "github.com/cdktn-io/cdktn-provider-awscc-go/credentialbroker/v3/dataawscccredentialbrokercredentialproviderpool"

&dataawscccredentialbrokercredentialproviderpool.DataAwsccCredentialbrokerCredentialProviderPoolEncryptionConfigurationCustomerManaged {

}
```


### DataAwsccCredentialbrokerCredentialProviderPoolIdentityCenterConfiguration <a name="DataAwsccCredentialbrokerCredentialProviderPoolIdentityCenterConfiguration" id="@cdktn/provider-awscc.dataAwsccCredentialbrokerCredentialProviderPool.DataAwsccCredentialbrokerCredentialProviderPoolIdentityCenterConfiguration"></a>

#### Initializer <a name="Initializer" id="@cdktn/provider-awscc.dataAwsccCredentialbrokerCredentialProviderPool.DataAwsccCredentialbrokerCredentialProviderPoolIdentityCenterConfiguration.Initializer"></a>

```go
import "github.com/cdktn-io/cdktn-provider-awscc-go/credentialbroker/v3/dataawscccredentialbrokercredentialproviderpool"

&dataawscccredentialbrokercredentialproviderpool.DataAwsccCredentialbrokerCredentialProviderPoolIdentityCenterConfiguration {

}
```


### DataAwsccCredentialbrokerCredentialProviderPoolTags <a name="DataAwsccCredentialbrokerCredentialProviderPoolTags" id="@cdktn/provider-awscc.dataAwsccCredentialbrokerCredentialProviderPool.DataAwsccCredentialbrokerCredentialProviderPoolTags"></a>

#### Initializer <a name="Initializer" id="@cdktn/provider-awscc.dataAwsccCredentialbrokerCredentialProviderPool.DataAwsccCredentialbrokerCredentialProviderPoolTags.Initializer"></a>

```go
import "github.com/cdktn-io/cdktn-provider-awscc-go/credentialbroker/v3/dataawscccredentialbrokercredentialproviderpool"

&dataawscccredentialbrokercredentialproviderpool.DataAwsccCredentialbrokerCredentialProviderPoolTags {

}
```


## Classes <a name="Classes" id="Classes"></a>

### DataAwsccCredentialbrokerCredentialProviderPoolEncryptionConfigurationCustomerManagedOutputReference <a name="DataAwsccCredentialbrokerCredentialProviderPoolEncryptionConfigurationCustomerManagedOutputReference" id="@cdktn/provider-awscc.dataAwsccCredentialbrokerCredentialProviderPool.DataAwsccCredentialbrokerCredentialProviderPoolEncryptionConfigurationCustomerManagedOutputReference"></a>

- *Implements:* github.com/open-constructs/cdk-terrain-go/cdktn.IInterpolatingParent, github.com/open-constructs/cdk-terrain-go/cdktn.IResolvable, github.com/open-constructs/cdk-terrain-go/cdktn.ITerraformAddressable

#### Initializers <a name="Initializers" id="@cdktn/provider-awscc.dataAwsccCredentialbrokerCredentialProviderPool.DataAwsccCredentialbrokerCredentialProviderPoolEncryptionConfigurationCustomerManagedOutputReference.Initializer"></a>

```go
import "github.com/cdktn-io/cdktn-provider-awscc-go/credentialbroker/v3/dataawscccredentialbrokercredentialproviderpool"

dataawscccredentialbrokercredentialproviderpool.NewDataAwsccCredentialbrokerCredentialProviderPoolEncryptionConfigurationCustomerManagedOutputReference(terraformResource IInterpolatingParent, terraformAttribute *string) DataAwsccCredentialbrokerCredentialProviderPoolEncryptionConfigurationCustomerManagedOutputReference
```

| **Name** | **Type** | **Description** |
| --- | --- | --- |
| <code><a href="#@cdktn/provider-awscc.dataAwsccCredentialbrokerCredentialProviderPool.DataAwsccCredentialbrokerCredentialProviderPoolEncryptionConfigurationCustomerManagedOutputReference.Initializer.parameter.terraformResource">terraformResource</a></code> | <code>github.com/open-constructs/cdk-terrain-go/cdktn.IInterpolatingParent</code> | The parent resource. |
| <code><a href="#@cdktn/provider-awscc.dataAwsccCredentialbrokerCredentialProviderPool.DataAwsccCredentialbrokerCredentialProviderPoolEncryptionConfigurationCustomerManagedOutputReference.Initializer.parameter.terraformAttribute">terraformAttribute</a></code> | <code>*string</code> | The attribute on the parent resource this class is referencing. |

---

##### `terraformResource`<sup>Required</sup> <a name="terraformResource" id="@cdktn/provider-awscc.dataAwsccCredentialbrokerCredentialProviderPool.DataAwsccCredentialbrokerCredentialProviderPoolEncryptionConfigurationCustomerManagedOutputReference.Initializer.parameter.terraformResource"></a>

- *Type:* github.com/open-constructs/cdk-terrain-go/cdktn.IInterpolatingParent

The parent resource.

---

##### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-awscc.dataAwsccCredentialbrokerCredentialProviderPool.DataAwsccCredentialbrokerCredentialProviderPoolEncryptionConfigurationCustomerManagedOutputReference.Initializer.parameter.terraformAttribute"></a>

- *Type:* *string

The attribute on the parent resource this class is referencing.

---

#### Methods <a name="Methods" id="Methods"></a>

| **Name** | **Description** |
| --- | --- |
| <code><a href="#@cdktn/provider-awscc.dataAwsccCredentialbrokerCredentialProviderPool.DataAwsccCredentialbrokerCredentialProviderPoolEncryptionConfigurationCustomerManagedOutputReference.computeFqn">ComputeFqn</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.dataAwsccCredentialbrokerCredentialProviderPool.DataAwsccCredentialbrokerCredentialProviderPoolEncryptionConfigurationCustomerManagedOutputReference.getAnyMapAttribute">GetAnyMapAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.dataAwsccCredentialbrokerCredentialProviderPool.DataAwsccCredentialbrokerCredentialProviderPoolEncryptionConfigurationCustomerManagedOutputReference.getBooleanAttribute">GetBooleanAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.dataAwsccCredentialbrokerCredentialProviderPool.DataAwsccCredentialbrokerCredentialProviderPoolEncryptionConfigurationCustomerManagedOutputReference.getBooleanMapAttribute">GetBooleanMapAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.dataAwsccCredentialbrokerCredentialProviderPool.DataAwsccCredentialbrokerCredentialProviderPoolEncryptionConfigurationCustomerManagedOutputReference.getListAttribute">GetListAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.dataAwsccCredentialbrokerCredentialProviderPool.DataAwsccCredentialbrokerCredentialProviderPoolEncryptionConfigurationCustomerManagedOutputReference.getNumberAttribute">GetNumberAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.dataAwsccCredentialbrokerCredentialProviderPool.DataAwsccCredentialbrokerCredentialProviderPoolEncryptionConfigurationCustomerManagedOutputReference.getNumberListAttribute">GetNumberListAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.dataAwsccCredentialbrokerCredentialProviderPool.DataAwsccCredentialbrokerCredentialProviderPoolEncryptionConfigurationCustomerManagedOutputReference.getNumberMapAttribute">GetNumberMapAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.dataAwsccCredentialbrokerCredentialProviderPool.DataAwsccCredentialbrokerCredentialProviderPoolEncryptionConfigurationCustomerManagedOutputReference.getStringAttribute">GetStringAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.dataAwsccCredentialbrokerCredentialProviderPool.DataAwsccCredentialbrokerCredentialProviderPoolEncryptionConfigurationCustomerManagedOutputReference.getStringMapAttribute">GetStringMapAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.dataAwsccCredentialbrokerCredentialProviderPool.DataAwsccCredentialbrokerCredentialProviderPoolEncryptionConfigurationCustomerManagedOutputReference.interpolationForAttribute">InterpolationForAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.dataAwsccCredentialbrokerCredentialProviderPool.DataAwsccCredentialbrokerCredentialProviderPoolEncryptionConfigurationCustomerManagedOutputReference.resolve">Resolve</a></code> | Produce the Token's value at resolution time. |
| <code><a href="#@cdktn/provider-awscc.dataAwsccCredentialbrokerCredentialProviderPool.DataAwsccCredentialbrokerCredentialProviderPoolEncryptionConfigurationCustomerManagedOutputReference.toString">ToString</a></code> | Return a string representation of this resolvable object. |

---

##### `ComputeFqn` <a name="ComputeFqn" id="@cdktn/provider-awscc.dataAwsccCredentialbrokerCredentialProviderPool.DataAwsccCredentialbrokerCredentialProviderPoolEncryptionConfigurationCustomerManagedOutputReference.computeFqn"></a>

```go
func ComputeFqn() *string
```

##### `GetAnyMapAttribute` <a name="GetAnyMapAttribute" id="@cdktn/provider-awscc.dataAwsccCredentialbrokerCredentialProviderPool.DataAwsccCredentialbrokerCredentialProviderPoolEncryptionConfigurationCustomerManagedOutputReference.getAnyMapAttribute"></a>

```go
func GetAnyMapAttribute(terraformAttribute *string) *map[string]interface{}
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-awscc.dataAwsccCredentialbrokerCredentialProviderPool.DataAwsccCredentialbrokerCredentialProviderPoolEncryptionConfigurationCustomerManagedOutputReference.getAnyMapAttribute.parameter.terraformAttribute"></a>

- *Type:* *string

---

##### `GetBooleanAttribute` <a name="GetBooleanAttribute" id="@cdktn/provider-awscc.dataAwsccCredentialbrokerCredentialProviderPool.DataAwsccCredentialbrokerCredentialProviderPoolEncryptionConfigurationCustomerManagedOutputReference.getBooleanAttribute"></a>

```go
func GetBooleanAttribute(terraformAttribute *string) IResolvable
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-awscc.dataAwsccCredentialbrokerCredentialProviderPool.DataAwsccCredentialbrokerCredentialProviderPoolEncryptionConfigurationCustomerManagedOutputReference.getBooleanAttribute.parameter.terraformAttribute"></a>

- *Type:* *string

---

##### `GetBooleanMapAttribute` <a name="GetBooleanMapAttribute" id="@cdktn/provider-awscc.dataAwsccCredentialbrokerCredentialProviderPool.DataAwsccCredentialbrokerCredentialProviderPoolEncryptionConfigurationCustomerManagedOutputReference.getBooleanMapAttribute"></a>

```go
func GetBooleanMapAttribute(terraformAttribute *string) *map[string]*bool
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-awscc.dataAwsccCredentialbrokerCredentialProviderPool.DataAwsccCredentialbrokerCredentialProviderPoolEncryptionConfigurationCustomerManagedOutputReference.getBooleanMapAttribute.parameter.terraformAttribute"></a>

- *Type:* *string

---

##### `GetListAttribute` <a name="GetListAttribute" id="@cdktn/provider-awscc.dataAwsccCredentialbrokerCredentialProviderPool.DataAwsccCredentialbrokerCredentialProviderPoolEncryptionConfigurationCustomerManagedOutputReference.getListAttribute"></a>

```go
func GetListAttribute(terraformAttribute *string) *[]*string
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-awscc.dataAwsccCredentialbrokerCredentialProviderPool.DataAwsccCredentialbrokerCredentialProviderPoolEncryptionConfigurationCustomerManagedOutputReference.getListAttribute.parameter.terraformAttribute"></a>

- *Type:* *string

---

##### `GetNumberAttribute` <a name="GetNumberAttribute" id="@cdktn/provider-awscc.dataAwsccCredentialbrokerCredentialProviderPool.DataAwsccCredentialbrokerCredentialProviderPoolEncryptionConfigurationCustomerManagedOutputReference.getNumberAttribute"></a>

```go
func GetNumberAttribute(terraformAttribute *string) *f64
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-awscc.dataAwsccCredentialbrokerCredentialProviderPool.DataAwsccCredentialbrokerCredentialProviderPoolEncryptionConfigurationCustomerManagedOutputReference.getNumberAttribute.parameter.terraformAttribute"></a>

- *Type:* *string

---

##### `GetNumberListAttribute` <a name="GetNumberListAttribute" id="@cdktn/provider-awscc.dataAwsccCredentialbrokerCredentialProviderPool.DataAwsccCredentialbrokerCredentialProviderPoolEncryptionConfigurationCustomerManagedOutputReference.getNumberListAttribute"></a>

```go
func GetNumberListAttribute(terraformAttribute *string) *[]*f64
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-awscc.dataAwsccCredentialbrokerCredentialProviderPool.DataAwsccCredentialbrokerCredentialProviderPoolEncryptionConfigurationCustomerManagedOutputReference.getNumberListAttribute.parameter.terraformAttribute"></a>

- *Type:* *string

---

##### `GetNumberMapAttribute` <a name="GetNumberMapAttribute" id="@cdktn/provider-awscc.dataAwsccCredentialbrokerCredentialProviderPool.DataAwsccCredentialbrokerCredentialProviderPoolEncryptionConfigurationCustomerManagedOutputReference.getNumberMapAttribute"></a>

```go
func GetNumberMapAttribute(terraformAttribute *string) *map[string]*f64
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-awscc.dataAwsccCredentialbrokerCredentialProviderPool.DataAwsccCredentialbrokerCredentialProviderPoolEncryptionConfigurationCustomerManagedOutputReference.getNumberMapAttribute.parameter.terraformAttribute"></a>

- *Type:* *string

---

##### `GetStringAttribute` <a name="GetStringAttribute" id="@cdktn/provider-awscc.dataAwsccCredentialbrokerCredentialProviderPool.DataAwsccCredentialbrokerCredentialProviderPoolEncryptionConfigurationCustomerManagedOutputReference.getStringAttribute"></a>

```go
func GetStringAttribute(terraformAttribute *string) *string
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-awscc.dataAwsccCredentialbrokerCredentialProviderPool.DataAwsccCredentialbrokerCredentialProviderPoolEncryptionConfigurationCustomerManagedOutputReference.getStringAttribute.parameter.terraformAttribute"></a>

- *Type:* *string

---

##### `GetStringMapAttribute` <a name="GetStringMapAttribute" id="@cdktn/provider-awscc.dataAwsccCredentialbrokerCredentialProviderPool.DataAwsccCredentialbrokerCredentialProviderPoolEncryptionConfigurationCustomerManagedOutputReference.getStringMapAttribute"></a>

```go
func GetStringMapAttribute(terraformAttribute *string) *map[string]*string
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-awscc.dataAwsccCredentialbrokerCredentialProviderPool.DataAwsccCredentialbrokerCredentialProviderPoolEncryptionConfigurationCustomerManagedOutputReference.getStringMapAttribute.parameter.terraformAttribute"></a>

- *Type:* *string

---

##### `InterpolationForAttribute` <a name="InterpolationForAttribute" id="@cdktn/provider-awscc.dataAwsccCredentialbrokerCredentialProviderPool.DataAwsccCredentialbrokerCredentialProviderPoolEncryptionConfigurationCustomerManagedOutputReference.interpolationForAttribute"></a>

```go
func InterpolationForAttribute(property *string) IResolvable
```

###### `property`<sup>Required</sup> <a name="property" id="@cdktn/provider-awscc.dataAwsccCredentialbrokerCredentialProviderPool.DataAwsccCredentialbrokerCredentialProviderPoolEncryptionConfigurationCustomerManagedOutputReference.interpolationForAttribute.parameter.property"></a>

- *Type:* *string

---

##### `Resolve` <a name="Resolve" id="@cdktn/provider-awscc.dataAwsccCredentialbrokerCredentialProviderPool.DataAwsccCredentialbrokerCredentialProviderPoolEncryptionConfigurationCustomerManagedOutputReference.resolve"></a>

```go
func Resolve(_context IResolveContext) interface{}
```

Produce the Token's value at resolution time.

###### `_context`<sup>Required</sup> <a name="_context" id="@cdktn/provider-awscc.dataAwsccCredentialbrokerCredentialProviderPool.DataAwsccCredentialbrokerCredentialProviderPoolEncryptionConfigurationCustomerManagedOutputReference.resolve.parameter._context"></a>

- *Type:* github.com/open-constructs/cdk-terrain-go/cdktn.IResolveContext

---

##### `ToString` <a name="ToString" id="@cdktn/provider-awscc.dataAwsccCredentialbrokerCredentialProviderPool.DataAwsccCredentialbrokerCredentialProviderPoolEncryptionConfigurationCustomerManagedOutputReference.toString"></a>

```go
func ToString() *string
```

Return a string representation of this resolvable object.

Returns a reversible string representation.


#### Properties <a name="Properties" id="Properties"></a>

| **Name** | **Type** | **Description** |
| --- | --- | --- |
| <code><a href="#@cdktn/provider-awscc.dataAwsccCredentialbrokerCredentialProviderPool.DataAwsccCredentialbrokerCredentialProviderPoolEncryptionConfigurationCustomerManagedOutputReference.property.creationStack">CreationStack</a></code> | <code>*[]*string</code> | The creation stack of this resolvable which will be appended to errors thrown during resolution. |
| <code><a href="#@cdktn/provider-awscc.dataAwsccCredentialbrokerCredentialProviderPool.DataAwsccCredentialbrokerCredentialProviderPoolEncryptionConfigurationCustomerManagedOutputReference.property.fqn">Fqn</a></code> | <code>*string</code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.dataAwsccCredentialbrokerCredentialProviderPool.DataAwsccCredentialbrokerCredentialProviderPoolEncryptionConfigurationCustomerManagedOutputReference.property.kmsKeyIdentifier">KmsKeyIdentifier</a></code> | <code>*string</code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.dataAwsccCredentialbrokerCredentialProviderPool.DataAwsccCredentialbrokerCredentialProviderPoolEncryptionConfigurationCustomerManagedOutputReference.property.internalValue">InternalValue</a></code> | <code><a href="#@cdktn/provider-awscc.dataAwsccCredentialbrokerCredentialProviderPool.DataAwsccCredentialbrokerCredentialProviderPoolEncryptionConfigurationCustomerManaged">DataAwsccCredentialbrokerCredentialProviderPoolEncryptionConfigurationCustomerManaged</a></code> | *No description.* |

---

##### `CreationStack`<sup>Required</sup> <a name="CreationStack" id="@cdktn/provider-awscc.dataAwsccCredentialbrokerCredentialProviderPool.DataAwsccCredentialbrokerCredentialProviderPoolEncryptionConfigurationCustomerManagedOutputReference.property.creationStack"></a>

```go
func CreationStack() *[]*string
```

- *Type:* *[]*string

The creation stack of this resolvable which will be appended to errors thrown during resolution.

If this returns an empty array the stack will not be attached.

---

##### `Fqn`<sup>Required</sup> <a name="Fqn" id="@cdktn/provider-awscc.dataAwsccCredentialbrokerCredentialProviderPool.DataAwsccCredentialbrokerCredentialProviderPoolEncryptionConfigurationCustomerManagedOutputReference.property.fqn"></a>

```go
func Fqn() *string
```

- *Type:* *string

---

##### `KmsKeyIdentifier`<sup>Required</sup> <a name="KmsKeyIdentifier" id="@cdktn/provider-awscc.dataAwsccCredentialbrokerCredentialProviderPool.DataAwsccCredentialbrokerCredentialProviderPoolEncryptionConfigurationCustomerManagedOutputReference.property.kmsKeyIdentifier"></a>

```go
func KmsKeyIdentifier() *string
```

- *Type:* *string

---

##### `InternalValue`<sup>Optional</sup> <a name="InternalValue" id="@cdktn/provider-awscc.dataAwsccCredentialbrokerCredentialProviderPool.DataAwsccCredentialbrokerCredentialProviderPoolEncryptionConfigurationCustomerManagedOutputReference.property.internalValue"></a>

```go
func InternalValue() DataAwsccCredentialbrokerCredentialProviderPoolEncryptionConfigurationCustomerManaged
```

- *Type:* <a href="#@cdktn/provider-awscc.dataAwsccCredentialbrokerCredentialProviderPool.DataAwsccCredentialbrokerCredentialProviderPoolEncryptionConfigurationCustomerManaged">DataAwsccCredentialbrokerCredentialProviderPoolEncryptionConfigurationCustomerManaged</a>

---


### DataAwsccCredentialbrokerCredentialProviderPoolEncryptionConfigurationOutputReference <a name="DataAwsccCredentialbrokerCredentialProviderPoolEncryptionConfigurationOutputReference" id="@cdktn/provider-awscc.dataAwsccCredentialbrokerCredentialProviderPool.DataAwsccCredentialbrokerCredentialProviderPoolEncryptionConfigurationOutputReference"></a>

- *Implements:* github.com/open-constructs/cdk-terrain-go/cdktn.IInterpolatingParent, github.com/open-constructs/cdk-terrain-go/cdktn.IResolvable, github.com/open-constructs/cdk-terrain-go/cdktn.ITerraformAddressable

#### Initializers <a name="Initializers" id="@cdktn/provider-awscc.dataAwsccCredentialbrokerCredentialProviderPool.DataAwsccCredentialbrokerCredentialProviderPoolEncryptionConfigurationOutputReference.Initializer"></a>

```go
import "github.com/cdktn-io/cdktn-provider-awscc-go/credentialbroker/v3/dataawscccredentialbrokercredentialproviderpool"

dataawscccredentialbrokercredentialproviderpool.NewDataAwsccCredentialbrokerCredentialProviderPoolEncryptionConfigurationOutputReference(terraformResource IInterpolatingParent, terraformAttribute *string) DataAwsccCredentialbrokerCredentialProviderPoolEncryptionConfigurationOutputReference
```

| **Name** | **Type** | **Description** |
| --- | --- | --- |
| <code><a href="#@cdktn/provider-awscc.dataAwsccCredentialbrokerCredentialProviderPool.DataAwsccCredentialbrokerCredentialProviderPoolEncryptionConfigurationOutputReference.Initializer.parameter.terraformResource">terraformResource</a></code> | <code>github.com/open-constructs/cdk-terrain-go/cdktn.IInterpolatingParent</code> | The parent resource. |
| <code><a href="#@cdktn/provider-awscc.dataAwsccCredentialbrokerCredentialProviderPool.DataAwsccCredentialbrokerCredentialProviderPoolEncryptionConfigurationOutputReference.Initializer.parameter.terraformAttribute">terraformAttribute</a></code> | <code>*string</code> | The attribute on the parent resource this class is referencing. |

---

##### `terraformResource`<sup>Required</sup> <a name="terraformResource" id="@cdktn/provider-awscc.dataAwsccCredentialbrokerCredentialProviderPool.DataAwsccCredentialbrokerCredentialProviderPoolEncryptionConfigurationOutputReference.Initializer.parameter.terraformResource"></a>

- *Type:* github.com/open-constructs/cdk-terrain-go/cdktn.IInterpolatingParent

The parent resource.

---

##### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-awscc.dataAwsccCredentialbrokerCredentialProviderPool.DataAwsccCredentialbrokerCredentialProviderPoolEncryptionConfigurationOutputReference.Initializer.parameter.terraformAttribute"></a>

- *Type:* *string

The attribute on the parent resource this class is referencing.

---

#### Methods <a name="Methods" id="Methods"></a>

| **Name** | **Description** |
| --- | --- |
| <code><a href="#@cdktn/provider-awscc.dataAwsccCredentialbrokerCredentialProviderPool.DataAwsccCredentialbrokerCredentialProviderPoolEncryptionConfigurationOutputReference.computeFqn">ComputeFqn</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.dataAwsccCredentialbrokerCredentialProviderPool.DataAwsccCredentialbrokerCredentialProviderPoolEncryptionConfigurationOutputReference.getAnyMapAttribute">GetAnyMapAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.dataAwsccCredentialbrokerCredentialProviderPool.DataAwsccCredentialbrokerCredentialProviderPoolEncryptionConfigurationOutputReference.getBooleanAttribute">GetBooleanAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.dataAwsccCredentialbrokerCredentialProviderPool.DataAwsccCredentialbrokerCredentialProviderPoolEncryptionConfigurationOutputReference.getBooleanMapAttribute">GetBooleanMapAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.dataAwsccCredentialbrokerCredentialProviderPool.DataAwsccCredentialbrokerCredentialProviderPoolEncryptionConfigurationOutputReference.getListAttribute">GetListAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.dataAwsccCredentialbrokerCredentialProviderPool.DataAwsccCredentialbrokerCredentialProviderPoolEncryptionConfigurationOutputReference.getNumberAttribute">GetNumberAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.dataAwsccCredentialbrokerCredentialProviderPool.DataAwsccCredentialbrokerCredentialProviderPoolEncryptionConfigurationOutputReference.getNumberListAttribute">GetNumberListAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.dataAwsccCredentialbrokerCredentialProviderPool.DataAwsccCredentialbrokerCredentialProviderPoolEncryptionConfigurationOutputReference.getNumberMapAttribute">GetNumberMapAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.dataAwsccCredentialbrokerCredentialProviderPool.DataAwsccCredentialbrokerCredentialProviderPoolEncryptionConfigurationOutputReference.getStringAttribute">GetStringAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.dataAwsccCredentialbrokerCredentialProviderPool.DataAwsccCredentialbrokerCredentialProviderPoolEncryptionConfigurationOutputReference.getStringMapAttribute">GetStringMapAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.dataAwsccCredentialbrokerCredentialProviderPool.DataAwsccCredentialbrokerCredentialProviderPoolEncryptionConfigurationOutputReference.interpolationForAttribute">InterpolationForAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.dataAwsccCredentialbrokerCredentialProviderPool.DataAwsccCredentialbrokerCredentialProviderPoolEncryptionConfigurationOutputReference.resolve">Resolve</a></code> | Produce the Token's value at resolution time. |
| <code><a href="#@cdktn/provider-awscc.dataAwsccCredentialbrokerCredentialProviderPool.DataAwsccCredentialbrokerCredentialProviderPoolEncryptionConfigurationOutputReference.toString">ToString</a></code> | Return a string representation of this resolvable object. |

---

##### `ComputeFqn` <a name="ComputeFqn" id="@cdktn/provider-awscc.dataAwsccCredentialbrokerCredentialProviderPool.DataAwsccCredentialbrokerCredentialProviderPoolEncryptionConfigurationOutputReference.computeFqn"></a>

```go
func ComputeFqn() *string
```

##### `GetAnyMapAttribute` <a name="GetAnyMapAttribute" id="@cdktn/provider-awscc.dataAwsccCredentialbrokerCredentialProviderPool.DataAwsccCredentialbrokerCredentialProviderPoolEncryptionConfigurationOutputReference.getAnyMapAttribute"></a>

```go
func GetAnyMapAttribute(terraformAttribute *string) *map[string]interface{}
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-awscc.dataAwsccCredentialbrokerCredentialProviderPool.DataAwsccCredentialbrokerCredentialProviderPoolEncryptionConfigurationOutputReference.getAnyMapAttribute.parameter.terraformAttribute"></a>

- *Type:* *string

---

##### `GetBooleanAttribute` <a name="GetBooleanAttribute" id="@cdktn/provider-awscc.dataAwsccCredentialbrokerCredentialProviderPool.DataAwsccCredentialbrokerCredentialProviderPoolEncryptionConfigurationOutputReference.getBooleanAttribute"></a>

```go
func GetBooleanAttribute(terraformAttribute *string) IResolvable
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-awscc.dataAwsccCredentialbrokerCredentialProviderPool.DataAwsccCredentialbrokerCredentialProviderPoolEncryptionConfigurationOutputReference.getBooleanAttribute.parameter.terraformAttribute"></a>

- *Type:* *string

---

##### `GetBooleanMapAttribute` <a name="GetBooleanMapAttribute" id="@cdktn/provider-awscc.dataAwsccCredentialbrokerCredentialProviderPool.DataAwsccCredentialbrokerCredentialProviderPoolEncryptionConfigurationOutputReference.getBooleanMapAttribute"></a>

```go
func GetBooleanMapAttribute(terraformAttribute *string) *map[string]*bool
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-awscc.dataAwsccCredentialbrokerCredentialProviderPool.DataAwsccCredentialbrokerCredentialProviderPoolEncryptionConfigurationOutputReference.getBooleanMapAttribute.parameter.terraformAttribute"></a>

- *Type:* *string

---

##### `GetListAttribute` <a name="GetListAttribute" id="@cdktn/provider-awscc.dataAwsccCredentialbrokerCredentialProviderPool.DataAwsccCredentialbrokerCredentialProviderPoolEncryptionConfigurationOutputReference.getListAttribute"></a>

```go
func GetListAttribute(terraformAttribute *string) *[]*string
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-awscc.dataAwsccCredentialbrokerCredentialProviderPool.DataAwsccCredentialbrokerCredentialProviderPoolEncryptionConfigurationOutputReference.getListAttribute.parameter.terraformAttribute"></a>

- *Type:* *string

---

##### `GetNumberAttribute` <a name="GetNumberAttribute" id="@cdktn/provider-awscc.dataAwsccCredentialbrokerCredentialProviderPool.DataAwsccCredentialbrokerCredentialProviderPoolEncryptionConfigurationOutputReference.getNumberAttribute"></a>

```go
func GetNumberAttribute(terraformAttribute *string) *f64
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-awscc.dataAwsccCredentialbrokerCredentialProviderPool.DataAwsccCredentialbrokerCredentialProviderPoolEncryptionConfigurationOutputReference.getNumberAttribute.parameter.terraformAttribute"></a>

- *Type:* *string

---

##### `GetNumberListAttribute` <a name="GetNumberListAttribute" id="@cdktn/provider-awscc.dataAwsccCredentialbrokerCredentialProviderPool.DataAwsccCredentialbrokerCredentialProviderPoolEncryptionConfigurationOutputReference.getNumberListAttribute"></a>

```go
func GetNumberListAttribute(terraformAttribute *string) *[]*f64
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-awscc.dataAwsccCredentialbrokerCredentialProviderPool.DataAwsccCredentialbrokerCredentialProviderPoolEncryptionConfigurationOutputReference.getNumberListAttribute.parameter.terraformAttribute"></a>

- *Type:* *string

---

##### `GetNumberMapAttribute` <a name="GetNumberMapAttribute" id="@cdktn/provider-awscc.dataAwsccCredentialbrokerCredentialProviderPool.DataAwsccCredentialbrokerCredentialProviderPoolEncryptionConfigurationOutputReference.getNumberMapAttribute"></a>

```go
func GetNumberMapAttribute(terraformAttribute *string) *map[string]*f64
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-awscc.dataAwsccCredentialbrokerCredentialProviderPool.DataAwsccCredentialbrokerCredentialProviderPoolEncryptionConfigurationOutputReference.getNumberMapAttribute.parameter.terraformAttribute"></a>

- *Type:* *string

---

##### `GetStringAttribute` <a name="GetStringAttribute" id="@cdktn/provider-awscc.dataAwsccCredentialbrokerCredentialProviderPool.DataAwsccCredentialbrokerCredentialProviderPoolEncryptionConfigurationOutputReference.getStringAttribute"></a>

```go
func GetStringAttribute(terraformAttribute *string) *string
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-awscc.dataAwsccCredentialbrokerCredentialProviderPool.DataAwsccCredentialbrokerCredentialProviderPoolEncryptionConfigurationOutputReference.getStringAttribute.parameter.terraformAttribute"></a>

- *Type:* *string

---

##### `GetStringMapAttribute` <a name="GetStringMapAttribute" id="@cdktn/provider-awscc.dataAwsccCredentialbrokerCredentialProviderPool.DataAwsccCredentialbrokerCredentialProviderPoolEncryptionConfigurationOutputReference.getStringMapAttribute"></a>

```go
func GetStringMapAttribute(terraformAttribute *string) *map[string]*string
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-awscc.dataAwsccCredentialbrokerCredentialProviderPool.DataAwsccCredentialbrokerCredentialProviderPoolEncryptionConfigurationOutputReference.getStringMapAttribute.parameter.terraformAttribute"></a>

- *Type:* *string

---

##### `InterpolationForAttribute` <a name="InterpolationForAttribute" id="@cdktn/provider-awscc.dataAwsccCredentialbrokerCredentialProviderPool.DataAwsccCredentialbrokerCredentialProviderPoolEncryptionConfigurationOutputReference.interpolationForAttribute"></a>

```go
func InterpolationForAttribute(property *string) IResolvable
```

###### `property`<sup>Required</sup> <a name="property" id="@cdktn/provider-awscc.dataAwsccCredentialbrokerCredentialProviderPool.DataAwsccCredentialbrokerCredentialProviderPoolEncryptionConfigurationOutputReference.interpolationForAttribute.parameter.property"></a>

- *Type:* *string

---

##### `Resolve` <a name="Resolve" id="@cdktn/provider-awscc.dataAwsccCredentialbrokerCredentialProviderPool.DataAwsccCredentialbrokerCredentialProviderPoolEncryptionConfigurationOutputReference.resolve"></a>

```go
func Resolve(_context IResolveContext) interface{}
```

Produce the Token's value at resolution time.

###### `_context`<sup>Required</sup> <a name="_context" id="@cdktn/provider-awscc.dataAwsccCredentialbrokerCredentialProviderPool.DataAwsccCredentialbrokerCredentialProviderPoolEncryptionConfigurationOutputReference.resolve.parameter._context"></a>

- *Type:* github.com/open-constructs/cdk-terrain-go/cdktn.IResolveContext

---

##### `ToString` <a name="ToString" id="@cdktn/provider-awscc.dataAwsccCredentialbrokerCredentialProviderPool.DataAwsccCredentialbrokerCredentialProviderPoolEncryptionConfigurationOutputReference.toString"></a>

```go
func ToString() *string
```

Return a string representation of this resolvable object.

Returns a reversible string representation.


#### Properties <a name="Properties" id="Properties"></a>

| **Name** | **Type** | **Description** |
| --- | --- | --- |
| <code><a href="#@cdktn/provider-awscc.dataAwsccCredentialbrokerCredentialProviderPool.DataAwsccCredentialbrokerCredentialProviderPoolEncryptionConfigurationOutputReference.property.creationStack">CreationStack</a></code> | <code>*[]*string</code> | The creation stack of this resolvable which will be appended to errors thrown during resolution. |
| <code><a href="#@cdktn/provider-awscc.dataAwsccCredentialbrokerCredentialProviderPool.DataAwsccCredentialbrokerCredentialProviderPoolEncryptionConfigurationOutputReference.property.fqn">Fqn</a></code> | <code>*string</code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.dataAwsccCredentialbrokerCredentialProviderPool.DataAwsccCredentialbrokerCredentialProviderPoolEncryptionConfigurationOutputReference.property.customerManaged">CustomerManaged</a></code> | <code><a href="#@cdktn/provider-awscc.dataAwsccCredentialbrokerCredentialProviderPool.DataAwsccCredentialbrokerCredentialProviderPoolEncryptionConfigurationCustomerManagedOutputReference">DataAwsccCredentialbrokerCredentialProviderPoolEncryptionConfigurationCustomerManagedOutputReference</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.dataAwsccCredentialbrokerCredentialProviderPool.DataAwsccCredentialbrokerCredentialProviderPoolEncryptionConfigurationOutputReference.property.serviceManaged">ServiceManaged</a></code> | <code>*string</code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.dataAwsccCredentialbrokerCredentialProviderPool.DataAwsccCredentialbrokerCredentialProviderPoolEncryptionConfigurationOutputReference.property.internalValue">InternalValue</a></code> | <code><a href="#@cdktn/provider-awscc.dataAwsccCredentialbrokerCredentialProviderPool.DataAwsccCredentialbrokerCredentialProviderPoolEncryptionConfiguration">DataAwsccCredentialbrokerCredentialProviderPoolEncryptionConfiguration</a></code> | *No description.* |

---

##### `CreationStack`<sup>Required</sup> <a name="CreationStack" id="@cdktn/provider-awscc.dataAwsccCredentialbrokerCredentialProviderPool.DataAwsccCredentialbrokerCredentialProviderPoolEncryptionConfigurationOutputReference.property.creationStack"></a>

```go
func CreationStack() *[]*string
```

- *Type:* *[]*string

The creation stack of this resolvable which will be appended to errors thrown during resolution.

If this returns an empty array the stack will not be attached.

---

##### `Fqn`<sup>Required</sup> <a name="Fqn" id="@cdktn/provider-awscc.dataAwsccCredentialbrokerCredentialProviderPool.DataAwsccCredentialbrokerCredentialProviderPoolEncryptionConfigurationOutputReference.property.fqn"></a>

```go
func Fqn() *string
```

- *Type:* *string

---

##### `CustomerManaged`<sup>Required</sup> <a name="CustomerManaged" id="@cdktn/provider-awscc.dataAwsccCredentialbrokerCredentialProviderPool.DataAwsccCredentialbrokerCredentialProviderPoolEncryptionConfigurationOutputReference.property.customerManaged"></a>

```go
func CustomerManaged() DataAwsccCredentialbrokerCredentialProviderPoolEncryptionConfigurationCustomerManagedOutputReference
```

- *Type:* <a href="#@cdktn/provider-awscc.dataAwsccCredentialbrokerCredentialProviderPool.DataAwsccCredentialbrokerCredentialProviderPoolEncryptionConfigurationCustomerManagedOutputReference">DataAwsccCredentialbrokerCredentialProviderPoolEncryptionConfigurationCustomerManagedOutputReference</a>

---

##### `ServiceManaged`<sup>Required</sup> <a name="ServiceManaged" id="@cdktn/provider-awscc.dataAwsccCredentialbrokerCredentialProviderPool.DataAwsccCredentialbrokerCredentialProviderPoolEncryptionConfigurationOutputReference.property.serviceManaged"></a>

```go
func ServiceManaged() *string
```

- *Type:* *string

---

##### `InternalValue`<sup>Optional</sup> <a name="InternalValue" id="@cdktn/provider-awscc.dataAwsccCredentialbrokerCredentialProviderPool.DataAwsccCredentialbrokerCredentialProviderPoolEncryptionConfigurationOutputReference.property.internalValue"></a>

```go
func InternalValue() DataAwsccCredentialbrokerCredentialProviderPoolEncryptionConfiguration
```

- *Type:* <a href="#@cdktn/provider-awscc.dataAwsccCredentialbrokerCredentialProviderPool.DataAwsccCredentialbrokerCredentialProviderPoolEncryptionConfiguration">DataAwsccCredentialbrokerCredentialProviderPoolEncryptionConfiguration</a>

---


### DataAwsccCredentialbrokerCredentialProviderPoolIdentityCenterConfigurationOutputReference <a name="DataAwsccCredentialbrokerCredentialProviderPoolIdentityCenterConfigurationOutputReference" id="@cdktn/provider-awscc.dataAwsccCredentialbrokerCredentialProviderPool.DataAwsccCredentialbrokerCredentialProviderPoolIdentityCenterConfigurationOutputReference"></a>

- *Implements:* github.com/open-constructs/cdk-terrain-go/cdktn.IInterpolatingParent, github.com/open-constructs/cdk-terrain-go/cdktn.IResolvable, github.com/open-constructs/cdk-terrain-go/cdktn.ITerraformAddressable

#### Initializers <a name="Initializers" id="@cdktn/provider-awscc.dataAwsccCredentialbrokerCredentialProviderPool.DataAwsccCredentialbrokerCredentialProviderPoolIdentityCenterConfigurationOutputReference.Initializer"></a>

```go
import "github.com/cdktn-io/cdktn-provider-awscc-go/credentialbroker/v3/dataawscccredentialbrokercredentialproviderpool"

dataawscccredentialbrokercredentialproviderpool.NewDataAwsccCredentialbrokerCredentialProviderPoolIdentityCenterConfigurationOutputReference(terraformResource IInterpolatingParent, terraformAttribute *string) DataAwsccCredentialbrokerCredentialProviderPoolIdentityCenterConfigurationOutputReference
```

| **Name** | **Type** | **Description** |
| --- | --- | --- |
| <code><a href="#@cdktn/provider-awscc.dataAwsccCredentialbrokerCredentialProviderPool.DataAwsccCredentialbrokerCredentialProviderPoolIdentityCenterConfigurationOutputReference.Initializer.parameter.terraformResource">terraformResource</a></code> | <code>github.com/open-constructs/cdk-terrain-go/cdktn.IInterpolatingParent</code> | The parent resource. |
| <code><a href="#@cdktn/provider-awscc.dataAwsccCredentialbrokerCredentialProviderPool.DataAwsccCredentialbrokerCredentialProviderPoolIdentityCenterConfigurationOutputReference.Initializer.parameter.terraformAttribute">terraformAttribute</a></code> | <code>*string</code> | The attribute on the parent resource this class is referencing. |

---

##### `terraformResource`<sup>Required</sup> <a name="terraformResource" id="@cdktn/provider-awscc.dataAwsccCredentialbrokerCredentialProviderPool.DataAwsccCredentialbrokerCredentialProviderPoolIdentityCenterConfigurationOutputReference.Initializer.parameter.terraformResource"></a>

- *Type:* github.com/open-constructs/cdk-terrain-go/cdktn.IInterpolatingParent

The parent resource.

---

##### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-awscc.dataAwsccCredentialbrokerCredentialProviderPool.DataAwsccCredentialbrokerCredentialProviderPoolIdentityCenterConfigurationOutputReference.Initializer.parameter.terraformAttribute"></a>

- *Type:* *string

The attribute on the parent resource this class is referencing.

---

#### Methods <a name="Methods" id="Methods"></a>

| **Name** | **Description** |
| --- | --- |
| <code><a href="#@cdktn/provider-awscc.dataAwsccCredentialbrokerCredentialProviderPool.DataAwsccCredentialbrokerCredentialProviderPoolIdentityCenterConfigurationOutputReference.computeFqn">ComputeFqn</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.dataAwsccCredentialbrokerCredentialProviderPool.DataAwsccCredentialbrokerCredentialProviderPoolIdentityCenterConfigurationOutputReference.getAnyMapAttribute">GetAnyMapAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.dataAwsccCredentialbrokerCredentialProviderPool.DataAwsccCredentialbrokerCredentialProviderPoolIdentityCenterConfigurationOutputReference.getBooleanAttribute">GetBooleanAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.dataAwsccCredentialbrokerCredentialProviderPool.DataAwsccCredentialbrokerCredentialProviderPoolIdentityCenterConfigurationOutputReference.getBooleanMapAttribute">GetBooleanMapAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.dataAwsccCredentialbrokerCredentialProviderPool.DataAwsccCredentialbrokerCredentialProviderPoolIdentityCenterConfigurationOutputReference.getListAttribute">GetListAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.dataAwsccCredentialbrokerCredentialProviderPool.DataAwsccCredentialbrokerCredentialProviderPoolIdentityCenterConfigurationOutputReference.getNumberAttribute">GetNumberAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.dataAwsccCredentialbrokerCredentialProviderPool.DataAwsccCredentialbrokerCredentialProviderPoolIdentityCenterConfigurationOutputReference.getNumberListAttribute">GetNumberListAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.dataAwsccCredentialbrokerCredentialProviderPool.DataAwsccCredentialbrokerCredentialProviderPoolIdentityCenterConfigurationOutputReference.getNumberMapAttribute">GetNumberMapAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.dataAwsccCredentialbrokerCredentialProviderPool.DataAwsccCredentialbrokerCredentialProviderPoolIdentityCenterConfigurationOutputReference.getStringAttribute">GetStringAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.dataAwsccCredentialbrokerCredentialProviderPool.DataAwsccCredentialbrokerCredentialProviderPoolIdentityCenterConfigurationOutputReference.getStringMapAttribute">GetStringMapAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.dataAwsccCredentialbrokerCredentialProviderPool.DataAwsccCredentialbrokerCredentialProviderPoolIdentityCenterConfigurationOutputReference.interpolationForAttribute">InterpolationForAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.dataAwsccCredentialbrokerCredentialProviderPool.DataAwsccCredentialbrokerCredentialProviderPoolIdentityCenterConfigurationOutputReference.resolve">Resolve</a></code> | Produce the Token's value at resolution time. |
| <code><a href="#@cdktn/provider-awscc.dataAwsccCredentialbrokerCredentialProviderPool.DataAwsccCredentialbrokerCredentialProviderPoolIdentityCenterConfigurationOutputReference.toString">ToString</a></code> | Return a string representation of this resolvable object. |

---

##### `ComputeFqn` <a name="ComputeFqn" id="@cdktn/provider-awscc.dataAwsccCredentialbrokerCredentialProviderPool.DataAwsccCredentialbrokerCredentialProviderPoolIdentityCenterConfigurationOutputReference.computeFqn"></a>

```go
func ComputeFqn() *string
```

##### `GetAnyMapAttribute` <a name="GetAnyMapAttribute" id="@cdktn/provider-awscc.dataAwsccCredentialbrokerCredentialProviderPool.DataAwsccCredentialbrokerCredentialProviderPoolIdentityCenterConfigurationOutputReference.getAnyMapAttribute"></a>

```go
func GetAnyMapAttribute(terraformAttribute *string) *map[string]interface{}
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-awscc.dataAwsccCredentialbrokerCredentialProviderPool.DataAwsccCredentialbrokerCredentialProviderPoolIdentityCenterConfigurationOutputReference.getAnyMapAttribute.parameter.terraformAttribute"></a>

- *Type:* *string

---

##### `GetBooleanAttribute` <a name="GetBooleanAttribute" id="@cdktn/provider-awscc.dataAwsccCredentialbrokerCredentialProviderPool.DataAwsccCredentialbrokerCredentialProviderPoolIdentityCenterConfigurationOutputReference.getBooleanAttribute"></a>

```go
func GetBooleanAttribute(terraformAttribute *string) IResolvable
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-awscc.dataAwsccCredentialbrokerCredentialProviderPool.DataAwsccCredentialbrokerCredentialProviderPoolIdentityCenterConfigurationOutputReference.getBooleanAttribute.parameter.terraformAttribute"></a>

- *Type:* *string

---

##### `GetBooleanMapAttribute` <a name="GetBooleanMapAttribute" id="@cdktn/provider-awscc.dataAwsccCredentialbrokerCredentialProviderPool.DataAwsccCredentialbrokerCredentialProviderPoolIdentityCenterConfigurationOutputReference.getBooleanMapAttribute"></a>

```go
func GetBooleanMapAttribute(terraformAttribute *string) *map[string]*bool
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-awscc.dataAwsccCredentialbrokerCredentialProviderPool.DataAwsccCredentialbrokerCredentialProviderPoolIdentityCenterConfigurationOutputReference.getBooleanMapAttribute.parameter.terraformAttribute"></a>

- *Type:* *string

---

##### `GetListAttribute` <a name="GetListAttribute" id="@cdktn/provider-awscc.dataAwsccCredentialbrokerCredentialProviderPool.DataAwsccCredentialbrokerCredentialProviderPoolIdentityCenterConfigurationOutputReference.getListAttribute"></a>

```go
func GetListAttribute(terraformAttribute *string) *[]*string
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-awscc.dataAwsccCredentialbrokerCredentialProviderPool.DataAwsccCredentialbrokerCredentialProviderPoolIdentityCenterConfigurationOutputReference.getListAttribute.parameter.terraformAttribute"></a>

- *Type:* *string

---

##### `GetNumberAttribute` <a name="GetNumberAttribute" id="@cdktn/provider-awscc.dataAwsccCredentialbrokerCredentialProviderPool.DataAwsccCredentialbrokerCredentialProviderPoolIdentityCenterConfigurationOutputReference.getNumberAttribute"></a>

```go
func GetNumberAttribute(terraformAttribute *string) *f64
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-awscc.dataAwsccCredentialbrokerCredentialProviderPool.DataAwsccCredentialbrokerCredentialProviderPoolIdentityCenterConfigurationOutputReference.getNumberAttribute.parameter.terraformAttribute"></a>

- *Type:* *string

---

##### `GetNumberListAttribute` <a name="GetNumberListAttribute" id="@cdktn/provider-awscc.dataAwsccCredentialbrokerCredentialProviderPool.DataAwsccCredentialbrokerCredentialProviderPoolIdentityCenterConfigurationOutputReference.getNumberListAttribute"></a>

```go
func GetNumberListAttribute(terraformAttribute *string) *[]*f64
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-awscc.dataAwsccCredentialbrokerCredentialProviderPool.DataAwsccCredentialbrokerCredentialProviderPoolIdentityCenterConfigurationOutputReference.getNumberListAttribute.parameter.terraformAttribute"></a>

- *Type:* *string

---

##### `GetNumberMapAttribute` <a name="GetNumberMapAttribute" id="@cdktn/provider-awscc.dataAwsccCredentialbrokerCredentialProviderPool.DataAwsccCredentialbrokerCredentialProviderPoolIdentityCenterConfigurationOutputReference.getNumberMapAttribute"></a>

```go
func GetNumberMapAttribute(terraformAttribute *string) *map[string]*f64
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-awscc.dataAwsccCredentialbrokerCredentialProviderPool.DataAwsccCredentialbrokerCredentialProviderPoolIdentityCenterConfigurationOutputReference.getNumberMapAttribute.parameter.terraformAttribute"></a>

- *Type:* *string

---

##### `GetStringAttribute` <a name="GetStringAttribute" id="@cdktn/provider-awscc.dataAwsccCredentialbrokerCredentialProviderPool.DataAwsccCredentialbrokerCredentialProviderPoolIdentityCenterConfigurationOutputReference.getStringAttribute"></a>

```go
func GetStringAttribute(terraformAttribute *string) *string
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-awscc.dataAwsccCredentialbrokerCredentialProviderPool.DataAwsccCredentialbrokerCredentialProviderPoolIdentityCenterConfigurationOutputReference.getStringAttribute.parameter.terraformAttribute"></a>

- *Type:* *string

---

##### `GetStringMapAttribute` <a name="GetStringMapAttribute" id="@cdktn/provider-awscc.dataAwsccCredentialbrokerCredentialProviderPool.DataAwsccCredentialbrokerCredentialProviderPoolIdentityCenterConfigurationOutputReference.getStringMapAttribute"></a>

```go
func GetStringMapAttribute(terraformAttribute *string) *map[string]*string
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-awscc.dataAwsccCredentialbrokerCredentialProviderPool.DataAwsccCredentialbrokerCredentialProviderPoolIdentityCenterConfigurationOutputReference.getStringMapAttribute.parameter.terraformAttribute"></a>

- *Type:* *string

---

##### `InterpolationForAttribute` <a name="InterpolationForAttribute" id="@cdktn/provider-awscc.dataAwsccCredentialbrokerCredentialProviderPool.DataAwsccCredentialbrokerCredentialProviderPoolIdentityCenterConfigurationOutputReference.interpolationForAttribute"></a>

```go
func InterpolationForAttribute(property *string) IResolvable
```

###### `property`<sup>Required</sup> <a name="property" id="@cdktn/provider-awscc.dataAwsccCredentialbrokerCredentialProviderPool.DataAwsccCredentialbrokerCredentialProviderPoolIdentityCenterConfigurationOutputReference.interpolationForAttribute.parameter.property"></a>

- *Type:* *string

---

##### `Resolve` <a name="Resolve" id="@cdktn/provider-awscc.dataAwsccCredentialbrokerCredentialProviderPool.DataAwsccCredentialbrokerCredentialProviderPoolIdentityCenterConfigurationOutputReference.resolve"></a>

```go
func Resolve(_context IResolveContext) interface{}
```

Produce the Token's value at resolution time.

###### `_context`<sup>Required</sup> <a name="_context" id="@cdktn/provider-awscc.dataAwsccCredentialbrokerCredentialProviderPool.DataAwsccCredentialbrokerCredentialProviderPoolIdentityCenterConfigurationOutputReference.resolve.parameter._context"></a>

- *Type:* github.com/open-constructs/cdk-terrain-go/cdktn.IResolveContext

---

##### `ToString` <a name="ToString" id="@cdktn/provider-awscc.dataAwsccCredentialbrokerCredentialProviderPool.DataAwsccCredentialbrokerCredentialProviderPoolIdentityCenterConfigurationOutputReference.toString"></a>

```go
func ToString() *string
```

Return a string representation of this resolvable object.

Returns a reversible string representation.


#### Properties <a name="Properties" id="Properties"></a>

| **Name** | **Type** | **Description** |
| --- | --- | --- |
| <code><a href="#@cdktn/provider-awscc.dataAwsccCredentialbrokerCredentialProviderPool.DataAwsccCredentialbrokerCredentialProviderPoolIdentityCenterConfigurationOutputReference.property.creationStack">CreationStack</a></code> | <code>*[]*string</code> | The creation stack of this resolvable which will be appended to errors thrown during resolution. |
| <code><a href="#@cdktn/provider-awscc.dataAwsccCredentialbrokerCredentialProviderPool.DataAwsccCredentialbrokerCredentialProviderPoolIdentityCenterConfigurationOutputReference.property.fqn">Fqn</a></code> | <code>*string</code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.dataAwsccCredentialbrokerCredentialProviderPool.DataAwsccCredentialbrokerCredentialProviderPoolIdentityCenterConfigurationOutputReference.property.idcInstanceArn">IdcInstanceArn</a></code> | <code>*string</code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.dataAwsccCredentialbrokerCredentialProviderPool.DataAwsccCredentialbrokerCredentialProviderPoolIdentityCenterConfigurationOutputReference.property.internalValue">InternalValue</a></code> | <code><a href="#@cdktn/provider-awscc.dataAwsccCredentialbrokerCredentialProviderPool.DataAwsccCredentialbrokerCredentialProviderPoolIdentityCenterConfiguration">DataAwsccCredentialbrokerCredentialProviderPoolIdentityCenterConfiguration</a></code> | *No description.* |

---

##### `CreationStack`<sup>Required</sup> <a name="CreationStack" id="@cdktn/provider-awscc.dataAwsccCredentialbrokerCredentialProviderPool.DataAwsccCredentialbrokerCredentialProviderPoolIdentityCenterConfigurationOutputReference.property.creationStack"></a>

```go
func CreationStack() *[]*string
```

- *Type:* *[]*string

The creation stack of this resolvable which will be appended to errors thrown during resolution.

If this returns an empty array the stack will not be attached.

---

##### `Fqn`<sup>Required</sup> <a name="Fqn" id="@cdktn/provider-awscc.dataAwsccCredentialbrokerCredentialProviderPool.DataAwsccCredentialbrokerCredentialProviderPoolIdentityCenterConfigurationOutputReference.property.fqn"></a>

```go
func Fqn() *string
```

- *Type:* *string

---

##### `IdcInstanceArn`<sup>Required</sup> <a name="IdcInstanceArn" id="@cdktn/provider-awscc.dataAwsccCredentialbrokerCredentialProviderPool.DataAwsccCredentialbrokerCredentialProviderPoolIdentityCenterConfigurationOutputReference.property.idcInstanceArn"></a>

```go
func IdcInstanceArn() *string
```

- *Type:* *string

---

##### `InternalValue`<sup>Optional</sup> <a name="InternalValue" id="@cdktn/provider-awscc.dataAwsccCredentialbrokerCredentialProviderPool.DataAwsccCredentialbrokerCredentialProviderPoolIdentityCenterConfigurationOutputReference.property.internalValue"></a>

```go
func InternalValue() DataAwsccCredentialbrokerCredentialProviderPoolIdentityCenterConfiguration
```

- *Type:* <a href="#@cdktn/provider-awscc.dataAwsccCredentialbrokerCredentialProviderPool.DataAwsccCredentialbrokerCredentialProviderPoolIdentityCenterConfiguration">DataAwsccCredentialbrokerCredentialProviderPoolIdentityCenterConfiguration</a>

---


### DataAwsccCredentialbrokerCredentialProviderPoolTagsList <a name="DataAwsccCredentialbrokerCredentialProviderPoolTagsList" id="@cdktn/provider-awscc.dataAwsccCredentialbrokerCredentialProviderPool.DataAwsccCredentialbrokerCredentialProviderPoolTagsList"></a>

- *Implements:* github.com/open-constructs/cdk-terrain-go/cdktn.ITerraformAddressable, github.com/open-constructs/cdk-terrain-go/cdktn.IResolvable

#### Initializers <a name="Initializers" id="@cdktn/provider-awscc.dataAwsccCredentialbrokerCredentialProviderPool.DataAwsccCredentialbrokerCredentialProviderPoolTagsList.Initializer"></a>

```go
import "github.com/cdktn-io/cdktn-provider-awscc-go/credentialbroker/v3/dataawscccredentialbrokercredentialproviderpool"

dataawscccredentialbrokercredentialproviderpool.NewDataAwsccCredentialbrokerCredentialProviderPoolTagsList(terraformResource IInterpolatingParent, terraformAttribute *string, wrapsSet *bool) DataAwsccCredentialbrokerCredentialProviderPoolTagsList
```

| **Name** | **Type** | **Description** |
| --- | --- | --- |
| <code><a href="#@cdktn/provider-awscc.dataAwsccCredentialbrokerCredentialProviderPool.DataAwsccCredentialbrokerCredentialProviderPoolTagsList.Initializer.parameter.terraformResource">terraformResource</a></code> | <code>github.com/open-constructs/cdk-terrain-go/cdktn.IInterpolatingParent</code> | The parent resource. |
| <code><a href="#@cdktn/provider-awscc.dataAwsccCredentialbrokerCredentialProviderPool.DataAwsccCredentialbrokerCredentialProviderPoolTagsList.Initializer.parameter.terraformAttribute">terraformAttribute</a></code> | <code>*string</code> | The attribute on the parent resource this class is referencing. |
| <code><a href="#@cdktn/provider-awscc.dataAwsccCredentialbrokerCredentialProviderPool.DataAwsccCredentialbrokerCredentialProviderPoolTagsList.Initializer.parameter.wrapsSet">wrapsSet</a></code> | <code>*bool</code> | whether the list is wrapping a set (will add tolist() to be able to access an item via an index). |

---

##### `terraformResource`<sup>Required</sup> <a name="terraformResource" id="@cdktn/provider-awscc.dataAwsccCredentialbrokerCredentialProviderPool.DataAwsccCredentialbrokerCredentialProviderPoolTagsList.Initializer.parameter.terraformResource"></a>

- *Type:* github.com/open-constructs/cdk-terrain-go/cdktn.IInterpolatingParent

The parent resource.

---

##### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-awscc.dataAwsccCredentialbrokerCredentialProviderPool.DataAwsccCredentialbrokerCredentialProviderPoolTagsList.Initializer.parameter.terraformAttribute"></a>

- *Type:* *string

The attribute on the parent resource this class is referencing.

---

##### `wrapsSet`<sup>Required</sup> <a name="wrapsSet" id="@cdktn/provider-awscc.dataAwsccCredentialbrokerCredentialProviderPool.DataAwsccCredentialbrokerCredentialProviderPoolTagsList.Initializer.parameter.wrapsSet"></a>

- *Type:* *bool

whether the list is wrapping a set (will add tolist() to be able to access an item via an index).

---

#### Methods <a name="Methods" id="Methods"></a>

| **Name** | **Description** |
| --- | --- |
| <code><a href="#@cdktn/provider-awscc.dataAwsccCredentialbrokerCredentialProviderPool.DataAwsccCredentialbrokerCredentialProviderPoolTagsList.allWithMapKey">AllWithMapKey</a></code> | Creating an iterator for this complex list. |
| <code><a href="#@cdktn/provider-awscc.dataAwsccCredentialbrokerCredentialProviderPool.DataAwsccCredentialbrokerCredentialProviderPoolTagsList.computeFqn">ComputeFqn</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.dataAwsccCredentialbrokerCredentialProviderPool.DataAwsccCredentialbrokerCredentialProviderPoolTagsList.resolve">Resolve</a></code> | Produce the Token's value at resolution time. |
| <code><a href="#@cdktn/provider-awscc.dataAwsccCredentialbrokerCredentialProviderPool.DataAwsccCredentialbrokerCredentialProviderPoolTagsList.toString">ToString</a></code> | Return a string representation of this resolvable object. |
| <code><a href="#@cdktn/provider-awscc.dataAwsccCredentialbrokerCredentialProviderPool.DataAwsccCredentialbrokerCredentialProviderPoolTagsList.get">Get</a></code> | *No description.* |

---

##### `AllWithMapKey` <a name="AllWithMapKey" id="@cdktn/provider-awscc.dataAwsccCredentialbrokerCredentialProviderPool.DataAwsccCredentialbrokerCredentialProviderPoolTagsList.allWithMapKey"></a>

```go
func AllWithMapKey(mapKeyAttributeName *string) DynamicListTerraformIterator
```

Creating an iterator for this complex list.

The list will be converted into a map with the mapKeyAttributeName as the key.

###### `mapKeyAttributeName`<sup>Required</sup> <a name="mapKeyAttributeName" id="@cdktn/provider-awscc.dataAwsccCredentialbrokerCredentialProviderPool.DataAwsccCredentialbrokerCredentialProviderPoolTagsList.allWithMapKey.parameter.mapKeyAttributeName"></a>

- *Type:* *string

---

##### `ComputeFqn` <a name="ComputeFqn" id="@cdktn/provider-awscc.dataAwsccCredentialbrokerCredentialProviderPool.DataAwsccCredentialbrokerCredentialProviderPoolTagsList.computeFqn"></a>

```go
func ComputeFqn() *string
```

##### `Resolve` <a name="Resolve" id="@cdktn/provider-awscc.dataAwsccCredentialbrokerCredentialProviderPool.DataAwsccCredentialbrokerCredentialProviderPoolTagsList.resolve"></a>

```go
func Resolve(_context IResolveContext) interface{}
```

Produce the Token's value at resolution time.

###### `_context`<sup>Required</sup> <a name="_context" id="@cdktn/provider-awscc.dataAwsccCredentialbrokerCredentialProviderPool.DataAwsccCredentialbrokerCredentialProviderPoolTagsList.resolve.parameter._context"></a>

- *Type:* github.com/open-constructs/cdk-terrain-go/cdktn.IResolveContext

---

##### `ToString` <a name="ToString" id="@cdktn/provider-awscc.dataAwsccCredentialbrokerCredentialProviderPool.DataAwsccCredentialbrokerCredentialProviderPoolTagsList.toString"></a>

```go
func ToString() *string
```

Return a string representation of this resolvable object.

Returns a reversible string representation.

##### `Get` <a name="Get" id="@cdktn/provider-awscc.dataAwsccCredentialbrokerCredentialProviderPool.DataAwsccCredentialbrokerCredentialProviderPoolTagsList.get"></a>

```go
func Get(index *f64) DataAwsccCredentialbrokerCredentialProviderPoolTagsOutputReference
```

###### `index`<sup>Required</sup> <a name="index" id="@cdktn/provider-awscc.dataAwsccCredentialbrokerCredentialProviderPool.DataAwsccCredentialbrokerCredentialProviderPoolTagsList.get.parameter.index"></a>

- *Type:* *f64

the index of the item to return.

---


#### Properties <a name="Properties" id="Properties"></a>

| **Name** | **Type** | **Description** |
| --- | --- | --- |
| <code><a href="#@cdktn/provider-awscc.dataAwsccCredentialbrokerCredentialProviderPool.DataAwsccCredentialbrokerCredentialProviderPoolTagsList.property.creationStack">CreationStack</a></code> | <code>*[]*string</code> | The creation stack of this resolvable which will be appended to errors thrown during resolution. |
| <code><a href="#@cdktn/provider-awscc.dataAwsccCredentialbrokerCredentialProviderPool.DataAwsccCredentialbrokerCredentialProviderPoolTagsList.property.fqn">Fqn</a></code> | <code>*string</code> | *No description.* |

---

##### `CreationStack`<sup>Required</sup> <a name="CreationStack" id="@cdktn/provider-awscc.dataAwsccCredentialbrokerCredentialProviderPool.DataAwsccCredentialbrokerCredentialProviderPoolTagsList.property.creationStack"></a>

```go
func CreationStack() *[]*string
```

- *Type:* *[]*string

The creation stack of this resolvable which will be appended to errors thrown during resolution.

If this returns an empty array the stack will not be attached.

---

##### `Fqn`<sup>Required</sup> <a name="Fqn" id="@cdktn/provider-awscc.dataAwsccCredentialbrokerCredentialProviderPool.DataAwsccCredentialbrokerCredentialProviderPoolTagsList.property.fqn"></a>

```go
func Fqn() *string
```

- *Type:* *string

---


### DataAwsccCredentialbrokerCredentialProviderPoolTagsOutputReference <a name="DataAwsccCredentialbrokerCredentialProviderPoolTagsOutputReference" id="@cdktn/provider-awscc.dataAwsccCredentialbrokerCredentialProviderPool.DataAwsccCredentialbrokerCredentialProviderPoolTagsOutputReference"></a>

- *Implements:* github.com/open-constructs/cdk-terrain-go/cdktn.IInterpolatingParent, github.com/open-constructs/cdk-terrain-go/cdktn.IResolvable, github.com/open-constructs/cdk-terrain-go/cdktn.ITerraformAddressable

#### Initializers <a name="Initializers" id="@cdktn/provider-awscc.dataAwsccCredentialbrokerCredentialProviderPool.DataAwsccCredentialbrokerCredentialProviderPoolTagsOutputReference.Initializer"></a>

```go
import "github.com/cdktn-io/cdktn-provider-awscc-go/credentialbroker/v3/dataawscccredentialbrokercredentialproviderpool"

dataawscccredentialbrokercredentialproviderpool.NewDataAwsccCredentialbrokerCredentialProviderPoolTagsOutputReference(terraformResource IInterpolatingParent, terraformAttribute *string, complexObjectIndex *f64, complexObjectIsFromSet *bool) DataAwsccCredentialbrokerCredentialProviderPoolTagsOutputReference
```

| **Name** | **Type** | **Description** |
| --- | --- | --- |
| <code><a href="#@cdktn/provider-awscc.dataAwsccCredentialbrokerCredentialProviderPool.DataAwsccCredentialbrokerCredentialProviderPoolTagsOutputReference.Initializer.parameter.terraformResource">terraformResource</a></code> | <code>github.com/open-constructs/cdk-terrain-go/cdktn.IInterpolatingParent</code> | The parent resource. |
| <code><a href="#@cdktn/provider-awscc.dataAwsccCredentialbrokerCredentialProviderPool.DataAwsccCredentialbrokerCredentialProviderPoolTagsOutputReference.Initializer.parameter.terraformAttribute">terraformAttribute</a></code> | <code>*string</code> | The attribute on the parent resource this class is referencing. |
| <code><a href="#@cdktn/provider-awscc.dataAwsccCredentialbrokerCredentialProviderPool.DataAwsccCredentialbrokerCredentialProviderPoolTagsOutputReference.Initializer.parameter.complexObjectIndex">complexObjectIndex</a></code> | <code>*f64</code> | the index of this item in the list. |
| <code><a href="#@cdktn/provider-awscc.dataAwsccCredentialbrokerCredentialProviderPool.DataAwsccCredentialbrokerCredentialProviderPoolTagsOutputReference.Initializer.parameter.complexObjectIsFromSet">complexObjectIsFromSet</a></code> | <code>*bool</code> | whether the list is wrapping a set (will add tolist() to be able to access an item via an index). |

---

##### `terraformResource`<sup>Required</sup> <a name="terraformResource" id="@cdktn/provider-awscc.dataAwsccCredentialbrokerCredentialProviderPool.DataAwsccCredentialbrokerCredentialProviderPoolTagsOutputReference.Initializer.parameter.terraformResource"></a>

- *Type:* github.com/open-constructs/cdk-terrain-go/cdktn.IInterpolatingParent

The parent resource.

---

##### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-awscc.dataAwsccCredentialbrokerCredentialProviderPool.DataAwsccCredentialbrokerCredentialProviderPoolTagsOutputReference.Initializer.parameter.terraformAttribute"></a>

- *Type:* *string

The attribute on the parent resource this class is referencing.

---

##### `complexObjectIndex`<sup>Required</sup> <a name="complexObjectIndex" id="@cdktn/provider-awscc.dataAwsccCredentialbrokerCredentialProviderPool.DataAwsccCredentialbrokerCredentialProviderPoolTagsOutputReference.Initializer.parameter.complexObjectIndex"></a>

- *Type:* *f64

the index of this item in the list.

---

##### `complexObjectIsFromSet`<sup>Required</sup> <a name="complexObjectIsFromSet" id="@cdktn/provider-awscc.dataAwsccCredentialbrokerCredentialProviderPool.DataAwsccCredentialbrokerCredentialProviderPoolTagsOutputReference.Initializer.parameter.complexObjectIsFromSet"></a>

- *Type:* *bool

whether the list is wrapping a set (will add tolist() to be able to access an item via an index).

---

#### Methods <a name="Methods" id="Methods"></a>

| **Name** | **Description** |
| --- | --- |
| <code><a href="#@cdktn/provider-awscc.dataAwsccCredentialbrokerCredentialProviderPool.DataAwsccCredentialbrokerCredentialProviderPoolTagsOutputReference.computeFqn">ComputeFqn</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.dataAwsccCredentialbrokerCredentialProviderPool.DataAwsccCredentialbrokerCredentialProviderPoolTagsOutputReference.getAnyMapAttribute">GetAnyMapAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.dataAwsccCredentialbrokerCredentialProviderPool.DataAwsccCredentialbrokerCredentialProviderPoolTagsOutputReference.getBooleanAttribute">GetBooleanAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.dataAwsccCredentialbrokerCredentialProviderPool.DataAwsccCredentialbrokerCredentialProviderPoolTagsOutputReference.getBooleanMapAttribute">GetBooleanMapAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.dataAwsccCredentialbrokerCredentialProviderPool.DataAwsccCredentialbrokerCredentialProviderPoolTagsOutputReference.getListAttribute">GetListAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.dataAwsccCredentialbrokerCredentialProviderPool.DataAwsccCredentialbrokerCredentialProviderPoolTagsOutputReference.getNumberAttribute">GetNumberAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.dataAwsccCredentialbrokerCredentialProviderPool.DataAwsccCredentialbrokerCredentialProviderPoolTagsOutputReference.getNumberListAttribute">GetNumberListAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.dataAwsccCredentialbrokerCredentialProviderPool.DataAwsccCredentialbrokerCredentialProviderPoolTagsOutputReference.getNumberMapAttribute">GetNumberMapAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.dataAwsccCredentialbrokerCredentialProviderPool.DataAwsccCredentialbrokerCredentialProviderPoolTagsOutputReference.getStringAttribute">GetStringAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.dataAwsccCredentialbrokerCredentialProviderPool.DataAwsccCredentialbrokerCredentialProviderPoolTagsOutputReference.getStringMapAttribute">GetStringMapAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.dataAwsccCredentialbrokerCredentialProviderPool.DataAwsccCredentialbrokerCredentialProviderPoolTagsOutputReference.interpolationForAttribute">InterpolationForAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.dataAwsccCredentialbrokerCredentialProviderPool.DataAwsccCredentialbrokerCredentialProviderPoolTagsOutputReference.resolve">Resolve</a></code> | Produce the Token's value at resolution time. |
| <code><a href="#@cdktn/provider-awscc.dataAwsccCredentialbrokerCredentialProviderPool.DataAwsccCredentialbrokerCredentialProviderPoolTagsOutputReference.toString">ToString</a></code> | Return a string representation of this resolvable object. |

---

##### `ComputeFqn` <a name="ComputeFqn" id="@cdktn/provider-awscc.dataAwsccCredentialbrokerCredentialProviderPool.DataAwsccCredentialbrokerCredentialProviderPoolTagsOutputReference.computeFqn"></a>

```go
func ComputeFqn() *string
```

##### `GetAnyMapAttribute` <a name="GetAnyMapAttribute" id="@cdktn/provider-awscc.dataAwsccCredentialbrokerCredentialProviderPool.DataAwsccCredentialbrokerCredentialProviderPoolTagsOutputReference.getAnyMapAttribute"></a>

```go
func GetAnyMapAttribute(terraformAttribute *string) *map[string]interface{}
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-awscc.dataAwsccCredentialbrokerCredentialProviderPool.DataAwsccCredentialbrokerCredentialProviderPoolTagsOutputReference.getAnyMapAttribute.parameter.terraformAttribute"></a>

- *Type:* *string

---

##### `GetBooleanAttribute` <a name="GetBooleanAttribute" id="@cdktn/provider-awscc.dataAwsccCredentialbrokerCredentialProviderPool.DataAwsccCredentialbrokerCredentialProviderPoolTagsOutputReference.getBooleanAttribute"></a>

```go
func GetBooleanAttribute(terraformAttribute *string) IResolvable
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-awscc.dataAwsccCredentialbrokerCredentialProviderPool.DataAwsccCredentialbrokerCredentialProviderPoolTagsOutputReference.getBooleanAttribute.parameter.terraformAttribute"></a>

- *Type:* *string

---

##### `GetBooleanMapAttribute` <a name="GetBooleanMapAttribute" id="@cdktn/provider-awscc.dataAwsccCredentialbrokerCredentialProviderPool.DataAwsccCredentialbrokerCredentialProviderPoolTagsOutputReference.getBooleanMapAttribute"></a>

```go
func GetBooleanMapAttribute(terraformAttribute *string) *map[string]*bool
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-awscc.dataAwsccCredentialbrokerCredentialProviderPool.DataAwsccCredentialbrokerCredentialProviderPoolTagsOutputReference.getBooleanMapAttribute.parameter.terraformAttribute"></a>

- *Type:* *string

---

##### `GetListAttribute` <a name="GetListAttribute" id="@cdktn/provider-awscc.dataAwsccCredentialbrokerCredentialProviderPool.DataAwsccCredentialbrokerCredentialProviderPoolTagsOutputReference.getListAttribute"></a>

```go
func GetListAttribute(terraformAttribute *string) *[]*string
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-awscc.dataAwsccCredentialbrokerCredentialProviderPool.DataAwsccCredentialbrokerCredentialProviderPoolTagsOutputReference.getListAttribute.parameter.terraformAttribute"></a>

- *Type:* *string

---

##### `GetNumberAttribute` <a name="GetNumberAttribute" id="@cdktn/provider-awscc.dataAwsccCredentialbrokerCredentialProviderPool.DataAwsccCredentialbrokerCredentialProviderPoolTagsOutputReference.getNumberAttribute"></a>

```go
func GetNumberAttribute(terraformAttribute *string) *f64
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-awscc.dataAwsccCredentialbrokerCredentialProviderPool.DataAwsccCredentialbrokerCredentialProviderPoolTagsOutputReference.getNumberAttribute.parameter.terraformAttribute"></a>

- *Type:* *string

---

##### `GetNumberListAttribute` <a name="GetNumberListAttribute" id="@cdktn/provider-awscc.dataAwsccCredentialbrokerCredentialProviderPool.DataAwsccCredentialbrokerCredentialProviderPoolTagsOutputReference.getNumberListAttribute"></a>

```go
func GetNumberListAttribute(terraformAttribute *string) *[]*f64
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-awscc.dataAwsccCredentialbrokerCredentialProviderPool.DataAwsccCredentialbrokerCredentialProviderPoolTagsOutputReference.getNumberListAttribute.parameter.terraformAttribute"></a>

- *Type:* *string

---

##### `GetNumberMapAttribute` <a name="GetNumberMapAttribute" id="@cdktn/provider-awscc.dataAwsccCredentialbrokerCredentialProviderPool.DataAwsccCredentialbrokerCredentialProviderPoolTagsOutputReference.getNumberMapAttribute"></a>

```go
func GetNumberMapAttribute(terraformAttribute *string) *map[string]*f64
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-awscc.dataAwsccCredentialbrokerCredentialProviderPool.DataAwsccCredentialbrokerCredentialProviderPoolTagsOutputReference.getNumberMapAttribute.parameter.terraformAttribute"></a>

- *Type:* *string

---

##### `GetStringAttribute` <a name="GetStringAttribute" id="@cdktn/provider-awscc.dataAwsccCredentialbrokerCredentialProviderPool.DataAwsccCredentialbrokerCredentialProviderPoolTagsOutputReference.getStringAttribute"></a>

```go
func GetStringAttribute(terraformAttribute *string) *string
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-awscc.dataAwsccCredentialbrokerCredentialProviderPool.DataAwsccCredentialbrokerCredentialProviderPoolTagsOutputReference.getStringAttribute.parameter.terraformAttribute"></a>

- *Type:* *string

---

##### `GetStringMapAttribute` <a name="GetStringMapAttribute" id="@cdktn/provider-awscc.dataAwsccCredentialbrokerCredentialProviderPool.DataAwsccCredentialbrokerCredentialProviderPoolTagsOutputReference.getStringMapAttribute"></a>

```go
func GetStringMapAttribute(terraformAttribute *string) *map[string]*string
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-awscc.dataAwsccCredentialbrokerCredentialProviderPool.DataAwsccCredentialbrokerCredentialProviderPoolTagsOutputReference.getStringMapAttribute.parameter.terraformAttribute"></a>

- *Type:* *string

---

##### `InterpolationForAttribute` <a name="InterpolationForAttribute" id="@cdktn/provider-awscc.dataAwsccCredentialbrokerCredentialProviderPool.DataAwsccCredentialbrokerCredentialProviderPoolTagsOutputReference.interpolationForAttribute"></a>

```go
func InterpolationForAttribute(property *string) IResolvable
```

###### `property`<sup>Required</sup> <a name="property" id="@cdktn/provider-awscc.dataAwsccCredentialbrokerCredentialProviderPool.DataAwsccCredentialbrokerCredentialProviderPoolTagsOutputReference.interpolationForAttribute.parameter.property"></a>

- *Type:* *string

---

##### `Resolve` <a name="Resolve" id="@cdktn/provider-awscc.dataAwsccCredentialbrokerCredentialProviderPool.DataAwsccCredentialbrokerCredentialProviderPoolTagsOutputReference.resolve"></a>

```go
func Resolve(_context IResolveContext) interface{}
```

Produce the Token's value at resolution time.

###### `_context`<sup>Required</sup> <a name="_context" id="@cdktn/provider-awscc.dataAwsccCredentialbrokerCredentialProviderPool.DataAwsccCredentialbrokerCredentialProviderPoolTagsOutputReference.resolve.parameter._context"></a>

- *Type:* github.com/open-constructs/cdk-terrain-go/cdktn.IResolveContext

---

##### `ToString` <a name="ToString" id="@cdktn/provider-awscc.dataAwsccCredentialbrokerCredentialProviderPool.DataAwsccCredentialbrokerCredentialProviderPoolTagsOutputReference.toString"></a>

```go
func ToString() *string
```

Return a string representation of this resolvable object.

Returns a reversible string representation.


#### Properties <a name="Properties" id="Properties"></a>

| **Name** | **Type** | **Description** |
| --- | --- | --- |
| <code><a href="#@cdktn/provider-awscc.dataAwsccCredentialbrokerCredentialProviderPool.DataAwsccCredentialbrokerCredentialProviderPoolTagsOutputReference.property.creationStack">CreationStack</a></code> | <code>*[]*string</code> | The creation stack of this resolvable which will be appended to errors thrown during resolution. |
| <code><a href="#@cdktn/provider-awscc.dataAwsccCredentialbrokerCredentialProviderPool.DataAwsccCredentialbrokerCredentialProviderPoolTagsOutputReference.property.fqn">Fqn</a></code> | <code>*string</code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.dataAwsccCredentialbrokerCredentialProviderPool.DataAwsccCredentialbrokerCredentialProviderPoolTagsOutputReference.property.key">Key</a></code> | <code>*string</code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.dataAwsccCredentialbrokerCredentialProviderPool.DataAwsccCredentialbrokerCredentialProviderPoolTagsOutputReference.property.value">Value</a></code> | <code>*string</code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.dataAwsccCredentialbrokerCredentialProviderPool.DataAwsccCredentialbrokerCredentialProviderPoolTagsOutputReference.property.internalValue">InternalValue</a></code> | <code><a href="#@cdktn/provider-awscc.dataAwsccCredentialbrokerCredentialProviderPool.DataAwsccCredentialbrokerCredentialProviderPoolTags">DataAwsccCredentialbrokerCredentialProviderPoolTags</a></code> | *No description.* |

---

##### `CreationStack`<sup>Required</sup> <a name="CreationStack" id="@cdktn/provider-awscc.dataAwsccCredentialbrokerCredentialProviderPool.DataAwsccCredentialbrokerCredentialProviderPoolTagsOutputReference.property.creationStack"></a>

```go
func CreationStack() *[]*string
```

- *Type:* *[]*string

The creation stack of this resolvable which will be appended to errors thrown during resolution.

If this returns an empty array the stack will not be attached.

---

##### `Fqn`<sup>Required</sup> <a name="Fqn" id="@cdktn/provider-awscc.dataAwsccCredentialbrokerCredentialProviderPool.DataAwsccCredentialbrokerCredentialProviderPoolTagsOutputReference.property.fqn"></a>

```go
func Fqn() *string
```

- *Type:* *string

---

##### `Key`<sup>Required</sup> <a name="Key" id="@cdktn/provider-awscc.dataAwsccCredentialbrokerCredentialProviderPool.DataAwsccCredentialbrokerCredentialProviderPoolTagsOutputReference.property.key"></a>

```go
func Key() *string
```

- *Type:* *string

---

##### `Value`<sup>Required</sup> <a name="Value" id="@cdktn/provider-awscc.dataAwsccCredentialbrokerCredentialProviderPool.DataAwsccCredentialbrokerCredentialProviderPoolTagsOutputReference.property.value"></a>

```go
func Value() *string
```

- *Type:* *string

---

##### `InternalValue`<sup>Optional</sup> <a name="InternalValue" id="@cdktn/provider-awscc.dataAwsccCredentialbrokerCredentialProviderPool.DataAwsccCredentialbrokerCredentialProviderPoolTagsOutputReference.property.internalValue"></a>

```go
func InternalValue() DataAwsccCredentialbrokerCredentialProviderPoolTags
```

- *Type:* <a href="#@cdktn/provider-awscc.dataAwsccCredentialbrokerCredentialProviderPool.DataAwsccCredentialbrokerCredentialProviderPoolTags">DataAwsccCredentialbrokerCredentialProviderPoolTags</a>

---



