# `sagemakerModelPackage` Submodule <a name="`sagemakerModelPackage` Submodule" id="@cdktn/provider-awscc.sagemakerModelPackage"></a>

## Constructs <a name="Constructs" id="Constructs"></a>

### SagemakerModelPackage <a name="SagemakerModelPackage" id="@cdktn/provider-awscc.sagemakerModelPackage.SagemakerModelPackage"></a>

Represents a {@link https://registry.terraform.io/providers/hashicorp/awscc/1.112.0/docs/resources/sagemaker_model_package awscc_sagemaker_model_package}.

#### Initializers <a name="Initializers" id="@cdktn/provider-awscc.sagemakerModelPackage.SagemakerModelPackage.Initializer"></a>

```go
import "github.com/cdktn-io/cdktn-provider-awscc-go/sagemaker/v3/sagemakermodelpackage"

sagemakermodelpackage.NewSagemakerModelPackage(scope Construct, id *string, config SagemakerModelPackageConfig) SagemakerModelPackage
```

| **Name** | **Type** | **Description** |
| --- | --- | --- |
| <code><a href="#@cdktn/provider-awscc.sagemakerModelPackage.SagemakerModelPackage.Initializer.parameter.scope">scope</a></code> | <code>github.com/aws/constructs-go/constructs/v10.Construct</code> | The scope in which to define this construct. |
| <code><a href="#@cdktn/provider-awscc.sagemakerModelPackage.SagemakerModelPackage.Initializer.parameter.id">id</a></code> | <code>*string</code> | The scoped construct ID. |
| <code><a href="#@cdktn/provider-awscc.sagemakerModelPackage.SagemakerModelPackage.Initializer.parameter.config">config</a></code> | <code><a href="#@cdktn/provider-awscc.sagemakerModelPackage.SagemakerModelPackageConfig">SagemakerModelPackageConfig</a></code> | *No description.* |

---

##### `scope`<sup>Required</sup> <a name="scope" id="@cdktn/provider-awscc.sagemakerModelPackage.SagemakerModelPackage.Initializer.parameter.scope"></a>

- *Type:* github.com/aws/constructs-go/constructs/v10.Construct

The scope in which to define this construct.

---

##### `id`<sup>Required</sup> <a name="id" id="@cdktn/provider-awscc.sagemakerModelPackage.SagemakerModelPackage.Initializer.parameter.id"></a>

- *Type:* *string

The scoped construct ID.

Must be unique amongst siblings in the same scope

---

##### `config`<sup>Optional</sup> <a name="config" id="@cdktn/provider-awscc.sagemakerModelPackage.SagemakerModelPackage.Initializer.parameter.config"></a>

- *Type:* <a href="#@cdktn/provider-awscc.sagemakerModelPackage.SagemakerModelPackageConfig">SagemakerModelPackageConfig</a>

---

#### Methods <a name="Methods" id="Methods"></a>

| **Name** | **Description** |
| --- | --- |
| <code><a href="#@cdktn/provider-awscc.sagemakerModelPackage.SagemakerModelPackage.toString">ToString</a></code> | Returns a string representation of this construct. |
| <code><a href="#@cdktn/provider-awscc.sagemakerModelPackage.SagemakerModelPackage.with">With</a></code> | Applies one or more mixins to this construct. |
| <code><a href="#@cdktn/provider-awscc.sagemakerModelPackage.SagemakerModelPackage.addOverride">AddOverride</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.sagemakerModelPackage.SagemakerModelPackage.overrideLogicalId">OverrideLogicalId</a></code> | Overrides the auto-generated logical ID with a specific ID. |
| <code><a href="#@cdktn/provider-awscc.sagemakerModelPackage.SagemakerModelPackage.resetOverrideLogicalId">ResetOverrideLogicalId</a></code> | Resets a previously passed logical Id to use the auto-generated logical id again. |
| <code><a href="#@cdktn/provider-awscc.sagemakerModelPackage.SagemakerModelPackage.toHclTerraform">ToHclTerraform</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.sagemakerModelPackage.SagemakerModelPackage.toMetadata">ToMetadata</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.sagemakerModelPackage.SagemakerModelPackage.toTerraform">ToTerraform</a></code> | Adds this resource to the terraform JSON output. |
| <code><a href="#@cdktn/provider-awscc.sagemakerModelPackage.SagemakerModelPackage.addDependsOn">AddDependsOn</a></code> | Adds a dependency on another element, rendered in `depends_on` after the existing entries of `dependsOn`. |
| <code><a href="#@cdktn/provider-awscc.sagemakerModelPackage.SagemakerModelPackage.addMoveTarget">AddMoveTarget</a></code> | Adds a user defined moveTarget string to this resource to be later used in .moveTo(moveTarget) to resolve the location of the move. |
| <code><a href="#@cdktn/provider-awscc.sagemakerModelPackage.SagemakerModelPackage.getAnyMapAttribute">GetAnyMapAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.sagemakerModelPackage.SagemakerModelPackage.getBooleanAttribute">GetBooleanAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.sagemakerModelPackage.SagemakerModelPackage.getBooleanMapAttribute">GetBooleanMapAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.sagemakerModelPackage.SagemakerModelPackage.getListAttribute">GetListAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.sagemakerModelPackage.SagemakerModelPackage.getNumberAttribute">GetNumberAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.sagemakerModelPackage.SagemakerModelPackage.getNumberListAttribute">GetNumberListAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.sagemakerModelPackage.SagemakerModelPackage.getNumberMapAttribute">GetNumberMapAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.sagemakerModelPackage.SagemakerModelPackage.getStringAttribute">GetStringAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.sagemakerModelPackage.SagemakerModelPackage.getStringMapAttribute">GetStringMapAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.sagemakerModelPackage.SagemakerModelPackage.hasResourceMove">HasResourceMove</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.sagemakerModelPackage.SagemakerModelPackage.importFrom">ImportFrom</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.sagemakerModelPackage.SagemakerModelPackage.instanceFqn">InstanceFqn</a></code> | Address of one instance of this resource when it was created with `forEach` or `count`, usable wherever an `fqn` is, e.g. to reach an attribute of that instance with `Fn.lookupNested(res.instanceFqn("key"), ["attr"])`, which renders `type.id["key"].attr`. `Fn.lookupNested(res.fqn, ["key", "attr"])` would render `type.id.key.attr`, which Terraform rejects for `for_each`. |
| <code><a href="#@cdktn/provider-awscc.sagemakerModelPackage.SagemakerModelPackage.interpolationForAttribute">InterpolationForAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.sagemakerModelPackage.SagemakerModelPackage.moveFromId">MoveFromId</a></code> | Move the resource corresponding to "id" to this resource. |
| <code><a href="#@cdktn/provider-awscc.sagemakerModelPackage.SagemakerModelPackage.moveTo">MoveTo</a></code> | Moves this resource to the target resource given by moveTarget. |
| <code><a href="#@cdktn/provider-awscc.sagemakerModelPackage.SagemakerModelPackage.moveToId">MoveToId</a></code> | Moves this resource to the resource corresponding to "id". |
| <code><a href="#@cdktn/provider-awscc.sagemakerModelPackage.SagemakerModelPackage.putAdditionalInferenceSpecifications">PutAdditionalInferenceSpecifications</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.sagemakerModelPackage.SagemakerModelPackage.putAdditionalInferenceSpecificationsToAdd">PutAdditionalInferenceSpecificationsToAdd</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.sagemakerModelPackage.SagemakerModelPackage.putDriftCheckBaselines">PutDriftCheckBaselines</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.sagemakerModelPackage.SagemakerModelPackage.putInferenceSpecification">PutInferenceSpecification</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.sagemakerModelPackage.SagemakerModelPackage.putMetadataProperties">PutMetadataProperties</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.sagemakerModelPackage.SagemakerModelPackage.putModelCard">PutModelCard</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.sagemakerModelPackage.SagemakerModelPackage.putModelMetrics">PutModelMetrics</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.sagemakerModelPackage.SagemakerModelPackage.putModelPackageStatusDetails">PutModelPackageStatusDetails</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.sagemakerModelPackage.SagemakerModelPackage.putSecurityConfig">PutSecurityConfig</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.sagemakerModelPackage.SagemakerModelPackage.putSourceAlgorithmSpecification">PutSourceAlgorithmSpecification</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.sagemakerModelPackage.SagemakerModelPackage.putTags">PutTags</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.sagemakerModelPackage.SagemakerModelPackage.putValidationSpecification">PutValidationSpecification</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.sagemakerModelPackage.SagemakerModelPackage.resetAdditionalInferenceSpecifications">ResetAdditionalInferenceSpecifications</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.sagemakerModelPackage.SagemakerModelPackage.resetAdditionalInferenceSpecificationsToAdd">ResetAdditionalInferenceSpecificationsToAdd</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.sagemakerModelPackage.SagemakerModelPackage.resetApprovalDescription">ResetApprovalDescription</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.sagemakerModelPackage.SagemakerModelPackage.resetCertifyForMarketplace">ResetCertifyForMarketplace</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.sagemakerModelPackage.SagemakerModelPackage.resetClientToken">ResetClientToken</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.sagemakerModelPackage.SagemakerModelPackage.resetCustomerMetadataProperties">ResetCustomerMetadataProperties</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.sagemakerModelPackage.SagemakerModelPackage.resetDomain">ResetDomain</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.sagemakerModelPackage.SagemakerModelPackage.resetDriftCheckBaselines">ResetDriftCheckBaselines</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.sagemakerModelPackage.SagemakerModelPackage.resetInferenceSpecification">ResetInferenceSpecification</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.sagemakerModelPackage.SagemakerModelPackage.resetMetadataProperties">ResetMetadataProperties</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.sagemakerModelPackage.SagemakerModelPackage.resetModelApprovalStatus">ResetModelApprovalStatus</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.sagemakerModelPackage.SagemakerModelPackage.resetModelCard">ResetModelCard</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.sagemakerModelPackage.SagemakerModelPackage.resetModelMetrics">ResetModelMetrics</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.sagemakerModelPackage.SagemakerModelPackage.resetModelPackageDescription">ResetModelPackageDescription</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.sagemakerModelPackage.SagemakerModelPackage.resetModelPackageGroupName">ResetModelPackageGroupName</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.sagemakerModelPackage.SagemakerModelPackage.resetModelPackageName">ResetModelPackageName</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.sagemakerModelPackage.SagemakerModelPackage.resetModelPackageStatusDetails">ResetModelPackageStatusDetails</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.sagemakerModelPackage.SagemakerModelPackage.resetModelPackageVersion">ResetModelPackageVersion</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.sagemakerModelPackage.SagemakerModelPackage.resetSamplePayloadUrl">ResetSamplePayloadUrl</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.sagemakerModelPackage.SagemakerModelPackage.resetSecurityConfig">ResetSecurityConfig</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.sagemakerModelPackage.SagemakerModelPackage.resetSkipModelValidation">ResetSkipModelValidation</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.sagemakerModelPackage.SagemakerModelPackage.resetSourceAlgorithmSpecification">ResetSourceAlgorithmSpecification</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.sagemakerModelPackage.SagemakerModelPackage.resetSourceUri">ResetSourceUri</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.sagemakerModelPackage.SagemakerModelPackage.resetTags">ResetTags</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.sagemakerModelPackage.SagemakerModelPackage.resetTask">ResetTask</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.sagemakerModelPackage.SagemakerModelPackage.resetValidationSpecification">ResetValidationSpecification</a></code> | *No description.* |

---

##### `ToString` <a name="ToString" id="@cdktn/provider-awscc.sagemakerModelPackage.SagemakerModelPackage.toString"></a>

```go
func ToString() *string
```

Returns a string representation of this construct.

##### `With` <a name="With" id="@cdktn/provider-awscc.sagemakerModelPackage.SagemakerModelPackage.with"></a>

```go
func With(mixins ...IMixin) IConstruct
```

Applies one or more mixins to this construct.

Mixins are applied in order. The list of constructs is captured at the
start of the call, so constructs added by a mixin will not be visited.
Use multiple `with()` calls if subsequent mixins should apply to added
constructs.

###### `mixins`<sup>Required</sup> <a name="mixins" id="@cdktn/provider-awscc.sagemakerModelPackage.SagemakerModelPackage.with.parameter.mixins"></a>

- *Type:* ...github.com/aws/constructs-go/constructs/v10.IMixin

The mixins to apply.

---

##### `AddOverride` <a name="AddOverride" id="@cdktn/provider-awscc.sagemakerModelPackage.SagemakerModelPackage.addOverride"></a>

```go
func AddOverride(path *string, value interface{})
```

###### `path`<sup>Required</sup> <a name="path" id="@cdktn/provider-awscc.sagemakerModelPackage.SagemakerModelPackage.addOverride.parameter.path"></a>

- *Type:* *string

---

###### `value`<sup>Required</sup> <a name="value" id="@cdktn/provider-awscc.sagemakerModelPackage.SagemakerModelPackage.addOverride.parameter.value"></a>

- *Type:* interface{}

---

##### `OverrideLogicalId` <a name="OverrideLogicalId" id="@cdktn/provider-awscc.sagemakerModelPackage.SagemakerModelPackage.overrideLogicalId"></a>

```go
func OverrideLogicalId(newLogicalId *string)
```

Overrides the auto-generated logical ID with a specific ID.

###### `newLogicalId`<sup>Required</sup> <a name="newLogicalId" id="@cdktn/provider-awscc.sagemakerModelPackage.SagemakerModelPackage.overrideLogicalId.parameter.newLogicalId"></a>

- *Type:* *string

The new logical ID to use for this stack element.

---

##### `ResetOverrideLogicalId` <a name="ResetOverrideLogicalId" id="@cdktn/provider-awscc.sagemakerModelPackage.SagemakerModelPackage.resetOverrideLogicalId"></a>

```go
func ResetOverrideLogicalId()
```

Resets a previously passed logical Id to use the auto-generated logical id again.

##### `ToHclTerraform` <a name="ToHclTerraform" id="@cdktn/provider-awscc.sagemakerModelPackage.SagemakerModelPackage.toHclTerraform"></a>

```go
func ToHclTerraform() interface{}
```

##### `ToMetadata` <a name="ToMetadata" id="@cdktn/provider-awscc.sagemakerModelPackage.SagemakerModelPackage.toMetadata"></a>

```go
func ToMetadata() interface{}
```

##### `ToTerraform` <a name="ToTerraform" id="@cdktn/provider-awscc.sagemakerModelPackage.SagemakerModelPackage.toTerraform"></a>

```go
func ToTerraform() interface{}
```

Adds this resource to the terraform JSON output.

##### `AddDependsOn` <a name="AddDependsOn" id="@cdktn/provider-awscc.sagemakerModelPackage.SagemakerModelPackage.addDependsOn"></a>

```go
func AddDependsOn(dependency ITerraformDependable)
```

Adds a dependency on another element, rendered in `depends_on` after the existing entries of `dependsOn`.

###### `dependency`<sup>Required</sup> <a name="dependency" id="@cdktn/provider-awscc.sagemakerModelPackage.SagemakerModelPackage.addDependsOn.parameter.dependency"></a>

- *Type:* github.com/open-constructs/cdk-terrain-go/cdktn.ITerraformDependable

---

##### `AddMoveTarget` <a name="AddMoveTarget" id="@cdktn/provider-awscc.sagemakerModelPackage.SagemakerModelPackage.addMoveTarget"></a>

```go
func AddMoveTarget(moveTarget *string)
```

Adds a user defined moveTarget string to this resource to be later used in .moveTo(moveTarget) to resolve the location of the move.

###### `moveTarget`<sup>Required</sup> <a name="moveTarget" id="@cdktn/provider-awscc.sagemakerModelPackage.SagemakerModelPackage.addMoveTarget.parameter.moveTarget"></a>

- *Type:* *string

The string move target that will correspond to this resource.

---

##### `GetAnyMapAttribute` <a name="GetAnyMapAttribute" id="@cdktn/provider-awscc.sagemakerModelPackage.SagemakerModelPackage.getAnyMapAttribute"></a>

```go
func GetAnyMapAttribute(terraformAttribute *string) *map[string]interface{}
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-awscc.sagemakerModelPackage.SagemakerModelPackage.getAnyMapAttribute.parameter.terraformAttribute"></a>

- *Type:* *string

---

##### `GetBooleanAttribute` <a name="GetBooleanAttribute" id="@cdktn/provider-awscc.sagemakerModelPackage.SagemakerModelPackage.getBooleanAttribute"></a>

```go
func GetBooleanAttribute(terraformAttribute *string) IResolvable
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-awscc.sagemakerModelPackage.SagemakerModelPackage.getBooleanAttribute.parameter.terraformAttribute"></a>

- *Type:* *string

---

##### `GetBooleanMapAttribute` <a name="GetBooleanMapAttribute" id="@cdktn/provider-awscc.sagemakerModelPackage.SagemakerModelPackage.getBooleanMapAttribute"></a>

```go
func GetBooleanMapAttribute(terraformAttribute *string) *map[string]*bool
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-awscc.sagemakerModelPackage.SagemakerModelPackage.getBooleanMapAttribute.parameter.terraformAttribute"></a>

- *Type:* *string

---

##### `GetListAttribute` <a name="GetListAttribute" id="@cdktn/provider-awscc.sagemakerModelPackage.SagemakerModelPackage.getListAttribute"></a>

```go
func GetListAttribute(terraformAttribute *string) *[]*string
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-awscc.sagemakerModelPackage.SagemakerModelPackage.getListAttribute.parameter.terraformAttribute"></a>

- *Type:* *string

---

##### `GetNumberAttribute` <a name="GetNumberAttribute" id="@cdktn/provider-awscc.sagemakerModelPackage.SagemakerModelPackage.getNumberAttribute"></a>

```go
func GetNumberAttribute(terraformAttribute *string) *f64
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-awscc.sagemakerModelPackage.SagemakerModelPackage.getNumberAttribute.parameter.terraformAttribute"></a>

- *Type:* *string

---

##### `GetNumberListAttribute` <a name="GetNumberListAttribute" id="@cdktn/provider-awscc.sagemakerModelPackage.SagemakerModelPackage.getNumberListAttribute"></a>

```go
func GetNumberListAttribute(terraformAttribute *string) *[]*f64
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-awscc.sagemakerModelPackage.SagemakerModelPackage.getNumberListAttribute.parameter.terraformAttribute"></a>

- *Type:* *string

---

##### `GetNumberMapAttribute` <a name="GetNumberMapAttribute" id="@cdktn/provider-awscc.sagemakerModelPackage.SagemakerModelPackage.getNumberMapAttribute"></a>

```go
func GetNumberMapAttribute(terraformAttribute *string) *map[string]*f64
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-awscc.sagemakerModelPackage.SagemakerModelPackage.getNumberMapAttribute.parameter.terraformAttribute"></a>

- *Type:* *string

---

##### `GetStringAttribute` <a name="GetStringAttribute" id="@cdktn/provider-awscc.sagemakerModelPackage.SagemakerModelPackage.getStringAttribute"></a>

```go
func GetStringAttribute(terraformAttribute *string) *string
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-awscc.sagemakerModelPackage.SagemakerModelPackage.getStringAttribute.parameter.terraformAttribute"></a>

- *Type:* *string

---

##### `GetStringMapAttribute` <a name="GetStringMapAttribute" id="@cdktn/provider-awscc.sagemakerModelPackage.SagemakerModelPackage.getStringMapAttribute"></a>

```go
func GetStringMapAttribute(terraformAttribute *string) *map[string]*string
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-awscc.sagemakerModelPackage.SagemakerModelPackage.getStringMapAttribute.parameter.terraformAttribute"></a>

- *Type:* *string

---

##### `HasResourceMove` <a name="HasResourceMove" id="@cdktn/provider-awscc.sagemakerModelPackage.SagemakerModelPackage.hasResourceMove"></a>

```go
func HasResourceMove() interface{}
```

##### `ImportFrom` <a name="ImportFrom" id="@cdktn/provider-awscc.sagemakerModelPackage.SagemakerModelPackage.importFrom"></a>

```go
func ImportFrom(id *string, provider TerraformProvider)
```

###### `id`<sup>Required</sup> <a name="id" id="@cdktn/provider-awscc.sagemakerModelPackage.SagemakerModelPackage.importFrom.parameter.id"></a>

- *Type:* *string

---

###### `provider`<sup>Optional</sup> <a name="provider" id="@cdktn/provider-awscc.sagemakerModelPackage.SagemakerModelPackage.importFrom.parameter.provider"></a>

- *Type:* github.com/open-constructs/cdk-terrain-go/cdktn.TerraformProvider

---

##### `InstanceFqn` <a name="InstanceFqn" id="@cdktn/provider-awscc.sagemakerModelPackage.SagemakerModelPackage.instanceFqn"></a>

```go
func InstanceFqn(key interface{}) *string
```

Address of one instance of this resource when it was created with `forEach` or `count`, usable wherever an `fqn` is, e.g. to reach an attribute of that instance with `Fn.lookupNested(res.instanceFqn("key"), ["attr"])`, which renders `type.id["key"].attr`. `Fn.lookupNested(res.fqn, ["key", "attr"])` would render `type.id.key.attr`, which Terraform rejects for `for_each`.

###### `key`<sup>Required</sup> <a name="key" id="@cdktn/provider-awscc.sagemakerModelPackage.SagemakerModelPackage.instanceFqn.parameter.key"></a>

- *Type:* interface{}

the `for_each` key (string) or `count` index (number);

may be a
token, in which case it renders as `type.id[<expression>]`

---

##### `InterpolationForAttribute` <a name="InterpolationForAttribute" id="@cdktn/provider-awscc.sagemakerModelPackage.SagemakerModelPackage.interpolationForAttribute"></a>

```go
func InterpolationForAttribute(terraformAttribute *string) IResolvable
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-awscc.sagemakerModelPackage.SagemakerModelPackage.interpolationForAttribute.parameter.terraformAttribute"></a>

- *Type:* *string

---

##### `MoveFromId` <a name="MoveFromId" id="@cdktn/provider-awscc.sagemakerModelPackage.SagemakerModelPackage.moveFromId"></a>

```go
func MoveFromId(id *string)
```

Move the resource corresponding to "id" to this resource.

Note that the resource being moved from must be marked as moved using its instance function.

###### `id`<sup>Required</sup> <a name="id" id="@cdktn/provider-awscc.sagemakerModelPackage.SagemakerModelPackage.moveFromId.parameter.id"></a>

- *Type:* *string

Full id of resource being moved from, e.g. "aws_s3_bucket.example".

---

##### `MoveTo` <a name="MoveTo" id="@cdktn/provider-awscc.sagemakerModelPackage.SagemakerModelPackage.moveTo"></a>

```go
func MoveTo(moveTarget *string, index interface{})
```

Moves this resource to the target resource given by moveTarget.

###### `moveTarget`<sup>Required</sup> <a name="moveTarget" id="@cdktn/provider-awscc.sagemakerModelPackage.SagemakerModelPackage.moveTo.parameter.moveTarget"></a>

- *Type:* *string

The previously set user defined string set by .addMoveTarget() corresponding to the resource to move to.

---

###### `index`<sup>Optional</sup> <a name="index" id="@cdktn/provider-awscc.sagemakerModelPackage.SagemakerModelPackage.moveTo.parameter.index"></a>

- *Type:* interface{}

Optional The index corresponding to the key the resource is to appear in the foreach of a resource to move to.

---

##### `MoveToId` <a name="MoveToId" id="@cdktn/provider-awscc.sagemakerModelPackage.SagemakerModelPackage.moveToId"></a>

```go
func MoveToId(id *string)
```

Moves this resource to the resource corresponding to "id".

###### `id`<sup>Required</sup> <a name="id" id="@cdktn/provider-awscc.sagemakerModelPackage.SagemakerModelPackage.moveToId.parameter.id"></a>

- *Type:* *string

Full id of resource to move to, e.g. "aws_s3_bucket.example".

---

##### `PutAdditionalInferenceSpecifications` <a name="PutAdditionalInferenceSpecifications" id="@cdktn/provider-awscc.sagemakerModelPackage.SagemakerModelPackage.putAdditionalInferenceSpecifications"></a>

```go
func PutAdditionalInferenceSpecifications(value interface{})
```

###### `value`<sup>Required</sup> <a name="value" id="@cdktn/provider-awscc.sagemakerModelPackage.SagemakerModelPackage.putAdditionalInferenceSpecifications.parameter.value"></a>

- *Type:* interface{}

---

##### `PutAdditionalInferenceSpecificationsToAdd` <a name="PutAdditionalInferenceSpecificationsToAdd" id="@cdktn/provider-awscc.sagemakerModelPackage.SagemakerModelPackage.putAdditionalInferenceSpecificationsToAdd"></a>

```go
func PutAdditionalInferenceSpecificationsToAdd(value interface{})
```

###### `value`<sup>Required</sup> <a name="value" id="@cdktn/provider-awscc.sagemakerModelPackage.SagemakerModelPackage.putAdditionalInferenceSpecificationsToAdd.parameter.value"></a>

- *Type:* interface{}

---

##### `PutDriftCheckBaselines` <a name="PutDriftCheckBaselines" id="@cdktn/provider-awscc.sagemakerModelPackage.SagemakerModelPackage.putDriftCheckBaselines"></a>

```go
func PutDriftCheckBaselines(value SagemakerModelPackageDriftCheckBaselines)
```

###### `value`<sup>Required</sup> <a name="value" id="@cdktn/provider-awscc.sagemakerModelPackage.SagemakerModelPackage.putDriftCheckBaselines.parameter.value"></a>

- *Type:* <a href="#@cdktn/provider-awscc.sagemakerModelPackage.SagemakerModelPackageDriftCheckBaselines">SagemakerModelPackageDriftCheckBaselines</a>

---

##### `PutInferenceSpecification` <a name="PutInferenceSpecification" id="@cdktn/provider-awscc.sagemakerModelPackage.SagemakerModelPackage.putInferenceSpecification"></a>

```go
func PutInferenceSpecification(value SagemakerModelPackageInferenceSpecification)
```

###### `value`<sup>Required</sup> <a name="value" id="@cdktn/provider-awscc.sagemakerModelPackage.SagemakerModelPackage.putInferenceSpecification.parameter.value"></a>

- *Type:* <a href="#@cdktn/provider-awscc.sagemakerModelPackage.SagemakerModelPackageInferenceSpecification">SagemakerModelPackageInferenceSpecification</a>

---

##### `PutMetadataProperties` <a name="PutMetadataProperties" id="@cdktn/provider-awscc.sagemakerModelPackage.SagemakerModelPackage.putMetadataProperties"></a>

```go
func PutMetadataProperties(value SagemakerModelPackageMetadataProperties)
```

###### `value`<sup>Required</sup> <a name="value" id="@cdktn/provider-awscc.sagemakerModelPackage.SagemakerModelPackage.putMetadataProperties.parameter.value"></a>

- *Type:* <a href="#@cdktn/provider-awscc.sagemakerModelPackage.SagemakerModelPackageMetadataProperties">SagemakerModelPackageMetadataProperties</a>

---

##### `PutModelCard` <a name="PutModelCard" id="@cdktn/provider-awscc.sagemakerModelPackage.SagemakerModelPackage.putModelCard"></a>

```go
func PutModelCard(value SagemakerModelPackageModelCard)
```

###### `value`<sup>Required</sup> <a name="value" id="@cdktn/provider-awscc.sagemakerModelPackage.SagemakerModelPackage.putModelCard.parameter.value"></a>

- *Type:* <a href="#@cdktn/provider-awscc.sagemakerModelPackage.SagemakerModelPackageModelCard">SagemakerModelPackageModelCard</a>

---

##### `PutModelMetrics` <a name="PutModelMetrics" id="@cdktn/provider-awscc.sagemakerModelPackage.SagemakerModelPackage.putModelMetrics"></a>

```go
func PutModelMetrics(value SagemakerModelPackageModelMetrics)
```

###### `value`<sup>Required</sup> <a name="value" id="@cdktn/provider-awscc.sagemakerModelPackage.SagemakerModelPackage.putModelMetrics.parameter.value"></a>

- *Type:* <a href="#@cdktn/provider-awscc.sagemakerModelPackage.SagemakerModelPackageModelMetrics">SagemakerModelPackageModelMetrics</a>

---

##### `PutModelPackageStatusDetails` <a name="PutModelPackageStatusDetails" id="@cdktn/provider-awscc.sagemakerModelPackage.SagemakerModelPackage.putModelPackageStatusDetails"></a>

```go
func PutModelPackageStatusDetails(value SagemakerModelPackageModelPackageStatusDetails)
```

###### `value`<sup>Required</sup> <a name="value" id="@cdktn/provider-awscc.sagemakerModelPackage.SagemakerModelPackage.putModelPackageStatusDetails.parameter.value"></a>

- *Type:* <a href="#@cdktn/provider-awscc.sagemakerModelPackage.SagemakerModelPackageModelPackageStatusDetails">SagemakerModelPackageModelPackageStatusDetails</a>

---

##### `PutSecurityConfig` <a name="PutSecurityConfig" id="@cdktn/provider-awscc.sagemakerModelPackage.SagemakerModelPackage.putSecurityConfig"></a>

```go
func PutSecurityConfig(value SagemakerModelPackageSecurityConfig)
```

###### `value`<sup>Required</sup> <a name="value" id="@cdktn/provider-awscc.sagemakerModelPackage.SagemakerModelPackage.putSecurityConfig.parameter.value"></a>

- *Type:* <a href="#@cdktn/provider-awscc.sagemakerModelPackage.SagemakerModelPackageSecurityConfig">SagemakerModelPackageSecurityConfig</a>

---

##### `PutSourceAlgorithmSpecification` <a name="PutSourceAlgorithmSpecification" id="@cdktn/provider-awscc.sagemakerModelPackage.SagemakerModelPackage.putSourceAlgorithmSpecification"></a>

```go
func PutSourceAlgorithmSpecification(value SagemakerModelPackageSourceAlgorithmSpecification)
```

###### `value`<sup>Required</sup> <a name="value" id="@cdktn/provider-awscc.sagemakerModelPackage.SagemakerModelPackage.putSourceAlgorithmSpecification.parameter.value"></a>

- *Type:* <a href="#@cdktn/provider-awscc.sagemakerModelPackage.SagemakerModelPackageSourceAlgorithmSpecification">SagemakerModelPackageSourceAlgorithmSpecification</a>

---

##### `PutTags` <a name="PutTags" id="@cdktn/provider-awscc.sagemakerModelPackage.SagemakerModelPackage.putTags"></a>

```go
func PutTags(value interface{})
```

###### `value`<sup>Required</sup> <a name="value" id="@cdktn/provider-awscc.sagemakerModelPackage.SagemakerModelPackage.putTags.parameter.value"></a>

- *Type:* interface{}

---

##### `PutValidationSpecification` <a name="PutValidationSpecification" id="@cdktn/provider-awscc.sagemakerModelPackage.SagemakerModelPackage.putValidationSpecification"></a>

```go
func PutValidationSpecification(value SagemakerModelPackageValidationSpecification)
```

###### `value`<sup>Required</sup> <a name="value" id="@cdktn/provider-awscc.sagemakerModelPackage.SagemakerModelPackage.putValidationSpecification.parameter.value"></a>

- *Type:* <a href="#@cdktn/provider-awscc.sagemakerModelPackage.SagemakerModelPackageValidationSpecification">SagemakerModelPackageValidationSpecification</a>

---

##### `ResetAdditionalInferenceSpecifications` <a name="ResetAdditionalInferenceSpecifications" id="@cdktn/provider-awscc.sagemakerModelPackage.SagemakerModelPackage.resetAdditionalInferenceSpecifications"></a>

```go
func ResetAdditionalInferenceSpecifications()
```

##### `ResetAdditionalInferenceSpecificationsToAdd` <a name="ResetAdditionalInferenceSpecificationsToAdd" id="@cdktn/provider-awscc.sagemakerModelPackage.SagemakerModelPackage.resetAdditionalInferenceSpecificationsToAdd"></a>

```go
func ResetAdditionalInferenceSpecificationsToAdd()
```

##### `ResetApprovalDescription` <a name="ResetApprovalDescription" id="@cdktn/provider-awscc.sagemakerModelPackage.SagemakerModelPackage.resetApprovalDescription"></a>

```go
func ResetApprovalDescription()
```

##### `ResetCertifyForMarketplace` <a name="ResetCertifyForMarketplace" id="@cdktn/provider-awscc.sagemakerModelPackage.SagemakerModelPackage.resetCertifyForMarketplace"></a>

```go
func ResetCertifyForMarketplace()
```

##### `ResetClientToken` <a name="ResetClientToken" id="@cdktn/provider-awscc.sagemakerModelPackage.SagemakerModelPackage.resetClientToken"></a>

```go
func ResetClientToken()
```

##### `ResetCustomerMetadataProperties` <a name="ResetCustomerMetadataProperties" id="@cdktn/provider-awscc.sagemakerModelPackage.SagemakerModelPackage.resetCustomerMetadataProperties"></a>

```go
func ResetCustomerMetadataProperties()
```

##### `ResetDomain` <a name="ResetDomain" id="@cdktn/provider-awscc.sagemakerModelPackage.SagemakerModelPackage.resetDomain"></a>

```go
func ResetDomain()
```

##### `ResetDriftCheckBaselines` <a name="ResetDriftCheckBaselines" id="@cdktn/provider-awscc.sagemakerModelPackage.SagemakerModelPackage.resetDriftCheckBaselines"></a>

```go
func ResetDriftCheckBaselines()
```

##### `ResetInferenceSpecification` <a name="ResetInferenceSpecification" id="@cdktn/provider-awscc.sagemakerModelPackage.SagemakerModelPackage.resetInferenceSpecification"></a>

```go
func ResetInferenceSpecification()
```

##### `ResetMetadataProperties` <a name="ResetMetadataProperties" id="@cdktn/provider-awscc.sagemakerModelPackage.SagemakerModelPackage.resetMetadataProperties"></a>

```go
func ResetMetadataProperties()
```

##### `ResetModelApprovalStatus` <a name="ResetModelApprovalStatus" id="@cdktn/provider-awscc.sagemakerModelPackage.SagemakerModelPackage.resetModelApprovalStatus"></a>

```go
func ResetModelApprovalStatus()
```

##### `ResetModelCard` <a name="ResetModelCard" id="@cdktn/provider-awscc.sagemakerModelPackage.SagemakerModelPackage.resetModelCard"></a>

```go
func ResetModelCard()
```

##### `ResetModelMetrics` <a name="ResetModelMetrics" id="@cdktn/provider-awscc.sagemakerModelPackage.SagemakerModelPackage.resetModelMetrics"></a>

```go
func ResetModelMetrics()
```

##### `ResetModelPackageDescription` <a name="ResetModelPackageDescription" id="@cdktn/provider-awscc.sagemakerModelPackage.SagemakerModelPackage.resetModelPackageDescription"></a>

```go
func ResetModelPackageDescription()
```

##### `ResetModelPackageGroupName` <a name="ResetModelPackageGroupName" id="@cdktn/provider-awscc.sagemakerModelPackage.SagemakerModelPackage.resetModelPackageGroupName"></a>

```go
func ResetModelPackageGroupName()
```

##### `ResetModelPackageName` <a name="ResetModelPackageName" id="@cdktn/provider-awscc.sagemakerModelPackage.SagemakerModelPackage.resetModelPackageName"></a>

```go
func ResetModelPackageName()
```

##### `ResetModelPackageStatusDetails` <a name="ResetModelPackageStatusDetails" id="@cdktn/provider-awscc.sagemakerModelPackage.SagemakerModelPackage.resetModelPackageStatusDetails"></a>

```go
func ResetModelPackageStatusDetails()
```

##### `ResetModelPackageVersion` <a name="ResetModelPackageVersion" id="@cdktn/provider-awscc.sagemakerModelPackage.SagemakerModelPackage.resetModelPackageVersion"></a>

```go
func ResetModelPackageVersion()
```

##### `ResetSamplePayloadUrl` <a name="ResetSamplePayloadUrl" id="@cdktn/provider-awscc.sagemakerModelPackage.SagemakerModelPackage.resetSamplePayloadUrl"></a>

```go
func ResetSamplePayloadUrl()
```

##### `ResetSecurityConfig` <a name="ResetSecurityConfig" id="@cdktn/provider-awscc.sagemakerModelPackage.SagemakerModelPackage.resetSecurityConfig"></a>

```go
func ResetSecurityConfig()
```

##### `ResetSkipModelValidation` <a name="ResetSkipModelValidation" id="@cdktn/provider-awscc.sagemakerModelPackage.SagemakerModelPackage.resetSkipModelValidation"></a>

```go
func ResetSkipModelValidation()
```

##### `ResetSourceAlgorithmSpecification` <a name="ResetSourceAlgorithmSpecification" id="@cdktn/provider-awscc.sagemakerModelPackage.SagemakerModelPackage.resetSourceAlgorithmSpecification"></a>

```go
func ResetSourceAlgorithmSpecification()
```

##### `ResetSourceUri` <a name="ResetSourceUri" id="@cdktn/provider-awscc.sagemakerModelPackage.SagemakerModelPackage.resetSourceUri"></a>

```go
func ResetSourceUri()
```

##### `ResetTags` <a name="ResetTags" id="@cdktn/provider-awscc.sagemakerModelPackage.SagemakerModelPackage.resetTags"></a>

```go
func ResetTags()
```

##### `ResetTask` <a name="ResetTask" id="@cdktn/provider-awscc.sagemakerModelPackage.SagemakerModelPackage.resetTask"></a>

```go
func ResetTask()
```

##### `ResetValidationSpecification` <a name="ResetValidationSpecification" id="@cdktn/provider-awscc.sagemakerModelPackage.SagemakerModelPackage.resetValidationSpecification"></a>

```go
func ResetValidationSpecification()
```

#### Static Functions <a name="Static Functions" id="Static Functions"></a>

| **Name** | **Description** |
| --- | --- |
| <code><a href="#@cdktn/provider-awscc.sagemakerModelPackage.SagemakerModelPackage.isConstruct">IsConstruct</a></code> | Checks if `x` is a construct. |
| <code><a href="#@cdktn/provider-awscc.sagemakerModelPackage.SagemakerModelPackage.isTerraformElement">IsTerraformElement</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.sagemakerModelPackage.SagemakerModelPackage.isTerraformResource">IsTerraformResource</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.sagemakerModelPackage.SagemakerModelPackage.generateConfigForImport">GenerateConfigForImport</a></code> | Generates CDKTN code for importing a SagemakerModelPackage resource upon running "cdktn plan <stack-name>". |

---

##### `IsConstruct` <a name="IsConstruct" id="@cdktn/provider-awscc.sagemakerModelPackage.SagemakerModelPackage.isConstruct"></a>

```go
import "github.com/cdktn-io/cdktn-provider-awscc-go/sagemaker/v3/sagemakermodelpackage"

sagemakermodelpackage.SagemakerModelPackage_IsConstruct(x interface{}) *bool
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

###### `x`<sup>Required</sup> <a name="x" id="@cdktn/provider-awscc.sagemakerModelPackage.SagemakerModelPackage.isConstruct.parameter.x"></a>

- *Type:* interface{}

Any object.

---

##### `IsTerraformElement` <a name="IsTerraformElement" id="@cdktn/provider-awscc.sagemakerModelPackage.SagemakerModelPackage.isTerraformElement"></a>

```go
import "github.com/cdktn-io/cdktn-provider-awscc-go/sagemaker/v3/sagemakermodelpackage"

sagemakermodelpackage.SagemakerModelPackage_IsTerraformElement(x interface{}) *bool
```

###### `x`<sup>Required</sup> <a name="x" id="@cdktn/provider-awscc.sagemakerModelPackage.SagemakerModelPackage.isTerraformElement.parameter.x"></a>

- *Type:* interface{}

---

##### `IsTerraformResource` <a name="IsTerraformResource" id="@cdktn/provider-awscc.sagemakerModelPackage.SagemakerModelPackage.isTerraformResource"></a>

```go
import "github.com/cdktn-io/cdktn-provider-awscc-go/sagemaker/v3/sagemakermodelpackage"

sagemakermodelpackage.SagemakerModelPackage_IsTerraformResource(x interface{}) *bool
```

###### `x`<sup>Required</sup> <a name="x" id="@cdktn/provider-awscc.sagemakerModelPackage.SagemakerModelPackage.isTerraformResource.parameter.x"></a>

- *Type:* interface{}

---

##### `GenerateConfigForImport` <a name="GenerateConfigForImport" id="@cdktn/provider-awscc.sagemakerModelPackage.SagemakerModelPackage.generateConfigForImport"></a>

```go
import "github.com/cdktn-io/cdktn-provider-awscc-go/sagemaker/v3/sagemakermodelpackage"

sagemakermodelpackage.SagemakerModelPackage_GenerateConfigForImport(scope Construct, importToId *string, importFromId *string, provider TerraformProvider) ImportableResource
```

Generates CDKTN code for importing a SagemakerModelPackage resource upon running "cdktn plan <stack-name>".

###### `scope`<sup>Required</sup> <a name="scope" id="@cdktn/provider-awscc.sagemakerModelPackage.SagemakerModelPackage.generateConfigForImport.parameter.scope"></a>

- *Type:* github.com/aws/constructs-go/constructs/v10.Construct

The scope in which to define this construct.

---

###### `importToId`<sup>Required</sup> <a name="importToId" id="@cdktn/provider-awscc.sagemakerModelPackage.SagemakerModelPackage.generateConfigForImport.parameter.importToId"></a>

- *Type:* *string

The construct id used in the generated config for the SagemakerModelPackage to import.

---

###### `importFromId`<sup>Required</sup> <a name="importFromId" id="@cdktn/provider-awscc.sagemakerModelPackage.SagemakerModelPackage.generateConfigForImport.parameter.importFromId"></a>

- *Type:* *string

The id of the existing SagemakerModelPackage that should be imported.

Refer to the {@link https://registry.terraform.io/providers/hashicorp/awscc/1.112.0/docs/resources/sagemaker_model_package#import import section} in the documentation of this resource for the id to use

---

###### `provider`<sup>Optional</sup> <a name="provider" id="@cdktn/provider-awscc.sagemakerModelPackage.SagemakerModelPackage.generateConfigForImport.parameter.provider"></a>

- *Type:* github.com/open-constructs/cdk-terrain-go/cdktn.TerraformProvider

? Optional instance of the provider where the SagemakerModelPackage to import is found.

---

#### Properties <a name="Properties" id="Properties"></a>

| **Name** | **Type** | **Description** |
| --- | --- | --- |
| <code><a href="#@cdktn/provider-awscc.sagemakerModelPackage.SagemakerModelPackage.property.node">Node</a></code> | <code>github.com/aws/constructs-go/constructs/v10.Node</code> | The tree node. |
| <code><a href="#@cdktn/provider-awscc.sagemakerModelPackage.SagemakerModelPackage.property.cdktfStack">CdktfStack</a></code> | <code>github.com/open-constructs/cdk-terrain-go/cdktn.TerraformStack</code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.sagemakerModelPackage.SagemakerModelPackage.property.fqn">Fqn</a></code> | <code>*string</code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.sagemakerModelPackage.SagemakerModelPackage.property.friendlyUniqueId">FriendlyUniqueId</a></code> | <code>*string</code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.sagemakerModelPackage.SagemakerModelPackage.property.terraformMetaArguments">TerraformMetaArguments</a></code> | <code>*map[string]interface{}</code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.sagemakerModelPackage.SagemakerModelPackage.property.terraformResourceType">TerraformResourceType</a></code> | <code>*string</code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.sagemakerModelPackage.SagemakerModelPackage.property.terraformGeneratorMetadata">TerraformGeneratorMetadata</a></code> | <code>github.com/open-constructs/cdk-terrain-go/cdktn.TerraformProviderGeneratorMetadata</code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.sagemakerModelPackage.SagemakerModelPackage.property.connection">Connection</a></code> | <code>interface{}</code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.sagemakerModelPackage.SagemakerModelPackage.property.count">Count</a></code> | <code>interface{}</code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.sagemakerModelPackage.SagemakerModelPackage.property.dependsOn">DependsOn</a></code> | <code>*[]*string</code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.sagemakerModelPackage.SagemakerModelPackage.property.forEach">ForEach</a></code> | <code>github.com/open-constructs/cdk-terrain-go/cdktn.ITerraformIterator</code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.sagemakerModelPackage.SagemakerModelPackage.property.lifecycle">Lifecycle</a></code> | <code>github.com/open-constructs/cdk-terrain-go/cdktn.TerraformResourceLifecycle</code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.sagemakerModelPackage.SagemakerModelPackage.property.provider">Provider</a></code> | <code>github.com/open-constructs/cdk-terrain-go/cdktn.TerraformProvider</code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.sagemakerModelPackage.SagemakerModelPackage.property.provisioners">Provisioners</a></code> | <code>*[]interface{}</code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.sagemakerModelPackage.SagemakerModelPackage.property.additionalInferenceSpecifications">AdditionalInferenceSpecifications</a></code> | <code><a href="#@cdktn/provider-awscc.sagemakerModelPackage.SagemakerModelPackageAdditionalInferenceSpecificationsList">SagemakerModelPackageAdditionalInferenceSpecificationsList</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.sagemakerModelPackage.SagemakerModelPackage.property.additionalInferenceSpecificationsToAdd">AdditionalInferenceSpecificationsToAdd</a></code> | <code><a href="#@cdktn/provider-awscc.sagemakerModelPackage.SagemakerModelPackageAdditionalInferenceSpecificationsList">SagemakerModelPackageAdditionalInferenceSpecificationsList</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.sagemakerModelPackage.SagemakerModelPackage.property.creationTime">CreationTime</a></code> | <code>*string</code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.sagemakerModelPackage.SagemakerModelPackage.property.driftCheckBaselines">DriftCheckBaselines</a></code> | <code><a href="#@cdktn/provider-awscc.sagemakerModelPackage.SagemakerModelPackageDriftCheckBaselinesOutputReference">SagemakerModelPackageDriftCheckBaselinesOutputReference</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.sagemakerModelPackage.SagemakerModelPackage.property.id">Id</a></code> | <code>*string</code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.sagemakerModelPackage.SagemakerModelPackage.property.inferenceSpecification">InferenceSpecification</a></code> | <code><a href="#@cdktn/provider-awscc.sagemakerModelPackage.SagemakerModelPackageInferenceSpecificationOutputReference">SagemakerModelPackageInferenceSpecificationOutputReference</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.sagemakerModelPackage.SagemakerModelPackage.property.lastModifiedTime">LastModifiedTime</a></code> | <code>*string</code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.sagemakerModelPackage.SagemakerModelPackage.property.metadataProperties">MetadataProperties</a></code> | <code><a href="#@cdktn/provider-awscc.sagemakerModelPackage.SagemakerModelPackageMetadataPropertiesOutputReference">SagemakerModelPackageMetadataPropertiesOutputReference</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.sagemakerModelPackage.SagemakerModelPackage.property.modelCard">ModelCard</a></code> | <code><a href="#@cdktn/provider-awscc.sagemakerModelPackage.SagemakerModelPackageModelCardOutputReference">SagemakerModelPackageModelCardOutputReference</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.sagemakerModelPackage.SagemakerModelPackage.property.modelMetrics">ModelMetrics</a></code> | <code><a href="#@cdktn/provider-awscc.sagemakerModelPackage.SagemakerModelPackageModelMetricsOutputReference">SagemakerModelPackageModelMetricsOutputReference</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.sagemakerModelPackage.SagemakerModelPackage.property.modelPackageArn">ModelPackageArn</a></code> | <code>*string</code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.sagemakerModelPackage.SagemakerModelPackage.property.modelPackageStatus">ModelPackageStatus</a></code> | <code>*string</code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.sagemakerModelPackage.SagemakerModelPackage.property.modelPackageStatusDetails">ModelPackageStatusDetails</a></code> | <code><a href="#@cdktn/provider-awscc.sagemakerModelPackage.SagemakerModelPackageModelPackageStatusDetailsOutputReference">SagemakerModelPackageModelPackageStatusDetailsOutputReference</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.sagemakerModelPackage.SagemakerModelPackage.property.securityConfig">SecurityConfig</a></code> | <code><a href="#@cdktn/provider-awscc.sagemakerModelPackage.SagemakerModelPackageSecurityConfigOutputReference">SagemakerModelPackageSecurityConfigOutputReference</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.sagemakerModelPackage.SagemakerModelPackage.property.sourceAlgorithmSpecification">SourceAlgorithmSpecification</a></code> | <code><a href="#@cdktn/provider-awscc.sagemakerModelPackage.SagemakerModelPackageSourceAlgorithmSpecificationOutputReference">SagemakerModelPackageSourceAlgorithmSpecificationOutputReference</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.sagemakerModelPackage.SagemakerModelPackage.property.tags">Tags</a></code> | <code><a href="#@cdktn/provider-awscc.sagemakerModelPackage.SagemakerModelPackageTagsList">SagemakerModelPackageTagsList</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.sagemakerModelPackage.SagemakerModelPackage.property.validationSpecification">ValidationSpecification</a></code> | <code><a href="#@cdktn/provider-awscc.sagemakerModelPackage.SagemakerModelPackageValidationSpecificationOutputReference">SagemakerModelPackageValidationSpecificationOutputReference</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.sagemakerModelPackage.SagemakerModelPackage.property.additionalInferenceSpecificationsInput">AdditionalInferenceSpecificationsInput</a></code> | <code>interface{}</code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.sagemakerModelPackage.SagemakerModelPackage.property.additionalInferenceSpecificationsToAddInput">AdditionalInferenceSpecificationsToAddInput</a></code> | <code>interface{}</code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.sagemakerModelPackage.SagemakerModelPackage.property.approvalDescriptionInput">ApprovalDescriptionInput</a></code> | <code>*string</code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.sagemakerModelPackage.SagemakerModelPackage.property.certifyForMarketplaceInput">CertifyForMarketplaceInput</a></code> | <code>interface{}</code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.sagemakerModelPackage.SagemakerModelPackage.property.clientTokenInput">ClientTokenInput</a></code> | <code>*string</code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.sagemakerModelPackage.SagemakerModelPackage.property.customerMetadataPropertiesInput">CustomerMetadataPropertiesInput</a></code> | <code>*map[string]*string</code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.sagemakerModelPackage.SagemakerModelPackage.property.domainInput">DomainInput</a></code> | <code>*string</code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.sagemakerModelPackage.SagemakerModelPackage.property.driftCheckBaselinesInput">DriftCheckBaselinesInput</a></code> | <code>interface{}</code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.sagemakerModelPackage.SagemakerModelPackage.property.inferenceSpecificationInput">InferenceSpecificationInput</a></code> | <code>interface{}</code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.sagemakerModelPackage.SagemakerModelPackage.property.metadataPropertiesInput">MetadataPropertiesInput</a></code> | <code>interface{}</code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.sagemakerModelPackage.SagemakerModelPackage.property.modelApprovalStatusInput">ModelApprovalStatusInput</a></code> | <code>*string</code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.sagemakerModelPackage.SagemakerModelPackage.property.modelCardInput">ModelCardInput</a></code> | <code>interface{}</code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.sagemakerModelPackage.SagemakerModelPackage.property.modelMetricsInput">ModelMetricsInput</a></code> | <code>interface{}</code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.sagemakerModelPackage.SagemakerModelPackage.property.modelPackageDescriptionInput">ModelPackageDescriptionInput</a></code> | <code>*string</code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.sagemakerModelPackage.SagemakerModelPackage.property.modelPackageGroupNameInput">ModelPackageGroupNameInput</a></code> | <code>*string</code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.sagemakerModelPackage.SagemakerModelPackage.property.modelPackageNameInput">ModelPackageNameInput</a></code> | <code>*string</code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.sagemakerModelPackage.SagemakerModelPackage.property.modelPackageStatusDetailsInput">ModelPackageStatusDetailsInput</a></code> | <code>interface{}</code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.sagemakerModelPackage.SagemakerModelPackage.property.modelPackageVersionInput">ModelPackageVersionInput</a></code> | <code>*f64</code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.sagemakerModelPackage.SagemakerModelPackage.property.samplePayloadUrlInput">SamplePayloadUrlInput</a></code> | <code>*string</code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.sagemakerModelPackage.SagemakerModelPackage.property.securityConfigInput">SecurityConfigInput</a></code> | <code>interface{}</code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.sagemakerModelPackage.SagemakerModelPackage.property.skipModelValidationInput">SkipModelValidationInput</a></code> | <code>*string</code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.sagemakerModelPackage.SagemakerModelPackage.property.sourceAlgorithmSpecificationInput">SourceAlgorithmSpecificationInput</a></code> | <code>interface{}</code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.sagemakerModelPackage.SagemakerModelPackage.property.sourceUriInput">SourceUriInput</a></code> | <code>*string</code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.sagemakerModelPackage.SagemakerModelPackage.property.tagsInput">TagsInput</a></code> | <code>interface{}</code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.sagemakerModelPackage.SagemakerModelPackage.property.taskInput">TaskInput</a></code> | <code>*string</code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.sagemakerModelPackage.SagemakerModelPackage.property.validationSpecificationInput">ValidationSpecificationInput</a></code> | <code>interface{}</code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.sagemakerModelPackage.SagemakerModelPackage.property.approvalDescription">ApprovalDescription</a></code> | <code>*string</code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.sagemakerModelPackage.SagemakerModelPackage.property.certifyForMarketplace">CertifyForMarketplace</a></code> | <code>interface{}</code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.sagemakerModelPackage.SagemakerModelPackage.property.clientToken">ClientToken</a></code> | <code>*string</code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.sagemakerModelPackage.SagemakerModelPackage.property.customerMetadataProperties">CustomerMetadataProperties</a></code> | <code>*map[string]*string</code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.sagemakerModelPackage.SagemakerModelPackage.property.domain">Domain</a></code> | <code>*string</code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.sagemakerModelPackage.SagemakerModelPackage.property.modelApprovalStatus">ModelApprovalStatus</a></code> | <code>*string</code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.sagemakerModelPackage.SagemakerModelPackage.property.modelPackageDescription">ModelPackageDescription</a></code> | <code>*string</code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.sagemakerModelPackage.SagemakerModelPackage.property.modelPackageGroupName">ModelPackageGroupName</a></code> | <code>*string</code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.sagemakerModelPackage.SagemakerModelPackage.property.modelPackageName">ModelPackageName</a></code> | <code>*string</code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.sagemakerModelPackage.SagemakerModelPackage.property.modelPackageVersion">ModelPackageVersion</a></code> | <code>*f64</code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.sagemakerModelPackage.SagemakerModelPackage.property.samplePayloadUrl">SamplePayloadUrl</a></code> | <code>*string</code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.sagemakerModelPackage.SagemakerModelPackage.property.skipModelValidation">SkipModelValidation</a></code> | <code>*string</code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.sagemakerModelPackage.SagemakerModelPackage.property.sourceUri">SourceUri</a></code> | <code>*string</code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.sagemakerModelPackage.SagemakerModelPackage.property.task">Task</a></code> | <code>*string</code> | *No description.* |

---

##### `Node`<sup>Required</sup> <a name="Node" id="@cdktn/provider-awscc.sagemakerModelPackage.SagemakerModelPackage.property.node"></a>

```go
func Node() Node
```

- *Type:* github.com/aws/constructs-go/constructs/v10.Node

The tree node.

---

##### `CdktfStack`<sup>Required</sup> <a name="CdktfStack" id="@cdktn/provider-awscc.sagemakerModelPackage.SagemakerModelPackage.property.cdktfStack"></a>

```go
func CdktfStack() TerraformStack
```

- *Type:* github.com/open-constructs/cdk-terrain-go/cdktn.TerraformStack

---

##### `Fqn`<sup>Required</sup> <a name="Fqn" id="@cdktn/provider-awscc.sagemakerModelPackage.SagemakerModelPackage.property.fqn"></a>

```go
func Fqn() *string
```

- *Type:* *string

---

##### `FriendlyUniqueId`<sup>Required</sup> <a name="FriendlyUniqueId" id="@cdktn/provider-awscc.sagemakerModelPackage.SagemakerModelPackage.property.friendlyUniqueId"></a>

```go
func FriendlyUniqueId() *string
```

- *Type:* *string

---

##### `TerraformMetaArguments`<sup>Required</sup> <a name="TerraformMetaArguments" id="@cdktn/provider-awscc.sagemakerModelPackage.SagemakerModelPackage.property.terraformMetaArguments"></a>

```go
func TerraformMetaArguments() *map[string]interface{}
```

- *Type:* *map[string]interface{}

---

##### `TerraformResourceType`<sup>Required</sup> <a name="TerraformResourceType" id="@cdktn/provider-awscc.sagemakerModelPackage.SagemakerModelPackage.property.terraformResourceType"></a>

```go
func TerraformResourceType() *string
```

- *Type:* *string

---

##### `TerraformGeneratorMetadata`<sup>Optional</sup> <a name="TerraformGeneratorMetadata" id="@cdktn/provider-awscc.sagemakerModelPackage.SagemakerModelPackage.property.terraformGeneratorMetadata"></a>

```go
func TerraformGeneratorMetadata() TerraformProviderGeneratorMetadata
```

- *Type:* github.com/open-constructs/cdk-terrain-go/cdktn.TerraformProviderGeneratorMetadata

---

##### `Connection`<sup>Optional</sup> <a name="Connection" id="@cdktn/provider-awscc.sagemakerModelPackage.SagemakerModelPackage.property.connection"></a>

```go
func Connection() interface{}
```

- *Type:* interface{}

---

##### `Count`<sup>Optional</sup> <a name="Count" id="@cdktn/provider-awscc.sagemakerModelPackage.SagemakerModelPackage.property.count"></a>

```go
func Count() interface{}
```

- *Type:* interface{}

---

##### `DependsOn`<sup>Optional</sup> <a name="DependsOn" id="@cdktn/provider-awscc.sagemakerModelPackage.SagemakerModelPackage.property.dependsOn"></a>

```go
func DependsOn() *[]*string
```

- *Type:* *[]*string

---

##### `ForEach`<sup>Optional</sup> <a name="ForEach" id="@cdktn/provider-awscc.sagemakerModelPackage.SagemakerModelPackage.property.forEach"></a>

```go
func ForEach() ITerraformIterator
```

- *Type:* github.com/open-constructs/cdk-terrain-go/cdktn.ITerraformIterator

---

##### `Lifecycle`<sup>Optional</sup> <a name="Lifecycle" id="@cdktn/provider-awscc.sagemakerModelPackage.SagemakerModelPackage.property.lifecycle"></a>

```go
func Lifecycle() TerraformResourceLifecycle
```

- *Type:* github.com/open-constructs/cdk-terrain-go/cdktn.TerraformResourceLifecycle

---

##### `Provider`<sup>Optional</sup> <a name="Provider" id="@cdktn/provider-awscc.sagemakerModelPackage.SagemakerModelPackage.property.provider"></a>

```go
func Provider() TerraformProvider
```

- *Type:* github.com/open-constructs/cdk-terrain-go/cdktn.TerraformProvider

---

##### `Provisioners`<sup>Optional</sup> <a name="Provisioners" id="@cdktn/provider-awscc.sagemakerModelPackage.SagemakerModelPackage.property.provisioners"></a>

```go
func Provisioners() *[]interface{}
```

- *Type:* *[]interface{}

---

##### `AdditionalInferenceSpecifications`<sup>Required</sup> <a name="AdditionalInferenceSpecifications" id="@cdktn/provider-awscc.sagemakerModelPackage.SagemakerModelPackage.property.additionalInferenceSpecifications"></a>

```go
func AdditionalInferenceSpecifications() SagemakerModelPackageAdditionalInferenceSpecificationsList
```

- *Type:* <a href="#@cdktn/provider-awscc.sagemakerModelPackage.SagemakerModelPackageAdditionalInferenceSpecificationsList">SagemakerModelPackageAdditionalInferenceSpecificationsList</a>

---

##### `AdditionalInferenceSpecificationsToAdd`<sup>Required</sup> <a name="AdditionalInferenceSpecificationsToAdd" id="@cdktn/provider-awscc.sagemakerModelPackage.SagemakerModelPackage.property.additionalInferenceSpecificationsToAdd"></a>

```go
func AdditionalInferenceSpecificationsToAdd() SagemakerModelPackageAdditionalInferenceSpecificationsList
```

- *Type:* <a href="#@cdktn/provider-awscc.sagemakerModelPackage.SagemakerModelPackageAdditionalInferenceSpecificationsList">SagemakerModelPackageAdditionalInferenceSpecificationsList</a>

---

##### `CreationTime`<sup>Required</sup> <a name="CreationTime" id="@cdktn/provider-awscc.sagemakerModelPackage.SagemakerModelPackage.property.creationTime"></a>

```go
func CreationTime() *string
```

- *Type:* *string

---

##### `DriftCheckBaselines`<sup>Required</sup> <a name="DriftCheckBaselines" id="@cdktn/provider-awscc.sagemakerModelPackage.SagemakerModelPackage.property.driftCheckBaselines"></a>

```go
func DriftCheckBaselines() SagemakerModelPackageDriftCheckBaselinesOutputReference
```

- *Type:* <a href="#@cdktn/provider-awscc.sagemakerModelPackage.SagemakerModelPackageDriftCheckBaselinesOutputReference">SagemakerModelPackageDriftCheckBaselinesOutputReference</a>

---

##### `Id`<sup>Required</sup> <a name="Id" id="@cdktn/provider-awscc.sagemakerModelPackage.SagemakerModelPackage.property.id"></a>

```go
func Id() *string
```

- *Type:* *string

---

##### `InferenceSpecification`<sup>Required</sup> <a name="InferenceSpecification" id="@cdktn/provider-awscc.sagemakerModelPackage.SagemakerModelPackage.property.inferenceSpecification"></a>

```go
func InferenceSpecification() SagemakerModelPackageInferenceSpecificationOutputReference
```

- *Type:* <a href="#@cdktn/provider-awscc.sagemakerModelPackage.SagemakerModelPackageInferenceSpecificationOutputReference">SagemakerModelPackageInferenceSpecificationOutputReference</a>

---

##### `LastModifiedTime`<sup>Required</sup> <a name="LastModifiedTime" id="@cdktn/provider-awscc.sagemakerModelPackage.SagemakerModelPackage.property.lastModifiedTime"></a>

```go
func LastModifiedTime() *string
```

- *Type:* *string

---

##### `MetadataProperties`<sup>Required</sup> <a name="MetadataProperties" id="@cdktn/provider-awscc.sagemakerModelPackage.SagemakerModelPackage.property.metadataProperties"></a>

```go
func MetadataProperties() SagemakerModelPackageMetadataPropertiesOutputReference
```

- *Type:* <a href="#@cdktn/provider-awscc.sagemakerModelPackage.SagemakerModelPackageMetadataPropertiesOutputReference">SagemakerModelPackageMetadataPropertiesOutputReference</a>

---

##### `ModelCard`<sup>Required</sup> <a name="ModelCard" id="@cdktn/provider-awscc.sagemakerModelPackage.SagemakerModelPackage.property.modelCard"></a>

```go
func ModelCard() SagemakerModelPackageModelCardOutputReference
```

- *Type:* <a href="#@cdktn/provider-awscc.sagemakerModelPackage.SagemakerModelPackageModelCardOutputReference">SagemakerModelPackageModelCardOutputReference</a>

---

##### `ModelMetrics`<sup>Required</sup> <a name="ModelMetrics" id="@cdktn/provider-awscc.sagemakerModelPackage.SagemakerModelPackage.property.modelMetrics"></a>

```go
func ModelMetrics() SagemakerModelPackageModelMetricsOutputReference
```

- *Type:* <a href="#@cdktn/provider-awscc.sagemakerModelPackage.SagemakerModelPackageModelMetricsOutputReference">SagemakerModelPackageModelMetricsOutputReference</a>

---

##### `ModelPackageArn`<sup>Required</sup> <a name="ModelPackageArn" id="@cdktn/provider-awscc.sagemakerModelPackage.SagemakerModelPackage.property.modelPackageArn"></a>

```go
func ModelPackageArn() *string
```

- *Type:* *string

---

##### `ModelPackageStatus`<sup>Required</sup> <a name="ModelPackageStatus" id="@cdktn/provider-awscc.sagemakerModelPackage.SagemakerModelPackage.property.modelPackageStatus"></a>

```go
func ModelPackageStatus() *string
```

- *Type:* *string

---

##### `ModelPackageStatusDetails`<sup>Required</sup> <a name="ModelPackageStatusDetails" id="@cdktn/provider-awscc.sagemakerModelPackage.SagemakerModelPackage.property.modelPackageStatusDetails"></a>

```go
func ModelPackageStatusDetails() SagemakerModelPackageModelPackageStatusDetailsOutputReference
```

- *Type:* <a href="#@cdktn/provider-awscc.sagemakerModelPackage.SagemakerModelPackageModelPackageStatusDetailsOutputReference">SagemakerModelPackageModelPackageStatusDetailsOutputReference</a>

---

##### `SecurityConfig`<sup>Required</sup> <a name="SecurityConfig" id="@cdktn/provider-awscc.sagemakerModelPackage.SagemakerModelPackage.property.securityConfig"></a>

```go
func SecurityConfig() SagemakerModelPackageSecurityConfigOutputReference
```

- *Type:* <a href="#@cdktn/provider-awscc.sagemakerModelPackage.SagemakerModelPackageSecurityConfigOutputReference">SagemakerModelPackageSecurityConfigOutputReference</a>

---

##### `SourceAlgorithmSpecification`<sup>Required</sup> <a name="SourceAlgorithmSpecification" id="@cdktn/provider-awscc.sagemakerModelPackage.SagemakerModelPackage.property.sourceAlgorithmSpecification"></a>

```go
func SourceAlgorithmSpecification() SagemakerModelPackageSourceAlgorithmSpecificationOutputReference
```

- *Type:* <a href="#@cdktn/provider-awscc.sagemakerModelPackage.SagemakerModelPackageSourceAlgorithmSpecificationOutputReference">SagemakerModelPackageSourceAlgorithmSpecificationOutputReference</a>

---

##### `Tags`<sup>Required</sup> <a name="Tags" id="@cdktn/provider-awscc.sagemakerModelPackage.SagemakerModelPackage.property.tags"></a>

```go
func Tags() SagemakerModelPackageTagsList
```

- *Type:* <a href="#@cdktn/provider-awscc.sagemakerModelPackage.SagemakerModelPackageTagsList">SagemakerModelPackageTagsList</a>

---

##### `ValidationSpecification`<sup>Required</sup> <a name="ValidationSpecification" id="@cdktn/provider-awscc.sagemakerModelPackage.SagemakerModelPackage.property.validationSpecification"></a>

```go
func ValidationSpecification() SagemakerModelPackageValidationSpecificationOutputReference
```

- *Type:* <a href="#@cdktn/provider-awscc.sagemakerModelPackage.SagemakerModelPackageValidationSpecificationOutputReference">SagemakerModelPackageValidationSpecificationOutputReference</a>

---

##### `AdditionalInferenceSpecificationsInput`<sup>Optional</sup> <a name="AdditionalInferenceSpecificationsInput" id="@cdktn/provider-awscc.sagemakerModelPackage.SagemakerModelPackage.property.additionalInferenceSpecificationsInput"></a>

```go
func AdditionalInferenceSpecificationsInput() interface{}
```

- *Type:* interface{}

---

##### `AdditionalInferenceSpecificationsToAddInput`<sup>Optional</sup> <a name="AdditionalInferenceSpecificationsToAddInput" id="@cdktn/provider-awscc.sagemakerModelPackage.SagemakerModelPackage.property.additionalInferenceSpecificationsToAddInput"></a>

```go
func AdditionalInferenceSpecificationsToAddInput() interface{}
```

- *Type:* interface{}

---

##### `ApprovalDescriptionInput`<sup>Optional</sup> <a name="ApprovalDescriptionInput" id="@cdktn/provider-awscc.sagemakerModelPackage.SagemakerModelPackage.property.approvalDescriptionInput"></a>

```go
func ApprovalDescriptionInput() *string
```

- *Type:* *string

---

##### `CertifyForMarketplaceInput`<sup>Optional</sup> <a name="CertifyForMarketplaceInput" id="@cdktn/provider-awscc.sagemakerModelPackage.SagemakerModelPackage.property.certifyForMarketplaceInput"></a>

```go
func CertifyForMarketplaceInput() interface{}
```

- *Type:* interface{}

---

##### `ClientTokenInput`<sup>Optional</sup> <a name="ClientTokenInput" id="@cdktn/provider-awscc.sagemakerModelPackage.SagemakerModelPackage.property.clientTokenInput"></a>

```go
func ClientTokenInput() *string
```

- *Type:* *string

---

##### `CustomerMetadataPropertiesInput`<sup>Optional</sup> <a name="CustomerMetadataPropertiesInput" id="@cdktn/provider-awscc.sagemakerModelPackage.SagemakerModelPackage.property.customerMetadataPropertiesInput"></a>

```go
func CustomerMetadataPropertiesInput() *map[string]*string
```

- *Type:* *map[string]*string

---

##### `DomainInput`<sup>Optional</sup> <a name="DomainInput" id="@cdktn/provider-awscc.sagemakerModelPackage.SagemakerModelPackage.property.domainInput"></a>

```go
func DomainInput() *string
```

- *Type:* *string

---

##### `DriftCheckBaselinesInput`<sup>Optional</sup> <a name="DriftCheckBaselinesInput" id="@cdktn/provider-awscc.sagemakerModelPackage.SagemakerModelPackage.property.driftCheckBaselinesInput"></a>

```go
func DriftCheckBaselinesInput() interface{}
```

- *Type:* interface{}

---

##### `InferenceSpecificationInput`<sup>Optional</sup> <a name="InferenceSpecificationInput" id="@cdktn/provider-awscc.sagemakerModelPackage.SagemakerModelPackage.property.inferenceSpecificationInput"></a>

```go
func InferenceSpecificationInput() interface{}
```

- *Type:* interface{}

---

##### `MetadataPropertiesInput`<sup>Optional</sup> <a name="MetadataPropertiesInput" id="@cdktn/provider-awscc.sagemakerModelPackage.SagemakerModelPackage.property.metadataPropertiesInput"></a>

```go
func MetadataPropertiesInput() interface{}
```

- *Type:* interface{}

---

##### `ModelApprovalStatusInput`<sup>Optional</sup> <a name="ModelApprovalStatusInput" id="@cdktn/provider-awscc.sagemakerModelPackage.SagemakerModelPackage.property.modelApprovalStatusInput"></a>

```go
func ModelApprovalStatusInput() *string
```

- *Type:* *string

---

##### `ModelCardInput`<sup>Optional</sup> <a name="ModelCardInput" id="@cdktn/provider-awscc.sagemakerModelPackage.SagemakerModelPackage.property.modelCardInput"></a>

```go
func ModelCardInput() interface{}
```

- *Type:* interface{}

---

##### `ModelMetricsInput`<sup>Optional</sup> <a name="ModelMetricsInput" id="@cdktn/provider-awscc.sagemakerModelPackage.SagemakerModelPackage.property.modelMetricsInput"></a>

```go
func ModelMetricsInput() interface{}
```

- *Type:* interface{}

---

##### `ModelPackageDescriptionInput`<sup>Optional</sup> <a name="ModelPackageDescriptionInput" id="@cdktn/provider-awscc.sagemakerModelPackage.SagemakerModelPackage.property.modelPackageDescriptionInput"></a>

```go
func ModelPackageDescriptionInput() *string
```

- *Type:* *string

---

##### `ModelPackageGroupNameInput`<sup>Optional</sup> <a name="ModelPackageGroupNameInput" id="@cdktn/provider-awscc.sagemakerModelPackage.SagemakerModelPackage.property.modelPackageGroupNameInput"></a>

```go
func ModelPackageGroupNameInput() *string
```

- *Type:* *string

---

##### `ModelPackageNameInput`<sup>Optional</sup> <a name="ModelPackageNameInput" id="@cdktn/provider-awscc.sagemakerModelPackage.SagemakerModelPackage.property.modelPackageNameInput"></a>

```go
func ModelPackageNameInput() *string
```

- *Type:* *string

---

##### `ModelPackageStatusDetailsInput`<sup>Optional</sup> <a name="ModelPackageStatusDetailsInput" id="@cdktn/provider-awscc.sagemakerModelPackage.SagemakerModelPackage.property.modelPackageStatusDetailsInput"></a>

```go
func ModelPackageStatusDetailsInput() interface{}
```

- *Type:* interface{}

---

##### `ModelPackageVersionInput`<sup>Optional</sup> <a name="ModelPackageVersionInput" id="@cdktn/provider-awscc.sagemakerModelPackage.SagemakerModelPackage.property.modelPackageVersionInput"></a>

```go
func ModelPackageVersionInput() *f64
```

- *Type:* *f64

---

##### `SamplePayloadUrlInput`<sup>Optional</sup> <a name="SamplePayloadUrlInput" id="@cdktn/provider-awscc.sagemakerModelPackage.SagemakerModelPackage.property.samplePayloadUrlInput"></a>

```go
func SamplePayloadUrlInput() *string
```

- *Type:* *string

---

##### `SecurityConfigInput`<sup>Optional</sup> <a name="SecurityConfigInput" id="@cdktn/provider-awscc.sagemakerModelPackage.SagemakerModelPackage.property.securityConfigInput"></a>

```go
func SecurityConfigInput() interface{}
```

- *Type:* interface{}

---

##### `SkipModelValidationInput`<sup>Optional</sup> <a name="SkipModelValidationInput" id="@cdktn/provider-awscc.sagemakerModelPackage.SagemakerModelPackage.property.skipModelValidationInput"></a>

```go
func SkipModelValidationInput() *string
```

- *Type:* *string

---

##### `SourceAlgorithmSpecificationInput`<sup>Optional</sup> <a name="SourceAlgorithmSpecificationInput" id="@cdktn/provider-awscc.sagemakerModelPackage.SagemakerModelPackage.property.sourceAlgorithmSpecificationInput"></a>

```go
func SourceAlgorithmSpecificationInput() interface{}
```

- *Type:* interface{}

---

##### `SourceUriInput`<sup>Optional</sup> <a name="SourceUriInput" id="@cdktn/provider-awscc.sagemakerModelPackage.SagemakerModelPackage.property.sourceUriInput"></a>

```go
func SourceUriInput() *string
```

- *Type:* *string

---

##### `TagsInput`<sup>Optional</sup> <a name="TagsInput" id="@cdktn/provider-awscc.sagemakerModelPackage.SagemakerModelPackage.property.tagsInput"></a>

```go
func TagsInput() interface{}
```

- *Type:* interface{}

---

##### `TaskInput`<sup>Optional</sup> <a name="TaskInput" id="@cdktn/provider-awscc.sagemakerModelPackage.SagemakerModelPackage.property.taskInput"></a>

```go
func TaskInput() *string
```

- *Type:* *string

---

##### `ValidationSpecificationInput`<sup>Optional</sup> <a name="ValidationSpecificationInput" id="@cdktn/provider-awscc.sagemakerModelPackage.SagemakerModelPackage.property.validationSpecificationInput"></a>

```go
func ValidationSpecificationInput() interface{}
```

- *Type:* interface{}

---

##### `ApprovalDescription`<sup>Required</sup> <a name="ApprovalDescription" id="@cdktn/provider-awscc.sagemakerModelPackage.SagemakerModelPackage.property.approvalDescription"></a>

```go
func ApprovalDescription() *string
```

- *Type:* *string

---

##### `CertifyForMarketplace`<sup>Required</sup> <a name="CertifyForMarketplace" id="@cdktn/provider-awscc.sagemakerModelPackage.SagemakerModelPackage.property.certifyForMarketplace"></a>

```go
func CertifyForMarketplace() interface{}
```

- *Type:* interface{}

---

##### `ClientToken`<sup>Required</sup> <a name="ClientToken" id="@cdktn/provider-awscc.sagemakerModelPackage.SagemakerModelPackage.property.clientToken"></a>

```go
func ClientToken() *string
```

- *Type:* *string

---

##### `CustomerMetadataProperties`<sup>Required</sup> <a name="CustomerMetadataProperties" id="@cdktn/provider-awscc.sagemakerModelPackage.SagemakerModelPackage.property.customerMetadataProperties"></a>

```go
func CustomerMetadataProperties() *map[string]*string
```

- *Type:* *map[string]*string

---

##### `Domain`<sup>Required</sup> <a name="Domain" id="@cdktn/provider-awscc.sagemakerModelPackage.SagemakerModelPackage.property.domain"></a>

```go
func Domain() *string
```

- *Type:* *string

---

##### `ModelApprovalStatus`<sup>Required</sup> <a name="ModelApprovalStatus" id="@cdktn/provider-awscc.sagemakerModelPackage.SagemakerModelPackage.property.modelApprovalStatus"></a>

```go
func ModelApprovalStatus() *string
```

- *Type:* *string

---

##### `ModelPackageDescription`<sup>Required</sup> <a name="ModelPackageDescription" id="@cdktn/provider-awscc.sagemakerModelPackage.SagemakerModelPackage.property.modelPackageDescription"></a>

```go
func ModelPackageDescription() *string
```

- *Type:* *string

---

##### `ModelPackageGroupName`<sup>Required</sup> <a name="ModelPackageGroupName" id="@cdktn/provider-awscc.sagemakerModelPackage.SagemakerModelPackage.property.modelPackageGroupName"></a>

```go
func ModelPackageGroupName() *string
```

- *Type:* *string

---

##### `ModelPackageName`<sup>Required</sup> <a name="ModelPackageName" id="@cdktn/provider-awscc.sagemakerModelPackage.SagemakerModelPackage.property.modelPackageName"></a>

```go
func ModelPackageName() *string
```

- *Type:* *string

---

##### `ModelPackageVersion`<sup>Required</sup> <a name="ModelPackageVersion" id="@cdktn/provider-awscc.sagemakerModelPackage.SagemakerModelPackage.property.modelPackageVersion"></a>

```go
func ModelPackageVersion() *f64
```

- *Type:* *f64

---

##### `SamplePayloadUrl`<sup>Required</sup> <a name="SamplePayloadUrl" id="@cdktn/provider-awscc.sagemakerModelPackage.SagemakerModelPackage.property.samplePayloadUrl"></a>

```go
func SamplePayloadUrl() *string
```

- *Type:* *string

---

##### `SkipModelValidation`<sup>Required</sup> <a name="SkipModelValidation" id="@cdktn/provider-awscc.sagemakerModelPackage.SagemakerModelPackage.property.skipModelValidation"></a>

```go
func SkipModelValidation() *string
```

- *Type:* *string

---

##### `SourceUri`<sup>Required</sup> <a name="SourceUri" id="@cdktn/provider-awscc.sagemakerModelPackage.SagemakerModelPackage.property.sourceUri"></a>

```go
func SourceUri() *string
```

- *Type:* *string

---

##### `Task`<sup>Required</sup> <a name="Task" id="@cdktn/provider-awscc.sagemakerModelPackage.SagemakerModelPackage.property.task"></a>

```go
func Task() *string
```

- *Type:* *string

---

#### Constants <a name="Constants" id="Constants"></a>

| **Name** | **Type** | **Description** |
| --- | --- | --- |
| <code><a href="#@cdktn/provider-awscc.sagemakerModelPackage.SagemakerModelPackage.property.tfResourceType">TfResourceType</a></code> | <code>*string</code> | *No description.* |

---

##### `TfResourceType`<sup>Required</sup> <a name="TfResourceType" id="@cdktn/provider-awscc.sagemakerModelPackage.SagemakerModelPackage.property.tfResourceType"></a>

```go
func TfResourceType() *string
```

- *Type:* *string

---

## Structs <a name="Structs" id="Structs"></a>

### SagemakerModelPackageAdditionalInferenceSpecifications <a name="SagemakerModelPackageAdditionalInferenceSpecifications" id="@cdktn/provider-awscc.sagemakerModelPackage.SagemakerModelPackageAdditionalInferenceSpecifications"></a>

#### Initializer <a name="Initializer" id="@cdktn/provider-awscc.sagemakerModelPackage.SagemakerModelPackageAdditionalInferenceSpecifications.Initializer"></a>

```go
import "github.com/cdktn-io/cdktn-provider-awscc-go/sagemaker/v3/sagemakermodelpackage"

&sagemakermodelpackage.SagemakerModelPackageAdditionalInferenceSpecifications {
	Containers: interface{},
	Description: *string,
	Name: *string,
	SupportedContentTypes: *[]*string,
	SupportedRealtimeInferenceInstanceTypes: *[]*string,
	SupportedResponseMimeTypes: *[]*string,
	SupportedTransformInstanceTypes: *[]*string,
}
```

#### Properties <a name="Properties" id="Properties"></a>

| **Name** | **Type** | **Description** |
| --- | --- | --- |
| <code><a href="#@cdktn/provider-awscc.sagemakerModelPackage.SagemakerModelPackageAdditionalInferenceSpecifications.property.containers">Containers</a></code> | <code>interface{}</code> | The Amazon ECR registry path of the Docker image that contains the inference code. |
| <code><a href="#@cdktn/provider-awscc.sagemakerModelPackage.SagemakerModelPackageAdditionalInferenceSpecifications.property.description">Description</a></code> | <code>*string</code> | A description of the additional Inference specification. |
| <code><a href="#@cdktn/provider-awscc.sagemakerModelPackage.SagemakerModelPackageAdditionalInferenceSpecifications.property.name">Name</a></code> | <code>*string</code> | A unique name to identify the additional inference specification. |
| <code><a href="#@cdktn/provider-awscc.sagemakerModelPackage.SagemakerModelPackageAdditionalInferenceSpecifications.property.supportedContentTypes">SupportedContentTypes</a></code> | <code>*[]*string</code> | The supported MIME types for the input data. |
| <code><a href="#@cdktn/provider-awscc.sagemakerModelPackage.SagemakerModelPackageAdditionalInferenceSpecifications.property.supportedRealtimeInferenceInstanceTypes">SupportedRealtimeInferenceInstanceTypes</a></code> | <code>*[]*string</code> | A list of the instance types that are used to generate inferences in real-time. |
| <code><a href="#@cdktn/provider-awscc.sagemakerModelPackage.SagemakerModelPackageAdditionalInferenceSpecifications.property.supportedResponseMimeTypes">SupportedResponseMimeTypes</a></code> | <code>*[]*string</code> | The supported MIME types for the output data. |
| <code><a href="#@cdktn/provider-awscc.sagemakerModelPackage.SagemakerModelPackageAdditionalInferenceSpecifications.property.supportedTransformInstanceTypes">SupportedTransformInstanceTypes</a></code> | <code>*[]*string</code> | A list of the instance types on which a transformation job can be run or on which an endpoint can be deployed. |

---

##### `Containers`<sup>Optional</sup> <a name="Containers" id="@cdktn/provider-awscc.sagemakerModelPackage.SagemakerModelPackageAdditionalInferenceSpecifications.property.containers"></a>

```go
Containers interface{}
```

- *Type:* interface{}

The Amazon ECR registry path of the Docker image that contains the inference code.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/awscc/1.112.0/docs/resources/sagemaker_model_package#containers SagemakerModelPackage#containers}

---

##### `Description`<sup>Optional</sup> <a name="Description" id="@cdktn/provider-awscc.sagemakerModelPackage.SagemakerModelPackageAdditionalInferenceSpecifications.property.description"></a>

```go
Description *string
```

- *Type:* *string

A description of the additional Inference specification.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/awscc/1.112.0/docs/resources/sagemaker_model_package#description SagemakerModelPackage#description}

---

##### `Name`<sup>Optional</sup> <a name="Name" id="@cdktn/provider-awscc.sagemakerModelPackage.SagemakerModelPackageAdditionalInferenceSpecifications.property.name"></a>

```go
Name *string
```

- *Type:* *string

A unique name to identify the additional inference specification.

The name must be unique within the list of your additional inference specifications for a particular model package.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/awscc/1.112.0/docs/resources/sagemaker_model_package#name SagemakerModelPackage#name}

---

##### `SupportedContentTypes`<sup>Optional</sup> <a name="SupportedContentTypes" id="@cdktn/provider-awscc.sagemakerModelPackage.SagemakerModelPackageAdditionalInferenceSpecifications.property.supportedContentTypes"></a>

```go
SupportedContentTypes *[]*string
```

- *Type:* *[]*string

The supported MIME types for the input data.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/awscc/1.112.0/docs/resources/sagemaker_model_package#supported_content_types SagemakerModelPackage#supported_content_types}

---

##### `SupportedRealtimeInferenceInstanceTypes`<sup>Optional</sup> <a name="SupportedRealtimeInferenceInstanceTypes" id="@cdktn/provider-awscc.sagemakerModelPackage.SagemakerModelPackageAdditionalInferenceSpecifications.property.supportedRealtimeInferenceInstanceTypes"></a>

```go
SupportedRealtimeInferenceInstanceTypes *[]*string
```

- *Type:* *[]*string

A list of the instance types that are used to generate inferences in real-time.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/awscc/1.112.0/docs/resources/sagemaker_model_package#supported_realtime_inference_instance_types SagemakerModelPackage#supported_realtime_inference_instance_types}

---

##### `SupportedResponseMimeTypes`<sup>Optional</sup> <a name="SupportedResponseMimeTypes" id="@cdktn/provider-awscc.sagemakerModelPackage.SagemakerModelPackageAdditionalInferenceSpecifications.property.supportedResponseMimeTypes"></a>

```go
SupportedResponseMimeTypes *[]*string
```

- *Type:* *[]*string

The supported MIME types for the output data.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/awscc/1.112.0/docs/resources/sagemaker_model_package#supported_response_mime_types SagemakerModelPackage#supported_response_mime_types}

---

##### `SupportedTransformInstanceTypes`<sup>Optional</sup> <a name="SupportedTransformInstanceTypes" id="@cdktn/provider-awscc.sagemakerModelPackage.SagemakerModelPackageAdditionalInferenceSpecifications.property.supportedTransformInstanceTypes"></a>

```go
SupportedTransformInstanceTypes *[]*string
```

- *Type:* *[]*string

A list of the instance types on which a transformation job can be run or on which an endpoint can be deployed.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/awscc/1.112.0/docs/resources/sagemaker_model_package#supported_transform_instance_types SagemakerModelPackage#supported_transform_instance_types}

---

### SagemakerModelPackageAdditionalInferenceSpecificationsContainers <a name="SagemakerModelPackageAdditionalInferenceSpecificationsContainers" id="@cdktn/provider-awscc.sagemakerModelPackage.SagemakerModelPackageAdditionalInferenceSpecificationsContainers"></a>

#### Initializer <a name="Initializer" id="@cdktn/provider-awscc.sagemakerModelPackage.SagemakerModelPackageAdditionalInferenceSpecificationsContainers.Initializer"></a>

```go
import "github.com/cdktn-io/cdktn-provider-awscc-go/sagemaker/v3/sagemakermodelpackage"

&sagemakermodelpackage.SagemakerModelPackageAdditionalInferenceSpecificationsContainers {
	ContainerHostname: *string,
	Environment: *map[string]*string,
	Framework: *string,
	FrameworkVersion: *string,
	Image: *string,
	ImageDigest: *string,
	ModelDataSource: github.com/cdktn-io/cdktn-provider-awscc-go/sagemaker/v3.sagemakerModelPackage.SagemakerModelPackageAdditionalInferenceSpecificationsContainersModelDataSource,
	ModelDataUrl: *string,
	ModelInput: github.com/cdktn-io/cdktn-provider-awscc-go/sagemaker/v3.sagemakerModelPackage.SagemakerModelPackageAdditionalInferenceSpecificationsContainersModelInput,
	NearestModelName: *string,
}
```

#### Properties <a name="Properties" id="Properties"></a>

| **Name** | **Type** | **Description** |
| --- | --- | --- |
| <code><a href="#@cdktn/provider-awscc.sagemakerModelPackage.SagemakerModelPackageAdditionalInferenceSpecificationsContainers.property.containerHostname">ContainerHostname</a></code> | <code>*string</code> | The DNS host name for the Docker container. |
| <code><a href="#@cdktn/provider-awscc.sagemakerModelPackage.SagemakerModelPackageAdditionalInferenceSpecificationsContainers.property.environment">Environment</a></code> | <code>*map[string]*string</code> | Sets the environment variables in the Docker container. |
| <code><a href="#@cdktn/provider-awscc.sagemakerModelPackage.SagemakerModelPackageAdditionalInferenceSpecificationsContainers.property.framework">Framework</a></code> | <code>*string</code> | The machine learning framework of the model package container image. |
| <code><a href="#@cdktn/provider-awscc.sagemakerModelPackage.SagemakerModelPackageAdditionalInferenceSpecificationsContainers.property.frameworkVersion">FrameworkVersion</a></code> | <code>*string</code> | The framework version of the Model Package Container Image. |
| <code><a href="#@cdktn/provider-awscc.sagemakerModelPackage.SagemakerModelPackageAdditionalInferenceSpecificationsContainers.property.image">Image</a></code> | <code>*string</code> | The Amazon EC2 Container Registry (Amazon ECR) path where inference code is stored. |
| <code><a href="#@cdktn/provider-awscc.sagemakerModelPackage.SagemakerModelPackageAdditionalInferenceSpecificationsContainers.property.imageDigest">ImageDigest</a></code> | <code>*string</code> | An MD5 hash of the training algorithm that identifies the Docker image used for training. |
| <code><a href="#@cdktn/provider-awscc.sagemakerModelPackage.SagemakerModelPackageAdditionalInferenceSpecificationsContainers.property.modelDataSource">ModelDataSource</a></code> | <code><a href="#@cdktn/provider-awscc.sagemakerModelPackage.SagemakerModelPackageAdditionalInferenceSpecificationsContainersModelDataSource">SagemakerModelPackageAdditionalInferenceSpecificationsContainersModelDataSource</a></code> | Specifies the location of ML model data to deploy during endpoint creation. |
| <code><a href="#@cdktn/provider-awscc.sagemakerModelPackage.SagemakerModelPackageAdditionalInferenceSpecificationsContainers.property.modelDataUrl">ModelDataUrl</a></code> | <code>*string</code> | A structure with Model Input details. |
| <code><a href="#@cdktn/provider-awscc.sagemakerModelPackage.SagemakerModelPackageAdditionalInferenceSpecificationsContainers.property.modelInput">ModelInput</a></code> | <code><a href="#@cdktn/provider-awscc.sagemakerModelPackage.SagemakerModelPackageAdditionalInferenceSpecificationsContainersModelInput">SagemakerModelPackageAdditionalInferenceSpecificationsContainersModelInput</a></code> | Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/awscc/1.112.0/docs/resources/sagemaker_model_package#model_input SagemakerModelPackage#model_input}. |
| <code><a href="#@cdktn/provider-awscc.sagemakerModelPackage.SagemakerModelPackageAdditionalInferenceSpecificationsContainers.property.nearestModelName">NearestModelName</a></code> | <code>*string</code> | The name of a pre-trained machine learning benchmarked by Amazon SageMaker Inference Recommender model that matches your model. |

---

##### `ContainerHostname`<sup>Optional</sup> <a name="ContainerHostname" id="@cdktn/provider-awscc.sagemakerModelPackage.SagemakerModelPackageAdditionalInferenceSpecificationsContainers.property.containerHostname"></a>

```go
ContainerHostname *string
```

- *Type:* *string

The DNS host name for the Docker container.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/awscc/1.112.0/docs/resources/sagemaker_model_package#container_hostname SagemakerModelPackage#container_hostname}

---

##### `Environment`<sup>Optional</sup> <a name="Environment" id="@cdktn/provider-awscc.sagemakerModelPackage.SagemakerModelPackageAdditionalInferenceSpecificationsContainers.property.environment"></a>

```go
Environment *map[string]*string
```

- *Type:* *map[string]*string

Sets the environment variables in the Docker container.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/awscc/1.112.0/docs/resources/sagemaker_model_package#environment SagemakerModelPackage#environment}

---

##### `Framework`<sup>Optional</sup> <a name="Framework" id="@cdktn/provider-awscc.sagemakerModelPackage.SagemakerModelPackageAdditionalInferenceSpecificationsContainers.property.framework"></a>

```go
Framework *string
```

- *Type:* *string

The machine learning framework of the model package container image.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/awscc/1.112.0/docs/resources/sagemaker_model_package#framework SagemakerModelPackage#framework}

---

##### `FrameworkVersion`<sup>Optional</sup> <a name="FrameworkVersion" id="@cdktn/provider-awscc.sagemakerModelPackage.SagemakerModelPackageAdditionalInferenceSpecificationsContainers.property.frameworkVersion"></a>

```go
FrameworkVersion *string
```

- *Type:* *string

The framework version of the Model Package Container Image.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/awscc/1.112.0/docs/resources/sagemaker_model_package#framework_version SagemakerModelPackage#framework_version}

---

##### `Image`<sup>Optional</sup> <a name="Image" id="@cdktn/provider-awscc.sagemakerModelPackage.SagemakerModelPackageAdditionalInferenceSpecificationsContainers.property.image"></a>

```go
Image *string
```

- *Type:* *string

The Amazon EC2 Container Registry (Amazon ECR) path where inference code is stored.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/awscc/1.112.0/docs/resources/sagemaker_model_package#image SagemakerModelPackage#image}

---

##### `ImageDigest`<sup>Optional</sup> <a name="ImageDigest" id="@cdktn/provider-awscc.sagemakerModelPackage.SagemakerModelPackageAdditionalInferenceSpecificationsContainers.property.imageDigest"></a>

```go
ImageDigest *string
```

- *Type:* *string

An MD5 hash of the training algorithm that identifies the Docker image used for training.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/awscc/1.112.0/docs/resources/sagemaker_model_package#image_digest SagemakerModelPackage#image_digest}

---

##### `ModelDataSource`<sup>Optional</sup> <a name="ModelDataSource" id="@cdktn/provider-awscc.sagemakerModelPackage.SagemakerModelPackageAdditionalInferenceSpecificationsContainers.property.modelDataSource"></a>

```go
ModelDataSource SagemakerModelPackageAdditionalInferenceSpecificationsContainersModelDataSource
```

- *Type:* <a href="#@cdktn/provider-awscc.sagemakerModelPackage.SagemakerModelPackageAdditionalInferenceSpecificationsContainersModelDataSource">SagemakerModelPackageAdditionalInferenceSpecificationsContainersModelDataSource</a>

Specifies the location of ML model data to deploy during endpoint creation.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/awscc/1.112.0/docs/resources/sagemaker_model_package#model_data_source SagemakerModelPackage#model_data_source}

---

##### `ModelDataUrl`<sup>Optional</sup> <a name="ModelDataUrl" id="@cdktn/provider-awscc.sagemakerModelPackage.SagemakerModelPackageAdditionalInferenceSpecificationsContainers.property.modelDataUrl"></a>

```go
ModelDataUrl *string
```

- *Type:* *string

A structure with Model Input details.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/awscc/1.112.0/docs/resources/sagemaker_model_package#model_data_url SagemakerModelPackage#model_data_url}

---

##### `ModelInput`<sup>Optional</sup> <a name="ModelInput" id="@cdktn/provider-awscc.sagemakerModelPackage.SagemakerModelPackageAdditionalInferenceSpecificationsContainers.property.modelInput"></a>

```go
ModelInput SagemakerModelPackageAdditionalInferenceSpecificationsContainersModelInput
```

- *Type:* <a href="#@cdktn/provider-awscc.sagemakerModelPackage.SagemakerModelPackageAdditionalInferenceSpecificationsContainersModelInput">SagemakerModelPackageAdditionalInferenceSpecificationsContainersModelInput</a>

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/awscc/1.112.0/docs/resources/sagemaker_model_package#model_input SagemakerModelPackage#model_input}.

---

##### `NearestModelName`<sup>Optional</sup> <a name="NearestModelName" id="@cdktn/provider-awscc.sagemakerModelPackage.SagemakerModelPackageAdditionalInferenceSpecificationsContainers.property.nearestModelName"></a>

```go
NearestModelName *string
```

- *Type:* *string

The name of a pre-trained machine learning benchmarked by Amazon SageMaker Inference Recommender model that matches your model.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/awscc/1.112.0/docs/resources/sagemaker_model_package#nearest_model_name SagemakerModelPackage#nearest_model_name}

---

### SagemakerModelPackageAdditionalInferenceSpecificationsContainersModelDataSource <a name="SagemakerModelPackageAdditionalInferenceSpecificationsContainersModelDataSource" id="@cdktn/provider-awscc.sagemakerModelPackage.SagemakerModelPackageAdditionalInferenceSpecificationsContainersModelDataSource"></a>

#### Initializer <a name="Initializer" id="@cdktn/provider-awscc.sagemakerModelPackage.SagemakerModelPackageAdditionalInferenceSpecificationsContainersModelDataSource.Initializer"></a>

```go
import "github.com/cdktn-io/cdktn-provider-awscc-go/sagemaker/v3/sagemakermodelpackage"

&sagemakermodelpackage.SagemakerModelPackageAdditionalInferenceSpecificationsContainersModelDataSource {
	S3DataSource: github.com/cdktn-io/cdktn-provider-awscc-go/sagemaker/v3.sagemakerModelPackage.SagemakerModelPackageAdditionalInferenceSpecificationsContainersModelDataSourceS3DataSource,
}
```

#### Properties <a name="Properties" id="Properties"></a>

| **Name** | **Type** | **Description** |
| --- | --- | --- |
| <code><a href="#@cdktn/provider-awscc.sagemakerModelPackage.SagemakerModelPackageAdditionalInferenceSpecificationsContainersModelDataSource.property.s3DataSource">S3DataSource</a></code> | <code><a href="#@cdktn/provider-awscc.sagemakerModelPackage.SagemakerModelPackageAdditionalInferenceSpecificationsContainersModelDataSourceS3DataSource">SagemakerModelPackageAdditionalInferenceSpecificationsContainersModelDataSourceS3DataSource</a></code> | Specifies the S3 location of ML model data to deploy. |

---

##### `S3DataSource`<sup>Optional</sup> <a name="S3DataSource" id="@cdktn/provider-awscc.sagemakerModelPackage.SagemakerModelPackageAdditionalInferenceSpecificationsContainersModelDataSource.property.s3DataSource"></a>

```go
S3DataSource SagemakerModelPackageAdditionalInferenceSpecificationsContainersModelDataSourceS3DataSource
```

- *Type:* <a href="#@cdktn/provider-awscc.sagemakerModelPackage.SagemakerModelPackageAdditionalInferenceSpecificationsContainersModelDataSourceS3DataSource">SagemakerModelPackageAdditionalInferenceSpecificationsContainersModelDataSourceS3DataSource</a>

Specifies the S3 location of ML model data to deploy.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/awscc/1.112.0/docs/resources/sagemaker_model_package#s3_data_source SagemakerModelPackage#s3_data_source}

---

### SagemakerModelPackageAdditionalInferenceSpecificationsContainersModelDataSourceS3DataSource <a name="SagemakerModelPackageAdditionalInferenceSpecificationsContainersModelDataSourceS3DataSource" id="@cdktn/provider-awscc.sagemakerModelPackage.SagemakerModelPackageAdditionalInferenceSpecificationsContainersModelDataSourceS3DataSource"></a>

#### Initializer <a name="Initializer" id="@cdktn/provider-awscc.sagemakerModelPackage.SagemakerModelPackageAdditionalInferenceSpecificationsContainersModelDataSourceS3DataSource.Initializer"></a>

```go
import "github.com/cdktn-io/cdktn-provider-awscc-go/sagemaker/v3/sagemakermodelpackage"

&sagemakermodelpackage.SagemakerModelPackageAdditionalInferenceSpecificationsContainersModelDataSourceS3DataSource {
	CompressionType: *string,
	ModelAccessConfig: github.com/cdktn-io/cdktn-provider-awscc-go/sagemaker/v3.sagemakerModelPackage.SagemakerModelPackageAdditionalInferenceSpecificationsContainersModelDataSourceS3DataSourceModelAccessConfig,
	S3DataType: *string,
	S3Uri: *string,
}
```

#### Properties <a name="Properties" id="Properties"></a>

| **Name** | **Type** | **Description** |
| --- | --- | --- |
| <code><a href="#@cdktn/provider-awscc.sagemakerModelPackage.SagemakerModelPackageAdditionalInferenceSpecificationsContainersModelDataSourceS3DataSource.property.compressionType">CompressionType</a></code> | <code>*string</code> | Specifies how the ML model data is prepared. |
| <code><a href="#@cdktn/provider-awscc.sagemakerModelPackage.SagemakerModelPackageAdditionalInferenceSpecificationsContainersModelDataSourceS3DataSource.property.modelAccessConfig">ModelAccessConfig</a></code> | <code><a href="#@cdktn/provider-awscc.sagemakerModelPackage.SagemakerModelPackageAdditionalInferenceSpecificationsContainersModelDataSourceS3DataSourceModelAccessConfig">SagemakerModelPackageAdditionalInferenceSpecificationsContainersModelDataSourceS3DataSourceModelAccessConfig</a></code> | Specifies the access configuration file for the ML model. |
| <code><a href="#@cdktn/provider-awscc.sagemakerModelPackage.SagemakerModelPackageAdditionalInferenceSpecificationsContainersModelDataSourceS3DataSource.property.s3DataType">S3DataType</a></code> | <code>*string</code> | Specifies the type of ML model data to deploy. |
| <code><a href="#@cdktn/provider-awscc.sagemakerModelPackage.SagemakerModelPackageAdditionalInferenceSpecificationsContainersModelDataSourceS3DataSource.property.s3Uri">S3Uri</a></code> | <code>*string</code> | Specifies the S3 path of ML model data to deploy. |

---

##### `CompressionType`<sup>Optional</sup> <a name="CompressionType" id="@cdktn/provider-awscc.sagemakerModelPackage.SagemakerModelPackageAdditionalInferenceSpecificationsContainersModelDataSourceS3DataSource.property.compressionType"></a>

```go
CompressionType *string
```

- *Type:* *string

Specifies how the ML model data is prepared.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/awscc/1.112.0/docs/resources/sagemaker_model_package#compression_type SagemakerModelPackage#compression_type}

---

##### `ModelAccessConfig`<sup>Optional</sup> <a name="ModelAccessConfig" id="@cdktn/provider-awscc.sagemakerModelPackage.SagemakerModelPackageAdditionalInferenceSpecificationsContainersModelDataSourceS3DataSource.property.modelAccessConfig"></a>

```go
ModelAccessConfig SagemakerModelPackageAdditionalInferenceSpecificationsContainersModelDataSourceS3DataSourceModelAccessConfig
```

- *Type:* <a href="#@cdktn/provider-awscc.sagemakerModelPackage.SagemakerModelPackageAdditionalInferenceSpecificationsContainersModelDataSourceS3DataSourceModelAccessConfig">SagemakerModelPackageAdditionalInferenceSpecificationsContainersModelDataSourceS3DataSourceModelAccessConfig</a>

Specifies the access configuration file for the ML model.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/awscc/1.112.0/docs/resources/sagemaker_model_package#model_access_config SagemakerModelPackage#model_access_config}

---

##### `S3DataType`<sup>Optional</sup> <a name="S3DataType" id="@cdktn/provider-awscc.sagemakerModelPackage.SagemakerModelPackageAdditionalInferenceSpecificationsContainersModelDataSourceS3DataSource.property.s3DataType"></a>

```go
S3DataType *string
```

- *Type:* *string

Specifies the type of ML model data to deploy.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/awscc/1.112.0/docs/resources/sagemaker_model_package#s3_data_type SagemakerModelPackage#s3_data_type}

---

##### `S3Uri`<sup>Optional</sup> <a name="S3Uri" id="@cdktn/provider-awscc.sagemakerModelPackage.SagemakerModelPackageAdditionalInferenceSpecificationsContainersModelDataSourceS3DataSource.property.s3Uri"></a>

```go
S3Uri *string
```

- *Type:* *string

Specifies the S3 path of ML model data to deploy.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/awscc/1.112.0/docs/resources/sagemaker_model_package#s3_uri SagemakerModelPackage#s3_uri}

---

### SagemakerModelPackageAdditionalInferenceSpecificationsContainersModelDataSourceS3DataSourceModelAccessConfig <a name="SagemakerModelPackageAdditionalInferenceSpecificationsContainersModelDataSourceS3DataSourceModelAccessConfig" id="@cdktn/provider-awscc.sagemakerModelPackage.SagemakerModelPackageAdditionalInferenceSpecificationsContainersModelDataSourceS3DataSourceModelAccessConfig"></a>

#### Initializer <a name="Initializer" id="@cdktn/provider-awscc.sagemakerModelPackage.SagemakerModelPackageAdditionalInferenceSpecificationsContainersModelDataSourceS3DataSourceModelAccessConfig.Initializer"></a>

```go
import "github.com/cdktn-io/cdktn-provider-awscc-go/sagemaker/v3/sagemakermodelpackage"

&sagemakermodelpackage.SagemakerModelPackageAdditionalInferenceSpecificationsContainersModelDataSourceS3DataSourceModelAccessConfig {
	AcceptEula: interface{},
}
```

#### Properties <a name="Properties" id="Properties"></a>

| **Name** | **Type** | **Description** |
| --- | --- | --- |
| <code><a href="#@cdktn/provider-awscc.sagemakerModelPackage.SagemakerModelPackageAdditionalInferenceSpecificationsContainersModelDataSourceS3DataSourceModelAccessConfig.property.acceptEula">AcceptEula</a></code> | <code>interface{}</code> | Specifies agreement to the model end-user license agreement (EULA). |

---

##### `AcceptEula`<sup>Optional</sup> <a name="AcceptEula" id="@cdktn/provider-awscc.sagemakerModelPackage.SagemakerModelPackageAdditionalInferenceSpecificationsContainersModelDataSourceS3DataSourceModelAccessConfig.property.acceptEula"></a>

```go
AcceptEula interface{}
```

- *Type:* interface{}

Specifies agreement to the model end-user license agreement (EULA).

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/awscc/1.112.0/docs/resources/sagemaker_model_package#accept_eula SagemakerModelPackage#accept_eula}

---

### SagemakerModelPackageAdditionalInferenceSpecificationsContainersModelInput <a name="SagemakerModelPackageAdditionalInferenceSpecificationsContainersModelInput" id="@cdktn/provider-awscc.sagemakerModelPackage.SagemakerModelPackageAdditionalInferenceSpecificationsContainersModelInput"></a>

#### Initializer <a name="Initializer" id="@cdktn/provider-awscc.sagemakerModelPackage.SagemakerModelPackageAdditionalInferenceSpecificationsContainersModelInput.Initializer"></a>

```go
import "github.com/cdktn-io/cdktn-provider-awscc-go/sagemaker/v3/sagemakermodelpackage"

&sagemakermodelpackage.SagemakerModelPackageAdditionalInferenceSpecificationsContainersModelInput {
	DataInputConfig: *string,
}
```

#### Properties <a name="Properties" id="Properties"></a>

| **Name** | **Type** | **Description** |
| --- | --- | --- |
| <code><a href="#@cdktn/provider-awscc.sagemakerModelPackage.SagemakerModelPackageAdditionalInferenceSpecificationsContainersModelInput.property.dataInputConfig">DataInputConfig</a></code> | <code>*string</code> | The input configuration object for the model. |

---

##### `DataInputConfig`<sup>Optional</sup> <a name="DataInputConfig" id="@cdktn/provider-awscc.sagemakerModelPackage.SagemakerModelPackageAdditionalInferenceSpecificationsContainersModelInput.property.dataInputConfig"></a>

```go
DataInputConfig *string
```

- *Type:* *string

The input configuration object for the model.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/awscc/1.112.0/docs/resources/sagemaker_model_package#data_input_config SagemakerModelPackage#data_input_config}

---

### SagemakerModelPackageAdditionalInferenceSpecificationsToAdd <a name="SagemakerModelPackageAdditionalInferenceSpecificationsToAdd" id="@cdktn/provider-awscc.sagemakerModelPackage.SagemakerModelPackageAdditionalInferenceSpecificationsToAdd"></a>

#### Initializer <a name="Initializer" id="@cdktn/provider-awscc.sagemakerModelPackage.SagemakerModelPackageAdditionalInferenceSpecificationsToAdd.Initializer"></a>

```go
import "github.com/cdktn-io/cdktn-provider-awscc-go/sagemaker/v3/sagemakermodelpackage"

&sagemakermodelpackage.SagemakerModelPackageAdditionalInferenceSpecificationsToAdd {
	Containers: interface{},
	Description: *string,
	Name: *string,
	SupportedContentTypes: *[]*string,
	SupportedRealtimeInferenceInstanceTypes: *[]*string,
	SupportedResponseMimeTypes: *[]*string,
	SupportedTransformInstanceTypes: *[]*string,
}
```

#### Properties <a name="Properties" id="Properties"></a>

| **Name** | **Type** | **Description** |
| --- | --- | --- |
| <code><a href="#@cdktn/provider-awscc.sagemakerModelPackage.SagemakerModelPackageAdditionalInferenceSpecificationsToAdd.property.containers">Containers</a></code> | <code>interface{}</code> | The Amazon ECR registry path of the Docker image that contains the inference code. |
| <code><a href="#@cdktn/provider-awscc.sagemakerModelPackage.SagemakerModelPackageAdditionalInferenceSpecificationsToAdd.property.description">Description</a></code> | <code>*string</code> | A description of the additional Inference specification. |
| <code><a href="#@cdktn/provider-awscc.sagemakerModelPackage.SagemakerModelPackageAdditionalInferenceSpecificationsToAdd.property.name">Name</a></code> | <code>*string</code> | A unique name to identify the additional inference specification. |
| <code><a href="#@cdktn/provider-awscc.sagemakerModelPackage.SagemakerModelPackageAdditionalInferenceSpecificationsToAdd.property.supportedContentTypes">SupportedContentTypes</a></code> | <code>*[]*string</code> | The supported MIME types for the input data. |
| <code><a href="#@cdktn/provider-awscc.sagemakerModelPackage.SagemakerModelPackageAdditionalInferenceSpecificationsToAdd.property.supportedRealtimeInferenceInstanceTypes">SupportedRealtimeInferenceInstanceTypes</a></code> | <code>*[]*string</code> | A list of the instance types that are used to generate inferences in real-time. |
| <code><a href="#@cdktn/provider-awscc.sagemakerModelPackage.SagemakerModelPackageAdditionalInferenceSpecificationsToAdd.property.supportedResponseMimeTypes">SupportedResponseMimeTypes</a></code> | <code>*[]*string</code> | The supported MIME types for the output data. |
| <code><a href="#@cdktn/provider-awscc.sagemakerModelPackage.SagemakerModelPackageAdditionalInferenceSpecificationsToAdd.property.supportedTransformInstanceTypes">SupportedTransformInstanceTypes</a></code> | <code>*[]*string</code> | A list of the instance types on which a transformation job can be run or on which an endpoint can be deployed. |

---

##### `Containers`<sup>Optional</sup> <a name="Containers" id="@cdktn/provider-awscc.sagemakerModelPackage.SagemakerModelPackageAdditionalInferenceSpecificationsToAdd.property.containers"></a>

```go
Containers interface{}
```

- *Type:* interface{}

The Amazon ECR registry path of the Docker image that contains the inference code.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/awscc/1.112.0/docs/resources/sagemaker_model_package#containers SagemakerModelPackage#containers}

---

##### `Description`<sup>Optional</sup> <a name="Description" id="@cdktn/provider-awscc.sagemakerModelPackage.SagemakerModelPackageAdditionalInferenceSpecificationsToAdd.property.description"></a>

```go
Description *string
```

- *Type:* *string

A description of the additional Inference specification.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/awscc/1.112.0/docs/resources/sagemaker_model_package#description SagemakerModelPackage#description}

---

##### `Name`<sup>Optional</sup> <a name="Name" id="@cdktn/provider-awscc.sagemakerModelPackage.SagemakerModelPackageAdditionalInferenceSpecificationsToAdd.property.name"></a>

```go
Name *string
```

- *Type:* *string

A unique name to identify the additional inference specification.

The name must be unique within the list of your additional inference specifications for a particular model package.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/awscc/1.112.0/docs/resources/sagemaker_model_package#name SagemakerModelPackage#name}

---

##### `SupportedContentTypes`<sup>Optional</sup> <a name="SupportedContentTypes" id="@cdktn/provider-awscc.sagemakerModelPackage.SagemakerModelPackageAdditionalInferenceSpecificationsToAdd.property.supportedContentTypes"></a>

```go
SupportedContentTypes *[]*string
```

- *Type:* *[]*string

The supported MIME types for the input data.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/awscc/1.112.0/docs/resources/sagemaker_model_package#supported_content_types SagemakerModelPackage#supported_content_types}

---

##### `SupportedRealtimeInferenceInstanceTypes`<sup>Optional</sup> <a name="SupportedRealtimeInferenceInstanceTypes" id="@cdktn/provider-awscc.sagemakerModelPackage.SagemakerModelPackageAdditionalInferenceSpecificationsToAdd.property.supportedRealtimeInferenceInstanceTypes"></a>

```go
SupportedRealtimeInferenceInstanceTypes *[]*string
```

- *Type:* *[]*string

A list of the instance types that are used to generate inferences in real-time.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/awscc/1.112.0/docs/resources/sagemaker_model_package#supported_realtime_inference_instance_types SagemakerModelPackage#supported_realtime_inference_instance_types}

---

##### `SupportedResponseMimeTypes`<sup>Optional</sup> <a name="SupportedResponseMimeTypes" id="@cdktn/provider-awscc.sagemakerModelPackage.SagemakerModelPackageAdditionalInferenceSpecificationsToAdd.property.supportedResponseMimeTypes"></a>

```go
SupportedResponseMimeTypes *[]*string
```

- *Type:* *[]*string

The supported MIME types for the output data.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/awscc/1.112.0/docs/resources/sagemaker_model_package#supported_response_mime_types SagemakerModelPackage#supported_response_mime_types}

---

##### `SupportedTransformInstanceTypes`<sup>Optional</sup> <a name="SupportedTransformInstanceTypes" id="@cdktn/provider-awscc.sagemakerModelPackage.SagemakerModelPackageAdditionalInferenceSpecificationsToAdd.property.supportedTransformInstanceTypes"></a>

```go
SupportedTransformInstanceTypes *[]*string
```

- *Type:* *[]*string

A list of the instance types on which a transformation job can be run or on which an endpoint can be deployed.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/awscc/1.112.0/docs/resources/sagemaker_model_package#supported_transform_instance_types SagemakerModelPackage#supported_transform_instance_types}

---

### SagemakerModelPackageAdditionalInferenceSpecificationsToAddContainers <a name="SagemakerModelPackageAdditionalInferenceSpecificationsToAddContainers" id="@cdktn/provider-awscc.sagemakerModelPackage.SagemakerModelPackageAdditionalInferenceSpecificationsToAddContainers"></a>

#### Initializer <a name="Initializer" id="@cdktn/provider-awscc.sagemakerModelPackage.SagemakerModelPackageAdditionalInferenceSpecificationsToAddContainers.Initializer"></a>

```go
import "github.com/cdktn-io/cdktn-provider-awscc-go/sagemaker/v3/sagemakermodelpackage"

&sagemakermodelpackage.SagemakerModelPackageAdditionalInferenceSpecificationsToAddContainers {
	ContainerHostname: *string,
	Environment: *map[string]*string,
	Framework: *string,
	FrameworkVersion: *string,
	Image: *string,
	ImageDigest: *string,
	ModelDataSource: github.com/cdktn-io/cdktn-provider-awscc-go/sagemaker/v3.sagemakerModelPackage.SagemakerModelPackageAdditionalInferenceSpecificationsToAddContainersModelDataSource,
	ModelDataUrl: *string,
	ModelInput: github.com/cdktn-io/cdktn-provider-awscc-go/sagemaker/v3.sagemakerModelPackage.SagemakerModelPackageAdditionalInferenceSpecificationsToAddContainersModelInput,
	NearestModelName: *string,
}
```

#### Properties <a name="Properties" id="Properties"></a>

| **Name** | **Type** | **Description** |
| --- | --- | --- |
| <code><a href="#@cdktn/provider-awscc.sagemakerModelPackage.SagemakerModelPackageAdditionalInferenceSpecificationsToAddContainers.property.containerHostname">ContainerHostname</a></code> | <code>*string</code> | The DNS host name for the Docker container. |
| <code><a href="#@cdktn/provider-awscc.sagemakerModelPackage.SagemakerModelPackageAdditionalInferenceSpecificationsToAddContainers.property.environment">Environment</a></code> | <code>*map[string]*string</code> | Sets the environment variables in the Docker container. |
| <code><a href="#@cdktn/provider-awscc.sagemakerModelPackage.SagemakerModelPackageAdditionalInferenceSpecificationsToAddContainers.property.framework">Framework</a></code> | <code>*string</code> | The machine learning framework of the model package container image. |
| <code><a href="#@cdktn/provider-awscc.sagemakerModelPackage.SagemakerModelPackageAdditionalInferenceSpecificationsToAddContainers.property.frameworkVersion">FrameworkVersion</a></code> | <code>*string</code> | The framework version of the Model Package Container Image. |
| <code><a href="#@cdktn/provider-awscc.sagemakerModelPackage.SagemakerModelPackageAdditionalInferenceSpecificationsToAddContainers.property.image">Image</a></code> | <code>*string</code> | The Amazon EC2 Container Registry (Amazon ECR) path where inference code is stored. |
| <code><a href="#@cdktn/provider-awscc.sagemakerModelPackage.SagemakerModelPackageAdditionalInferenceSpecificationsToAddContainers.property.imageDigest">ImageDigest</a></code> | <code>*string</code> | An MD5 hash of the training algorithm that identifies the Docker image used for training. |
| <code><a href="#@cdktn/provider-awscc.sagemakerModelPackage.SagemakerModelPackageAdditionalInferenceSpecificationsToAddContainers.property.modelDataSource">ModelDataSource</a></code> | <code><a href="#@cdktn/provider-awscc.sagemakerModelPackage.SagemakerModelPackageAdditionalInferenceSpecificationsToAddContainersModelDataSource">SagemakerModelPackageAdditionalInferenceSpecificationsToAddContainersModelDataSource</a></code> | Specifies the location of ML model data to deploy during endpoint creation. |
| <code><a href="#@cdktn/provider-awscc.sagemakerModelPackage.SagemakerModelPackageAdditionalInferenceSpecificationsToAddContainers.property.modelDataUrl">ModelDataUrl</a></code> | <code>*string</code> | A structure with Model Input details. |
| <code><a href="#@cdktn/provider-awscc.sagemakerModelPackage.SagemakerModelPackageAdditionalInferenceSpecificationsToAddContainers.property.modelInput">ModelInput</a></code> | <code><a href="#@cdktn/provider-awscc.sagemakerModelPackage.SagemakerModelPackageAdditionalInferenceSpecificationsToAddContainersModelInput">SagemakerModelPackageAdditionalInferenceSpecificationsToAddContainersModelInput</a></code> | Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/awscc/1.112.0/docs/resources/sagemaker_model_package#model_input SagemakerModelPackage#model_input}. |
| <code><a href="#@cdktn/provider-awscc.sagemakerModelPackage.SagemakerModelPackageAdditionalInferenceSpecificationsToAddContainers.property.nearestModelName">NearestModelName</a></code> | <code>*string</code> | The name of a pre-trained machine learning benchmarked by Amazon SageMaker Inference Recommender model that matches your model. |

---

##### `ContainerHostname`<sup>Optional</sup> <a name="ContainerHostname" id="@cdktn/provider-awscc.sagemakerModelPackage.SagemakerModelPackageAdditionalInferenceSpecificationsToAddContainers.property.containerHostname"></a>

```go
ContainerHostname *string
```

- *Type:* *string

The DNS host name for the Docker container.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/awscc/1.112.0/docs/resources/sagemaker_model_package#container_hostname SagemakerModelPackage#container_hostname}

---

##### `Environment`<sup>Optional</sup> <a name="Environment" id="@cdktn/provider-awscc.sagemakerModelPackage.SagemakerModelPackageAdditionalInferenceSpecificationsToAddContainers.property.environment"></a>

```go
Environment *map[string]*string
```

- *Type:* *map[string]*string

Sets the environment variables in the Docker container.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/awscc/1.112.0/docs/resources/sagemaker_model_package#environment SagemakerModelPackage#environment}

---

##### `Framework`<sup>Optional</sup> <a name="Framework" id="@cdktn/provider-awscc.sagemakerModelPackage.SagemakerModelPackageAdditionalInferenceSpecificationsToAddContainers.property.framework"></a>

```go
Framework *string
```

- *Type:* *string

The machine learning framework of the model package container image.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/awscc/1.112.0/docs/resources/sagemaker_model_package#framework SagemakerModelPackage#framework}

---

##### `FrameworkVersion`<sup>Optional</sup> <a name="FrameworkVersion" id="@cdktn/provider-awscc.sagemakerModelPackage.SagemakerModelPackageAdditionalInferenceSpecificationsToAddContainers.property.frameworkVersion"></a>

```go
FrameworkVersion *string
```

- *Type:* *string

The framework version of the Model Package Container Image.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/awscc/1.112.0/docs/resources/sagemaker_model_package#framework_version SagemakerModelPackage#framework_version}

---

##### `Image`<sup>Optional</sup> <a name="Image" id="@cdktn/provider-awscc.sagemakerModelPackage.SagemakerModelPackageAdditionalInferenceSpecificationsToAddContainers.property.image"></a>

```go
Image *string
```

- *Type:* *string

The Amazon EC2 Container Registry (Amazon ECR) path where inference code is stored.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/awscc/1.112.0/docs/resources/sagemaker_model_package#image SagemakerModelPackage#image}

---

##### `ImageDigest`<sup>Optional</sup> <a name="ImageDigest" id="@cdktn/provider-awscc.sagemakerModelPackage.SagemakerModelPackageAdditionalInferenceSpecificationsToAddContainers.property.imageDigest"></a>

```go
ImageDigest *string
```

- *Type:* *string

An MD5 hash of the training algorithm that identifies the Docker image used for training.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/awscc/1.112.0/docs/resources/sagemaker_model_package#image_digest SagemakerModelPackage#image_digest}

---

##### `ModelDataSource`<sup>Optional</sup> <a name="ModelDataSource" id="@cdktn/provider-awscc.sagemakerModelPackage.SagemakerModelPackageAdditionalInferenceSpecificationsToAddContainers.property.modelDataSource"></a>

```go
ModelDataSource SagemakerModelPackageAdditionalInferenceSpecificationsToAddContainersModelDataSource
```

- *Type:* <a href="#@cdktn/provider-awscc.sagemakerModelPackage.SagemakerModelPackageAdditionalInferenceSpecificationsToAddContainersModelDataSource">SagemakerModelPackageAdditionalInferenceSpecificationsToAddContainersModelDataSource</a>

Specifies the location of ML model data to deploy during endpoint creation.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/awscc/1.112.0/docs/resources/sagemaker_model_package#model_data_source SagemakerModelPackage#model_data_source}

---

##### `ModelDataUrl`<sup>Optional</sup> <a name="ModelDataUrl" id="@cdktn/provider-awscc.sagemakerModelPackage.SagemakerModelPackageAdditionalInferenceSpecificationsToAddContainers.property.modelDataUrl"></a>

```go
ModelDataUrl *string
```

- *Type:* *string

A structure with Model Input details.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/awscc/1.112.0/docs/resources/sagemaker_model_package#model_data_url SagemakerModelPackage#model_data_url}

---

##### `ModelInput`<sup>Optional</sup> <a name="ModelInput" id="@cdktn/provider-awscc.sagemakerModelPackage.SagemakerModelPackageAdditionalInferenceSpecificationsToAddContainers.property.modelInput"></a>

```go
ModelInput SagemakerModelPackageAdditionalInferenceSpecificationsToAddContainersModelInput
```

- *Type:* <a href="#@cdktn/provider-awscc.sagemakerModelPackage.SagemakerModelPackageAdditionalInferenceSpecificationsToAddContainersModelInput">SagemakerModelPackageAdditionalInferenceSpecificationsToAddContainersModelInput</a>

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/awscc/1.112.0/docs/resources/sagemaker_model_package#model_input SagemakerModelPackage#model_input}.

---

##### `NearestModelName`<sup>Optional</sup> <a name="NearestModelName" id="@cdktn/provider-awscc.sagemakerModelPackage.SagemakerModelPackageAdditionalInferenceSpecificationsToAddContainers.property.nearestModelName"></a>

```go
NearestModelName *string
```

- *Type:* *string

The name of a pre-trained machine learning benchmarked by Amazon SageMaker Inference Recommender model that matches your model.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/awscc/1.112.0/docs/resources/sagemaker_model_package#nearest_model_name SagemakerModelPackage#nearest_model_name}

---

### SagemakerModelPackageAdditionalInferenceSpecificationsToAddContainersModelDataSource <a name="SagemakerModelPackageAdditionalInferenceSpecificationsToAddContainersModelDataSource" id="@cdktn/provider-awscc.sagemakerModelPackage.SagemakerModelPackageAdditionalInferenceSpecificationsToAddContainersModelDataSource"></a>

#### Initializer <a name="Initializer" id="@cdktn/provider-awscc.sagemakerModelPackage.SagemakerModelPackageAdditionalInferenceSpecificationsToAddContainersModelDataSource.Initializer"></a>

```go
import "github.com/cdktn-io/cdktn-provider-awscc-go/sagemaker/v3/sagemakermodelpackage"

&sagemakermodelpackage.SagemakerModelPackageAdditionalInferenceSpecificationsToAddContainersModelDataSource {
	S3DataSource: github.com/cdktn-io/cdktn-provider-awscc-go/sagemaker/v3.sagemakerModelPackage.SagemakerModelPackageAdditionalInferenceSpecificationsToAddContainersModelDataSourceS3DataSource,
}
```

#### Properties <a name="Properties" id="Properties"></a>

| **Name** | **Type** | **Description** |
| --- | --- | --- |
| <code><a href="#@cdktn/provider-awscc.sagemakerModelPackage.SagemakerModelPackageAdditionalInferenceSpecificationsToAddContainersModelDataSource.property.s3DataSource">S3DataSource</a></code> | <code><a href="#@cdktn/provider-awscc.sagemakerModelPackage.SagemakerModelPackageAdditionalInferenceSpecificationsToAddContainersModelDataSourceS3DataSource">SagemakerModelPackageAdditionalInferenceSpecificationsToAddContainersModelDataSourceS3DataSource</a></code> | Specifies the S3 location of ML model data to deploy. |

---

##### `S3DataSource`<sup>Optional</sup> <a name="S3DataSource" id="@cdktn/provider-awscc.sagemakerModelPackage.SagemakerModelPackageAdditionalInferenceSpecificationsToAddContainersModelDataSource.property.s3DataSource"></a>

```go
S3DataSource SagemakerModelPackageAdditionalInferenceSpecificationsToAddContainersModelDataSourceS3DataSource
```

- *Type:* <a href="#@cdktn/provider-awscc.sagemakerModelPackage.SagemakerModelPackageAdditionalInferenceSpecificationsToAddContainersModelDataSourceS3DataSource">SagemakerModelPackageAdditionalInferenceSpecificationsToAddContainersModelDataSourceS3DataSource</a>

Specifies the S3 location of ML model data to deploy.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/awscc/1.112.0/docs/resources/sagemaker_model_package#s3_data_source SagemakerModelPackage#s3_data_source}

---

### SagemakerModelPackageAdditionalInferenceSpecificationsToAddContainersModelDataSourceS3DataSource <a name="SagemakerModelPackageAdditionalInferenceSpecificationsToAddContainersModelDataSourceS3DataSource" id="@cdktn/provider-awscc.sagemakerModelPackage.SagemakerModelPackageAdditionalInferenceSpecificationsToAddContainersModelDataSourceS3DataSource"></a>

#### Initializer <a name="Initializer" id="@cdktn/provider-awscc.sagemakerModelPackage.SagemakerModelPackageAdditionalInferenceSpecificationsToAddContainersModelDataSourceS3DataSource.Initializer"></a>

```go
import "github.com/cdktn-io/cdktn-provider-awscc-go/sagemaker/v3/sagemakermodelpackage"

&sagemakermodelpackage.SagemakerModelPackageAdditionalInferenceSpecificationsToAddContainersModelDataSourceS3DataSource {
	CompressionType: *string,
	ModelAccessConfig: github.com/cdktn-io/cdktn-provider-awscc-go/sagemaker/v3.sagemakerModelPackage.SagemakerModelPackageAdditionalInferenceSpecificationsToAddContainersModelDataSourceS3DataSourceModelAccessConfig,
	S3DataType: *string,
	S3Uri: *string,
}
```

#### Properties <a name="Properties" id="Properties"></a>

| **Name** | **Type** | **Description** |
| --- | --- | --- |
| <code><a href="#@cdktn/provider-awscc.sagemakerModelPackage.SagemakerModelPackageAdditionalInferenceSpecificationsToAddContainersModelDataSourceS3DataSource.property.compressionType">CompressionType</a></code> | <code>*string</code> | Specifies how the ML model data is prepared. |
| <code><a href="#@cdktn/provider-awscc.sagemakerModelPackage.SagemakerModelPackageAdditionalInferenceSpecificationsToAddContainersModelDataSourceS3DataSource.property.modelAccessConfig">ModelAccessConfig</a></code> | <code><a href="#@cdktn/provider-awscc.sagemakerModelPackage.SagemakerModelPackageAdditionalInferenceSpecificationsToAddContainersModelDataSourceS3DataSourceModelAccessConfig">SagemakerModelPackageAdditionalInferenceSpecificationsToAddContainersModelDataSourceS3DataSourceModelAccessConfig</a></code> | Specifies the access configuration file for the ML model. |
| <code><a href="#@cdktn/provider-awscc.sagemakerModelPackage.SagemakerModelPackageAdditionalInferenceSpecificationsToAddContainersModelDataSourceS3DataSource.property.s3DataType">S3DataType</a></code> | <code>*string</code> | Specifies the type of ML model data to deploy. |
| <code><a href="#@cdktn/provider-awscc.sagemakerModelPackage.SagemakerModelPackageAdditionalInferenceSpecificationsToAddContainersModelDataSourceS3DataSource.property.s3Uri">S3Uri</a></code> | <code>*string</code> | Specifies the S3 path of ML model data to deploy. |

---

##### `CompressionType`<sup>Optional</sup> <a name="CompressionType" id="@cdktn/provider-awscc.sagemakerModelPackage.SagemakerModelPackageAdditionalInferenceSpecificationsToAddContainersModelDataSourceS3DataSource.property.compressionType"></a>

```go
CompressionType *string
```

- *Type:* *string

Specifies how the ML model data is prepared.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/awscc/1.112.0/docs/resources/sagemaker_model_package#compression_type SagemakerModelPackage#compression_type}

---

##### `ModelAccessConfig`<sup>Optional</sup> <a name="ModelAccessConfig" id="@cdktn/provider-awscc.sagemakerModelPackage.SagemakerModelPackageAdditionalInferenceSpecificationsToAddContainersModelDataSourceS3DataSource.property.modelAccessConfig"></a>

```go
ModelAccessConfig SagemakerModelPackageAdditionalInferenceSpecificationsToAddContainersModelDataSourceS3DataSourceModelAccessConfig
```

- *Type:* <a href="#@cdktn/provider-awscc.sagemakerModelPackage.SagemakerModelPackageAdditionalInferenceSpecificationsToAddContainersModelDataSourceS3DataSourceModelAccessConfig">SagemakerModelPackageAdditionalInferenceSpecificationsToAddContainersModelDataSourceS3DataSourceModelAccessConfig</a>

Specifies the access configuration file for the ML model.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/awscc/1.112.0/docs/resources/sagemaker_model_package#model_access_config SagemakerModelPackage#model_access_config}

---

##### `S3DataType`<sup>Optional</sup> <a name="S3DataType" id="@cdktn/provider-awscc.sagemakerModelPackage.SagemakerModelPackageAdditionalInferenceSpecificationsToAddContainersModelDataSourceS3DataSource.property.s3DataType"></a>

```go
S3DataType *string
```

- *Type:* *string

Specifies the type of ML model data to deploy.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/awscc/1.112.0/docs/resources/sagemaker_model_package#s3_data_type SagemakerModelPackage#s3_data_type}

---

##### `S3Uri`<sup>Optional</sup> <a name="S3Uri" id="@cdktn/provider-awscc.sagemakerModelPackage.SagemakerModelPackageAdditionalInferenceSpecificationsToAddContainersModelDataSourceS3DataSource.property.s3Uri"></a>

```go
S3Uri *string
```

- *Type:* *string

Specifies the S3 path of ML model data to deploy.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/awscc/1.112.0/docs/resources/sagemaker_model_package#s3_uri SagemakerModelPackage#s3_uri}

---

### SagemakerModelPackageAdditionalInferenceSpecificationsToAddContainersModelDataSourceS3DataSourceModelAccessConfig <a name="SagemakerModelPackageAdditionalInferenceSpecificationsToAddContainersModelDataSourceS3DataSourceModelAccessConfig" id="@cdktn/provider-awscc.sagemakerModelPackage.SagemakerModelPackageAdditionalInferenceSpecificationsToAddContainersModelDataSourceS3DataSourceModelAccessConfig"></a>

#### Initializer <a name="Initializer" id="@cdktn/provider-awscc.sagemakerModelPackage.SagemakerModelPackageAdditionalInferenceSpecificationsToAddContainersModelDataSourceS3DataSourceModelAccessConfig.Initializer"></a>

```go
import "github.com/cdktn-io/cdktn-provider-awscc-go/sagemaker/v3/sagemakermodelpackage"

&sagemakermodelpackage.SagemakerModelPackageAdditionalInferenceSpecificationsToAddContainersModelDataSourceS3DataSourceModelAccessConfig {
	AcceptEula: interface{},
}
```

#### Properties <a name="Properties" id="Properties"></a>

| **Name** | **Type** | **Description** |
| --- | --- | --- |
| <code><a href="#@cdktn/provider-awscc.sagemakerModelPackage.SagemakerModelPackageAdditionalInferenceSpecificationsToAddContainersModelDataSourceS3DataSourceModelAccessConfig.property.acceptEula">AcceptEula</a></code> | <code>interface{}</code> | Specifies agreement to the model end-user license agreement (EULA). |

---

##### `AcceptEula`<sup>Optional</sup> <a name="AcceptEula" id="@cdktn/provider-awscc.sagemakerModelPackage.SagemakerModelPackageAdditionalInferenceSpecificationsToAddContainersModelDataSourceS3DataSourceModelAccessConfig.property.acceptEula"></a>

```go
AcceptEula interface{}
```

- *Type:* interface{}

Specifies agreement to the model end-user license agreement (EULA).

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/awscc/1.112.0/docs/resources/sagemaker_model_package#accept_eula SagemakerModelPackage#accept_eula}

---

### SagemakerModelPackageAdditionalInferenceSpecificationsToAddContainersModelInput <a name="SagemakerModelPackageAdditionalInferenceSpecificationsToAddContainersModelInput" id="@cdktn/provider-awscc.sagemakerModelPackage.SagemakerModelPackageAdditionalInferenceSpecificationsToAddContainersModelInput"></a>

#### Initializer <a name="Initializer" id="@cdktn/provider-awscc.sagemakerModelPackage.SagemakerModelPackageAdditionalInferenceSpecificationsToAddContainersModelInput.Initializer"></a>

```go
import "github.com/cdktn-io/cdktn-provider-awscc-go/sagemaker/v3/sagemakermodelpackage"

&sagemakermodelpackage.SagemakerModelPackageAdditionalInferenceSpecificationsToAddContainersModelInput {
	DataInputConfig: *string,
}
```

#### Properties <a name="Properties" id="Properties"></a>

| **Name** | **Type** | **Description** |
| --- | --- | --- |
| <code><a href="#@cdktn/provider-awscc.sagemakerModelPackage.SagemakerModelPackageAdditionalInferenceSpecificationsToAddContainersModelInput.property.dataInputConfig">DataInputConfig</a></code> | <code>*string</code> | The input configuration object for the model. |

---

##### `DataInputConfig`<sup>Optional</sup> <a name="DataInputConfig" id="@cdktn/provider-awscc.sagemakerModelPackage.SagemakerModelPackageAdditionalInferenceSpecificationsToAddContainersModelInput.property.dataInputConfig"></a>

```go
DataInputConfig *string
```

- *Type:* *string

The input configuration object for the model.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/awscc/1.112.0/docs/resources/sagemaker_model_package#data_input_config SagemakerModelPackage#data_input_config}

---

### SagemakerModelPackageConfig <a name="SagemakerModelPackageConfig" id="@cdktn/provider-awscc.sagemakerModelPackage.SagemakerModelPackageConfig"></a>

#### Initializer <a name="Initializer" id="@cdktn/provider-awscc.sagemakerModelPackage.SagemakerModelPackageConfig.Initializer"></a>

```go
import "github.com/cdktn-io/cdktn-provider-awscc-go/sagemaker/v3/sagemakermodelpackage"

&sagemakermodelpackage.SagemakerModelPackageConfig {
	Connection: interface{},
	Count: interface{},
	DependsOn: *[]github.com/open-constructs/cdk-terrain-go/cdktn.ITerraformDependable,
	ForEach: github.com/open-constructs/cdk-terrain-go/cdktn.ITerraformIterator,
	Lifecycle: github.com/open-constructs/cdk-terrain-go/cdktn.TerraformResourceLifecycle,
	Provider: github.com/open-constructs/cdk-terrain-go/cdktn.TerraformProvider,
	Provisioners: *[]interface{},
	AdditionalInferenceSpecifications: interface{},
	AdditionalInferenceSpecificationsToAdd: interface{},
	ApprovalDescription: *string,
	CertifyForMarketplace: interface{},
	ClientToken: *string,
	CustomerMetadataProperties: *map[string]*string,
	Domain: *string,
	DriftCheckBaselines: github.com/cdktn-io/cdktn-provider-awscc-go/sagemaker/v3.sagemakerModelPackage.SagemakerModelPackageDriftCheckBaselines,
	InferenceSpecification: github.com/cdktn-io/cdktn-provider-awscc-go/sagemaker/v3.sagemakerModelPackage.SagemakerModelPackageInferenceSpecification,
	MetadataProperties: github.com/cdktn-io/cdktn-provider-awscc-go/sagemaker/v3.sagemakerModelPackage.SagemakerModelPackageMetadataProperties,
	ModelApprovalStatus: *string,
	ModelCard: github.com/cdktn-io/cdktn-provider-awscc-go/sagemaker/v3.sagemakerModelPackage.SagemakerModelPackageModelCard,
	ModelMetrics: github.com/cdktn-io/cdktn-provider-awscc-go/sagemaker/v3.sagemakerModelPackage.SagemakerModelPackageModelMetrics,
	ModelPackageDescription: *string,
	ModelPackageGroupName: *string,
	ModelPackageName: *string,
	ModelPackageStatusDetails: github.com/cdktn-io/cdktn-provider-awscc-go/sagemaker/v3.sagemakerModelPackage.SagemakerModelPackageModelPackageStatusDetails,
	ModelPackageVersion: *f64,
	SamplePayloadUrl: *string,
	SecurityConfig: github.com/cdktn-io/cdktn-provider-awscc-go/sagemaker/v3.sagemakerModelPackage.SagemakerModelPackageSecurityConfig,
	SkipModelValidation: *string,
	SourceAlgorithmSpecification: github.com/cdktn-io/cdktn-provider-awscc-go/sagemaker/v3.sagemakerModelPackage.SagemakerModelPackageSourceAlgorithmSpecification,
	SourceUri: *string,
	Tags: interface{},
	Task: *string,
	ValidationSpecification: github.com/cdktn-io/cdktn-provider-awscc-go/sagemaker/v3.sagemakerModelPackage.SagemakerModelPackageValidationSpecification,
}
```

#### Properties <a name="Properties" id="Properties"></a>

| **Name** | **Type** | **Description** |
| --- | --- | --- |
| <code><a href="#@cdktn/provider-awscc.sagemakerModelPackage.SagemakerModelPackageConfig.property.connection">Connection</a></code> | <code>interface{}</code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.sagemakerModelPackage.SagemakerModelPackageConfig.property.count">Count</a></code> | <code>interface{}</code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.sagemakerModelPackage.SagemakerModelPackageConfig.property.dependsOn">DependsOn</a></code> | <code>*[]github.com/open-constructs/cdk-terrain-go/cdktn.ITerraformDependable</code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.sagemakerModelPackage.SagemakerModelPackageConfig.property.forEach">ForEach</a></code> | <code>github.com/open-constructs/cdk-terrain-go/cdktn.ITerraformIterator</code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.sagemakerModelPackage.SagemakerModelPackageConfig.property.lifecycle">Lifecycle</a></code> | <code>github.com/open-constructs/cdk-terrain-go/cdktn.TerraformResourceLifecycle</code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.sagemakerModelPackage.SagemakerModelPackageConfig.property.provider">Provider</a></code> | <code>github.com/open-constructs/cdk-terrain-go/cdktn.TerraformProvider</code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.sagemakerModelPackage.SagemakerModelPackageConfig.property.provisioners">Provisioners</a></code> | <code>*[]interface{}</code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.sagemakerModelPackage.SagemakerModelPackageConfig.property.additionalInferenceSpecifications">AdditionalInferenceSpecifications</a></code> | <code>interface{}</code> | An array of additional Inference Specification objects. |
| <code><a href="#@cdktn/provider-awscc.sagemakerModelPackage.SagemakerModelPackageConfig.property.additionalInferenceSpecificationsToAdd">AdditionalInferenceSpecificationsToAdd</a></code> | <code>interface{}</code> | An array of additional Inference Specification objects. |
| <code><a href="#@cdktn/provider-awscc.sagemakerModelPackage.SagemakerModelPackageConfig.property.approvalDescription">ApprovalDescription</a></code> | <code>*string</code> | A description provided for the model approval. |
| <code><a href="#@cdktn/provider-awscc.sagemakerModelPackage.SagemakerModelPackageConfig.property.certifyForMarketplace">CertifyForMarketplace</a></code> | <code>interface{}</code> | Whether to certify the model package for listing on AWS Marketplace. |
| <code><a href="#@cdktn/provider-awscc.sagemakerModelPackage.SagemakerModelPackageConfig.property.clientToken">ClientToken</a></code> | <code>*string</code> | A unique token that guarantees that the call to this API is idempotent. |
| <code><a href="#@cdktn/provider-awscc.sagemakerModelPackage.SagemakerModelPackageConfig.property.customerMetadataProperties">CustomerMetadataProperties</a></code> | <code>*map[string]*string</code> | The metadata properties associated with the model package versions. |
| <code><a href="#@cdktn/provider-awscc.sagemakerModelPackage.SagemakerModelPackageConfig.property.domain">Domain</a></code> | <code>*string</code> | The machine learning domain of the model package you specified. |
| <code><a href="#@cdktn/provider-awscc.sagemakerModelPackage.SagemakerModelPackageConfig.property.driftCheckBaselines">DriftCheckBaselines</a></code> | <code><a href="#@cdktn/provider-awscc.sagemakerModelPackage.SagemakerModelPackageDriftCheckBaselines">SagemakerModelPackageDriftCheckBaselines</a></code> | Represents the drift check baselines that can be used when the model monitor is set using the model package. |
| <code><a href="#@cdktn/provider-awscc.sagemakerModelPackage.SagemakerModelPackageConfig.property.inferenceSpecification">InferenceSpecification</a></code> | <code><a href="#@cdktn/provider-awscc.sagemakerModelPackage.SagemakerModelPackageInferenceSpecification">SagemakerModelPackageInferenceSpecification</a></code> | Details about inference jobs that can be run with models based on this model package. |
| <code><a href="#@cdktn/provider-awscc.sagemakerModelPackage.SagemakerModelPackageConfig.property.metadataProperties">MetadataProperties</a></code> | <code><a href="#@cdktn/provider-awscc.sagemakerModelPackage.SagemakerModelPackageMetadataProperties">SagemakerModelPackageMetadataProperties</a></code> | Metadata properties of the tracking entity, trial, or trial component. |
| <code><a href="#@cdktn/provider-awscc.sagemakerModelPackage.SagemakerModelPackageConfig.property.modelApprovalStatus">ModelApprovalStatus</a></code> | <code>*string</code> | The approval status of the model package. |
| <code><a href="#@cdktn/provider-awscc.sagemakerModelPackage.SagemakerModelPackageConfig.property.modelCard">ModelCard</a></code> | <code><a href="#@cdktn/provider-awscc.sagemakerModelPackage.SagemakerModelPackageModelCard">SagemakerModelPackageModelCard</a></code> | The model card associated with the model package. |
| <code><a href="#@cdktn/provider-awscc.sagemakerModelPackage.SagemakerModelPackageConfig.property.modelMetrics">ModelMetrics</a></code> | <code><a href="#@cdktn/provider-awscc.sagemakerModelPackage.SagemakerModelPackageModelMetrics">SagemakerModelPackageModelMetrics</a></code> | A structure that contains model metrics reports. |
| <code><a href="#@cdktn/provider-awscc.sagemakerModelPackage.SagemakerModelPackageConfig.property.modelPackageDescription">ModelPackageDescription</a></code> | <code>*string</code> | The description of the model package. |
| <code><a href="#@cdktn/provider-awscc.sagemakerModelPackage.SagemakerModelPackageConfig.property.modelPackageGroupName">ModelPackageGroupName</a></code> | <code>*string</code> | The name of the model package group. |
| <code><a href="#@cdktn/provider-awscc.sagemakerModelPackage.SagemakerModelPackageConfig.property.modelPackageName">ModelPackageName</a></code> | <code>*string</code> | The name or arn of the model package. |
| <code><a href="#@cdktn/provider-awscc.sagemakerModelPackage.SagemakerModelPackageConfig.property.modelPackageStatusDetails">ModelPackageStatusDetails</a></code> | <code><a href="#@cdktn/provider-awscc.sagemakerModelPackage.SagemakerModelPackageModelPackageStatusDetails">SagemakerModelPackageModelPackageStatusDetails</a></code> | Details about the current status of the model package. |
| <code><a href="#@cdktn/provider-awscc.sagemakerModelPackage.SagemakerModelPackageConfig.property.modelPackageVersion">ModelPackageVersion</a></code> | <code>*f64</code> | The version of the model package. |
| <code><a href="#@cdktn/provider-awscc.sagemakerModelPackage.SagemakerModelPackageConfig.property.samplePayloadUrl">SamplePayloadUrl</a></code> | <code>*string</code> | The Amazon Simple Storage Service (Amazon S3) path where the sample payload are stored pointing to single gzip compressed tar archive. |
| <code><a href="#@cdktn/provider-awscc.sagemakerModelPackage.SagemakerModelPackageConfig.property.securityConfig">SecurityConfig</a></code> | <code><a href="#@cdktn/provider-awscc.sagemakerModelPackage.SagemakerModelPackageSecurityConfig">SagemakerModelPackageSecurityConfig</a></code> | An optional AWS Key Management Service key to encrypt, decrypt, and re-encrypt model package information for regulated workloads with highly sensitive data. |
| <code><a href="#@cdktn/provider-awscc.sagemakerModelPackage.SagemakerModelPackageConfig.property.skipModelValidation">SkipModelValidation</a></code> | <code>*string</code> | Indicates if you want to skip model validation. |
| <code><a href="#@cdktn/provider-awscc.sagemakerModelPackage.SagemakerModelPackageConfig.property.sourceAlgorithmSpecification">SourceAlgorithmSpecification</a></code> | <code><a href="#@cdktn/provider-awscc.sagemakerModelPackage.SagemakerModelPackageSourceAlgorithmSpecification">SagemakerModelPackageSourceAlgorithmSpecification</a></code> | Details about the algorithm that was used to create the model package. |
| <code><a href="#@cdktn/provider-awscc.sagemakerModelPackage.SagemakerModelPackageConfig.property.sourceUri">SourceUri</a></code> | <code>*string</code> | The URI of the source for the model package. |
| <code><a href="#@cdktn/provider-awscc.sagemakerModelPackage.SagemakerModelPackageConfig.property.tags">Tags</a></code> | <code>interface{}</code> | An array of key-value pairs to apply to this resource. |
| <code><a href="#@cdktn/provider-awscc.sagemakerModelPackage.SagemakerModelPackageConfig.property.task">Task</a></code> | <code>*string</code> | The machine learning task your model package accomplishes. |
| <code><a href="#@cdktn/provider-awscc.sagemakerModelPackage.SagemakerModelPackageConfig.property.validationSpecification">ValidationSpecification</a></code> | <code><a href="#@cdktn/provider-awscc.sagemakerModelPackage.SagemakerModelPackageValidationSpecification">SagemakerModelPackageValidationSpecification</a></code> | Specifies configurations for one or more transform jobs that Amazon SageMaker runs to test the model package. |

---

##### `Connection`<sup>Optional</sup> <a name="Connection" id="@cdktn/provider-awscc.sagemakerModelPackage.SagemakerModelPackageConfig.property.connection"></a>

```go
Connection interface{}
```

- *Type:* interface{}

---

##### `Count`<sup>Optional</sup> <a name="Count" id="@cdktn/provider-awscc.sagemakerModelPackage.SagemakerModelPackageConfig.property.count"></a>

```go
Count interface{}
```

- *Type:* interface{}

---

##### `DependsOn`<sup>Optional</sup> <a name="DependsOn" id="@cdktn/provider-awscc.sagemakerModelPackage.SagemakerModelPackageConfig.property.dependsOn"></a>

```go
DependsOn *[]ITerraformDependable
```

- *Type:* *[]github.com/open-constructs/cdk-terrain-go/cdktn.ITerraformDependable

---

##### `ForEach`<sup>Optional</sup> <a name="ForEach" id="@cdktn/provider-awscc.sagemakerModelPackage.SagemakerModelPackageConfig.property.forEach"></a>

```go
ForEach ITerraformIterator
```

- *Type:* github.com/open-constructs/cdk-terrain-go/cdktn.ITerraformIterator

---

##### `Lifecycle`<sup>Optional</sup> <a name="Lifecycle" id="@cdktn/provider-awscc.sagemakerModelPackage.SagemakerModelPackageConfig.property.lifecycle"></a>

```go
Lifecycle TerraformResourceLifecycle
```

- *Type:* github.com/open-constructs/cdk-terrain-go/cdktn.TerraformResourceLifecycle

---

##### `Provider`<sup>Optional</sup> <a name="Provider" id="@cdktn/provider-awscc.sagemakerModelPackage.SagemakerModelPackageConfig.property.provider"></a>

```go
Provider TerraformProvider
```

- *Type:* github.com/open-constructs/cdk-terrain-go/cdktn.TerraformProvider

---

##### `Provisioners`<sup>Optional</sup> <a name="Provisioners" id="@cdktn/provider-awscc.sagemakerModelPackage.SagemakerModelPackageConfig.property.provisioners"></a>

```go
Provisioners *[]interface{}
```

- *Type:* *[]interface{}

---

##### `AdditionalInferenceSpecifications`<sup>Optional</sup> <a name="AdditionalInferenceSpecifications" id="@cdktn/provider-awscc.sagemakerModelPackage.SagemakerModelPackageConfig.property.additionalInferenceSpecifications"></a>

```go
AdditionalInferenceSpecifications interface{}
```

- *Type:* interface{}

An array of additional Inference Specification objects.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/awscc/1.112.0/docs/resources/sagemaker_model_package#additional_inference_specifications SagemakerModelPackage#additional_inference_specifications}

---

##### `AdditionalInferenceSpecificationsToAdd`<sup>Optional</sup> <a name="AdditionalInferenceSpecificationsToAdd" id="@cdktn/provider-awscc.sagemakerModelPackage.SagemakerModelPackageConfig.property.additionalInferenceSpecificationsToAdd"></a>

```go
AdditionalInferenceSpecificationsToAdd interface{}
```

- *Type:* interface{}

An array of additional Inference Specification objects.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/awscc/1.112.0/docs/resources/sagemaker_model_package#additional_inference_specifications_to_add SagemakerModelPackage#additional_inference_specifications_to_add}

---

##### `ApprovalDescription`<sup>Optional</sup> <a name="ApprovalDescription" id="@cdktn/provider-awscc.sagemakerModelPackage.SagemakerModelPackageConfig.property.approvalDescription"></a>

```go
ApprovalDescription *string
```

- *Type:* *string

A description provided for the model approval.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/awscc/1.112.0/docs/resources/sagemaker_model_package#approval_description SagemakerModelPackage#approval_description}

---

##### `CertifyForMarketplace`<sup>Optional</sup> <a name="CertifyForMarketplace" id="@cdktn/provider-awscc.sagemakerModelPackage.SagemakerModelPackageConfig.property.certifyForMarketplace"></a>

```go
CertifyForMarketplace interface{}
```

- *Type:* interface{}

Whether to certify the model package for listing on AWS Marketplace.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/awscc/1.112.0/docs/resources/sagemaker_model_package#certify_for_marketplace SagemakerModelPackage#certify_for_marketplace}

---

##### `ClientToken`<sup>Optional</sup> <a name="ClientToken" id="@cdktn/provider-awscc.sagemakerModelPackage.SagemakerModelPackageConfig.property.clientToken"></a>

```go
ClientToken *string
```

- *Type:* *string

A unique token that guarantees that the call to this API is idempotent.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/awscc/1.112.0/docs/resources/sagemaker_model_package#client_token SagemakerModelPackage#client_token}

---

##### `CustomerMetadataProperties`<sup>Optional</sup> <a name="CustomerMetadataProperties" id="@cdktn/provider-awscc.sagemakerModelPackage.SagemakerModelPackageConfig.property.customerMetadataProperties"></a>

```go
CustomerMetadataProperties *map[string]*string
```

- *Type:* *map[string]*string

The metadata properties associated with the model package versions.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/awscc/1.112.0/docs/resources/sagemaker_model_package#customer_metadata_properties SagemakerModelPackage#customer_metadata_properties}

---

##### `Domain`<sup>Optional</sup> <a name="Domain" id="@cdktn/provider-awscc.sagemakerModelPackage.SagemakerModelPackageConfig.property.domain"></a>

```go
Domain *string
```

- *Type:* *string

The machine learning domain of the model package you specified.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/awscc/1.112.0/docs/resources/sagemaker_model_package#domain SagemakerModelPackage#domain}

---

##### `DriftCheckBaselines`<sup>Optional</sup> <a name="DriftCheckBaselines" id="@cdktn/provider-awscc.sagemakerModelPackage.SagemakerModelPackageConfig.property.driftCheckBaselines"></a>

```go
DriftCheckBaselines SagemakerModelPackageDriftCheckBaselines
```

- *Type:* <a href="#@cdktn/provider-awscc.sagemakerModelPackage.SagemakerModelPackageDriftCheckBaselines">SagemakerModelPackageDriftCheckBaselines</a>

Represents the drift check baselines that can be used when the model monitor is set using the model package.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/awscc/1.112.0/docs/resources/sagemaker_model_package#drift_check_baselines SagemakerModelPackage#drift_check_baselines}

---

##### `InferenceSpecification`<sup>Optional</sup> <a name="InferenceSpecification" id="@cdktn/provider-awscc.sagemakerModelPackage.SagemakerModelPackageConfig.property.inferenceSpecification"></a>

```go
InferenceSpecification SagemakerModelPackageInferenceSpecification
```

- *Type:* <a href="#@cdktn/provider-awscc.sagemakerModelPackage.SagemakerModelPackageInferenceSpecification">SagemakerModelPackageInferenceSpecification</a>

Details about inference jobs that can be run with models based on this model package.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/awscc/1.112.0/docs/resources/sagemaker_model_package#inference_specification SagemakerModelPackage#inference_specification}

---

##### `MetadataProperties`<sup>Optional</sup> <a name="MetadataProperties" id="@cdktn/provider-awscc.sagemakerModelPackage.SagemakerModelPackageConfig.property.metadataProperties"></a>

```go
MetadataProperties SagemakerModelPackageMetadataProperties
```

- *Type:* <a href="#@cdktn/provider-awscc.sagemakerModelPackage.SagemakerModelPackageMetadataProperties">SagemakerModelPackageMetadataProperties</a>

Metadata properties of the tracking entity, trial, or trial component.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/awscc/1.112.0/docs/resources/sagemaker_model_package#metadata_properties SagemakerModelPackage#metadata_properties}

---

##### `ModelApprovalStatus`<sup>Optional</sup> <a name="ModelApprovalStatus" id="@cdktn/provider-awscc.sagemakerModelPackage.SagemakerModelPackageConfig.property.modelApprovalStatus"></a>

```go
ModelApprovalStatus *string
```

- *Type:* *string

The approval status of the model package.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/awscc/1.112.0/docs/resources/sagemaker_model_package#model_approval_status SagemakerModelPackage#model_approval_status}

---

##### `ModelCard`<sup>Optional</sup> <a name="ModelCard" id="@cdktn/provider-awscc.sagemakerModelPackage.SagemakerModelPackageConfig.property.modelCard"></a>

```go
ModelCard SagemakerModelPackageModelCard
```

- *Type:* <a href="#@cdktn/provider-awscc.sagemakerModelPackage.SagemakerModelPackageModelCard">SagemakerModelPackageModelCard</a>

The model card associated with the model package.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/awscc/1.112.0/docs/resources/sagemaker_model_package#model_card SagemakerModelPackage#model_card}

---

##### `ModelMetrics`<sup>Optional</sup> <a name="ModelMetrics" id="@cdktn/provider-awscc.sagemakerModelPackage.SagemakerModelPackageConfig.property.modelMetrics"></a>

```go
ModelMetrics SagemakerModelPackageModelMetrics
```

- *Type:* <a href="#@cdktn/provider-awscc.sagemakerModelPackage.SagemakerModelPackageModelMetrics">SagemakerModelPackageModelMetrics</a>

A structure that contains model metrics reports.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/awscc/1.112.0/docs/resources/sagemaker_model_package#model_metrics SagemakerModelPackage#model_metrics}

---

##### `ModelPackageDescription`<sup>Optional</sup> <a name="ModelPackageDescription" id="@cdktn/provider-awscc.sagemakerModelPackage.SagemakerModelPackageConfig.property.modelPackageDescription"></a>

```go
ModelPackageDescription *string
```

- *Type:* *string

The description of the model package.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/awscc/1.112.0/docs/resources/sagemaker_model_package#model_package_description SagemakerModelPackage#model_package_description}

---

##### `ModelPackageGroupName`<sup>Optional</sup> <a name="ModelPackageGroupName" id="@cdktn/provider-awscc.sagemakerModelPackage.SagemakerModelPackageConfig.property.modelPackageGroupName"></a>

```go
ModelPackageGroupName *string
```

- *Type:* *string

The name of the model package group.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/awscc/1.112.0/docs/resources/sagemaker_model_package#model_package_group_name SagemakerModelPackage#model_package_group_name}

---

##### `ModelPackageName`<sup>Optional</sup> <a name="ModelPackageName" id="@cdktn/provider-awscc.sagemakerModelPackage.SagemakerModelPackageConfig.property.modelPackageName"></a>

```go
ModelPackageName *string
```

- *Type:* *string

The name or arn of the model package.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/awscc/1.112.0/docs/resources/sagemaker_model_package#model_package_name SagemakerModelPackage#model_package_name}

---

##### `ModelPackageStatusDetails`<sup>Optional</sup> <a name="ModelPackageStatusDetails" id="@cdktn/provider-awscc.sagemakerModelPackage.SagemakerModelPackageConfig.property.modelPackageStatusDetails"></a>

```go
ModelPackageStatusDetails SagemakerModelPackageModelPackageStatusDetails
```

- *Type:* <a href="#@cdktn/provider-awscc.sagemakerModelPackage.SagemakerModelPackageModelPackageStatusDetails">SagemakerModelPackageModelPackageStatusDetails</a>

Details about the current status of the model package.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/awscc/1.112.0/docs/resources/sagemaker_model_package#model_package_status_details SagemakerModelPackage#model_package_status_details}

---

##### `ModelPackageVersion`<sup>Optional</sup> <a name="ModelPackageVersion" id="@cdktn/provider-awscc.sagemakerModelPackage.SagemakerModelPackageConfig.property.modelPackageVersion"></a>

```go
ModelPackageVersion *f64
```

- *Type:* *f64

The version of the model package.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/awscc/1.112.0/docs/resources/sagemaker_model_package#model_package_version SagemakerModelPackage#model_package_version}

---

##### `SamplePayloadUrl`<sup>Optional</sup> <a name="SamplePayloadUrl" id="@cdktn/provider-awscc.sagemakerModelPackage.SagemakerModelPackageConfig.property.samplePayloadUrl"></a>

```go
SamplePayloadUrl *string
```

- *Type:* *string

The Amazon Simple Storage Service (Amazon S3) path where the sample payload are stored pointing to single gzip compressed tar archive.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/awscc/1.112.0/docs/resources/sagemaker_model_package#sample_payload_url SagemakerModelPackage#sample_payload_url}

---

##### `SecurityConfig`<sup>Optional</sup> <a name="SecurityConfig" id="@cdktn/provider-awscc.sagemakerModelPackage.SagemakerModelPackageConfig.property.securityConfig"></a>

```go
SecurityConfig SagemakerModelPackageSecurityConfig
```

- *Type:* <a href="#@cdktn/provider-awscc.sagemakerModelPackage.SagemakerModelPackageSecurityConfig">SagemakerModelPackageSecurityConfig</a>

An optional AWS Key Management Service key to encrypt, decrypt, and re-encrypt model package information for regulated workloads with highly sensitive data.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/awscc/1.112.0/docs/resources/sagemaker_model_package#security_config SagemakerModelPackage#security_config}

---

##### `SkipModelValidation`<sup>Optional</sup> <a name="SkipModelValidation" id="@cdktn/provider-awscc.sagemakerModelPackage.SagemakerModelPackageConfig.property.skipModelValidation"></a>

```go
SkipModelValidation *string
```

- *Type:* *string

Indicates if you want to skip model validation.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/awscc/1.112.0/docs/resources/sagemaker_model_package#skip_model_validation SagemakerModelPackage#skip_model_validation}

---

##### `SourceAlgorithmSpecification`<sup>Optional</sup> <a name="SourceAlgorithmSpecification" id="@cdktn/provider-awscc.sagemakerModelPackage.SagemakerModelPackageConfig.property.sourceAlgorithmSpecification"></a>

```go
SourceAlgorithmSpecification SagemakerModelPackageSourceAlgorithmSpecification
```

- *Type:* <a href="#@cdktn/provider-awscc.sagemakerModelPackage.SagemakerModelPackageSourceAlgorithmSpecification">SagemakerModelPackageSourceAlgorithmSpecification</a>

Details about the algorithm that was used to create the model package.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/awscc/1.112.0/docs/resources/sagemaker_model_package#source_algorithm_specification SagemakerModelPackage#source_algorithm_specification}

---

##### `SourceUri`<sup>Optional</sup> <a name="SourceUri" id="@cdktn/provider-awscc.sagemakerModelPackage.SagemakerModelPackageConfig.property.sourceUri"></a>

```go
SourceUri *string
```

- *Type:* *string

The URI of the source for the model package.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/awscc/1.112.0/docs/resources/sagemaker_model_package#source_uri SagemakerModelPackage#source_uri}

---

##### `Tags`<sup>Optional</sup> <a name="Tags" id="@cdktn/provider-awscc.sagemakerModelPackage.SagemakerModelPackageConfig.property.tags"></a>

```go
Tags interface{}
```

- *Type:* interface{}

An array of key-value pairs to apply to this resource.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/awscc/1.112.0/docs/resources/sagemaker_model_package#tags SagemakerModelPackage#tags}

---

##### `Task`<sup>Optional</sup> <a name="Task" id="@cdktn/provider-awscc.sagemakerModelPackage.SagemakerModelPackageConfig.property.task"></a>

```go
Task *string
```

- *Type:* *string

The machine learning task your model package accomplishes.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/awscc/1.112.0/docs/resources/sagemaker_model_package#task SagemakerModelPackage#task}

---

##### `ValidationSpecification`<sup>Optional</sup> <a name="ValidationSpecification" id="@cdktn/provider-awscc.sagemakerModelPackage.SagemakerModelPackageConfig.property.validationSpecification"></a>

```go
ValidationSpecification SagemakerModelPackageValidationSpecification
```

- *Type:* <a href="#@cdktn/provider-awscc.sagemakerModelPackage.SagemakerModelPackageValidationSpecification">SagemakerModelPackageValidationSpecification</a>

Specifies configurations for one or more transform jobs that Amazon SageMaker runs to test the model package.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/awscc/1.112.0/docs/resources/sagemaker_model_package#validation_specification SagemakerModelPackage#validation_specification}

---

### SagemakerModelPackageDriftCheckBaselines <a name="SagemakerModelPackageDriftCheckBaselines" id="@cdktn/provider-awscc.sagemakerModelPackage.SagemakerModelPackageDriftCheckBaselines"></a>

#### Initializer <a name="Initializer" id="@cdktn/provider-awscc.sagemakerModelPackage.SagemakerModelPackageDriftCheckBaselines.Initializer"></a>

```go
import "github.com/cdktn-io/cdktn-provider-awscc-go/sagemaker/v3/sagemakermodelpackage"

&sagemakermodelpackage.SagemakerModelPackageDriftCheckBaselines {
	Bias: github.com/cdktn-io/cdktn-provider-awscc-go/sagemaker/v3.sagemakerModelPackage.SagemakerModelPackageDriftCheckBaselinesBias,
	Explainability: github.com/cdktn-io/cdktn-provider-awscc-go/sagemaker/v3.sagemakerModelPackage.SagemakerModelPackageDriftCheckBaselinesExplainability,
	ModelDataQuality: github.com/cdktn-io/cdktn-provider-awscc-go/sagemaker/v3.sagemakerModelPackage.SagemakerModelPackageDriftCheckBaselinesModelDataQuality,
	ModelQuality: github.com/cdktn-io/cdktn-provider-awscc-go/sagemaker/v3.sagemakerModelPackage.SagemakerModelPackageDriftCheckBaselinesModelQuality,
}
```

#### Properties <a name="Properties" id="Properties"></a>

| **Name** | **Type** | **Description** |
| --- | --- | --- |
| <code><a href="#@cdktn/provider-awscc.sagemakerModelPackage.SagemakerModelPackageDriftCheckBaselines.property.bias">Bias</a></code> | <code><a href="#@cdktn/provider-awscc.sagemakerModelPackage.SagemakerModelPackageDriftCheckBaselinesBias">SagemakerModelPackageDriftCheckBaselinesBias</a></code> | Represents the drift check bias baselines that can be used when the model monitor is set using the model package. |
| <code><a href="#@cdktn/provider-awscc.sagemakerModelPackage.SagemakerModelPackageDriftCheckBaselines.property.explainability">Explainability</a></code> | <code><a href="#@cdktn/provider-awscc.sagemakerModelPackage.SagemakerModelPackageDriftCheckBaselinesExplainability">SagemakerModelPackageDriftCheckBaselinesExplainability</a></code> | Contains explainability metrics for a model. |
| <code><a href="#@cdktn/provider-awscc.sagemakerModelPackage.SagemakerModelPackageDriftCheckBaselines.property.modelDataQuality">ModelDataQuality</a></code> | <code><a href="#@cdktn/provider-awscc.sagemakerModelPackage.SagemakerModelPackageDriftCheckBaselinesModelDataQuality">SagemakerModelPackageDriftCheckBaselinesModelDataQuality</a></code> | Represents the drift check data quality baselines that can be used when the model monitor is set using the model package. |
| <code><a href="#@cdktn/provider-awscc.sagemakerModelPackage.SagemakerModelPackageDriftCheckBaselines.property.modelQuality">ModelQuality</a></code> | <code><a href="#@cdktn/provider-awscc.sagemakerModelPackage.SagemakerModelPackageDriftCheckBaselinesModelQuality">SagemakerModelPackageDriftCheckBaselinesModelQuality</a></code> | Represents the drift check model quality baselines that can be used when the model monitor is set using the model package. |

---

##### `Bias`<sup>Optional</sup> <a name="Bias" id="@cdktn/provider-awscc.sagemakerModelPackage.SagemakerModelPackageDriftCheckBaselines.property.bias"></a>

```go
Bias SagemakerModelPackageDriftCheckBaselinesBias
```

- *Type:* <a href="#@cdktn/provider-awscc.sagemakerModelPackage.SagemakerModelPackageDriftCheckBaselinesBias">SagemakerModelPackageDriftCheckBaselinesBias</a>

Represents the drift check bias baselines that can be used when the model monitor is set using the model package.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/awscc/1.112.0/docs/resources/sagemaker_model_package#bias SagemakerModelPackage#bias}

---

##### `Explainability`<sup>Optional</sup> <a name="Explainability" id="@cdktn/provider-awscc.sagemakerModelPackage.SagemakerModelPackageDriftCheckBaselines.property.explainability"></a>

```go
Explainability SagemakerModelPackageDriftCheckBaselinesExplainability
```

- *Type:* <a href="#@cdktn/provider-awscc.sagemakerModelPackage.SagemakerModelPackageDriftCheckBaselinesExplainability">SagemakerModelPackageDriftCheckBaselinesExplainability</a>

Contains explainability metrics for a model.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/awscc/1.112.0/docs/resources/sagemaker_model_package#explainability SagemakerModelPackage#explainability}

---

##### `ModelDataQuality`<sup>Optional</sup> <a name="ModelDataQuality" id="@cdktn/provider-awscc.sagemakerModelPackage.SagemakerModelPackageDriftCheckBaselines.property.modelDataQuality"></a>

```go
ModelDataQuality SagemakerModelPackageDriftCheckBaselinesModelDataQuality
```

- *Type:* <a href="#@cdktn/provider-awscc.sagemakerModelPackage.SagemakerModelPackageDriftCheckBaselinesModelDataQuality">SagemakerModelPackageDriftCheckBaselinesModelDataQuality</a>

Represents the drift check data quality baselines that can be used when the model monitor is set using the model package.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/awscc/1.112.0/docs/resources/sagemaker_model_package#model_data_quality SagemakerModelPackage#model_data_quality}

---

##### `ModelQuality`<sup>Optional</sup> <a name="ModelQuality" id="@cdktn/provider-awscc.sagemakerModelPackage.SagemakerModelPackageDriftCheckBaselines.property.modelQuality"></a>

```go
ModelQuality SagemakerModelPackageDriftCheckBaselinesModelQuality
```

- *Type:* <a href="#@cdktn/provider-awscc.sagemakerModelPackage.SagemakerModelPackageDriftCheckBaselinesModelQuality">SagemakerModelPackageDriftCheckBaselinesModelQuality</a>

Represents the drift check model quality baselines that can be used when the model monitor is set using the model package.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/awscc/1.112.0/docs/resources/sagemaker_model_package#model_quality SagemakerModelPackage#model_quality}

---

### SagemakerModelPackageDriftCheckBaselinesBias <a name="SagemakerModelPackageDriftCheckBaselinesBias" id="@cdktn/provider-awscc.sagemakerModelPackage.SagemakerModelPackageDriftCheckBaselinesBias"></a>

#### Initializer <a name="Initializer" id="@cdktn/provider-awscc.sagemakerModelPackage.SagemakerModelPackageDriftCheckBaselinesBias.Initializer"></a>

```go
import "github.com/cdktn-io/cdktn-provider-awscc-go/sagemaker/v3/sagemakermodelpackage"

&sagemakermodelpackage.SagemakerModelPackageDriftCheckBaselinesBias {
	ConfigFile: github.com/cdktn-io/cdktn-provider-awscc-go/sagemaker/v3.sagemakerModelPackage.SagemakerModelPackageDriftCheckBaselinesBiasConfigFile,
	PostTrainingConstraints: github.com/cdktn-io/cdktn-provider-awscc-go/sagemaker/v3.sagemakerModelPackage.SagemakerModelPackageDriftCheckBaselinesBiasPostTrainingConstraints,
	PreTrainingConstraints: github.com/cdktn-io/cdktn-provider-awscc-go/sagemaker/v3.sagemakerModelPackage.SagemakerModelPackageDriftCheckBaselinesBiasPreTrainingConstraints,
}
```

#### Properties <a name="Properties" id="Properties"></a>

| **Name** | **Type** | **Description** |
| --- | --- | --- |
| <code><a href="#@cdktn/provider-awscc.sagemakerModelPackage.SagemakerModelPackageDriftCheckBaselinesBias.property.configFile">ConfigFile</a></code> | <code><a href="#@cdktn/provider-awscc.sagemakerModelPackage.SagemakerModelPackageDriftCheckBaselinesBiasConfigFile">SagemakerModelPackageDriftCheckBaselinesBiasConfigFile</a></code> | Represents a File Source Object. |
| <code><a href="#@cdktn/provider-awscc.sagemakerModelPackage.SagemakerModelPackageDriftCheckBaselinesBias.property.postTrainingConstraints">PostTrainingConstraints</a></code> | <code><a href="#@cdktn/provider-awscc.sagemakerModelPackage.SagemakerModelPackageDriftCheckBaselinesBiasPostTrainingConstraints">SagemakerModelPackageDriftCheckBaselinesBiasPostTrainingConstraints</a></code> | Represents a Metric Source Object. |
| <code><a href="#@cdktn/provider-awscc.sagemakerModelPackage.SagemakerModelPackageDriftCheckBaselinesBias.property.preTrainingConstraints">PreTrainingConstraints</a></code> | <code><a href="#@cdktn/provider-awscc.sagemakerModelPackage.SagemakerModelPackageDriftCheckBaselinesBiasPreTrainingConstraints">SagemakerModelPackageDriftCheckBaselinesBiasPreTrainingConstraints</a></code> | Represents a Metric Source Object. |

---

##### `ConfigFile`<sup>Optional</sup> <a name="ConfigFile" id="@cdktn/provider-awscc.sagemakerModelPackage.SagemakerModelPackageDriftCheckBaselinesBias.property.configFile"></a>

```go
ConfigFile SagemakerModelPackageDriftCheckBaselinesBiasConfigFile
```

- *Type:* <a href="#@cdktn/provider-awscc.sagemakerModelPackage.SagemakerModelPackageDriftCheckBaselinesBiasConfigFile">SagemakerModelPackageDriftCheckBaselinesBiasConfigFile</a>

Represents a File Source Object.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/awscc/1.112.0/docs/resources/sagemaker_model_package#config_file SagemakerModelPackage#config_file}

---

##### `PostTrainingConstraints`<sup>Optional</sup> <a name="PostTrainingConstraints" id="@cdktn/provider-awscc.sagemakerModelPackage.SagemakerModelPackageDriftCheckBaselinesBias.property.postTrainingConstraints"></a>

```go
PostTrainingConstraints SagemakerModelPackageDriftCheckBaselinesBiasPostTrainingConstraints
```

- *Type:* <a href="#@cdktn/provider-awscc.sagemakerModelPackage.SagemakerModelPackageDriftCheckBaselinesBiasPostTrainingConstraints">SagemakerModelPackageDriftCheckBaselinesBiasPostTrainingConstraints</a>

Represents a Metric Source Object.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/awscc/1.112.0/docs/resources/sagemaker_model_package#post_training_constraints SagemakerModelPackage#post_training_constraints}

---

##### `PreTrainingConstraints`<sup>Optional</sup> <a name="PreTrainingConstraints" id="@cdktn/provider-awscc.sagemakerModelPackage.SagemakerModelPackageDriftCheckBaselinesBias.property.preTrainingConstraints"></a>

```go
PreTrainingConstraints SagemakerModelPackageDriftCheckBaselinesBiasPreTrainingConstraints
```

- *Type:* <a href="#@cdktn/provider-awscc.sagemakerModelPackage.SagemakerModelPackageDriftCheckBaselinesBiasPreTrainingConstraints">SagemakerModelPackageDriftCheckBaselinesBiasPreTrainingConstraints</a>

Represents a Metric Source Object.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/awscc/1.112.0/docs/resources/sagemaker_model_package#pre_training_constraints SagemakerModelPackage#pre_training_constraints}

---

### SagemakerModelPackageDriftCheckBaselinesBiasConfigFile <a name="SagemakerModelPackageDriftCheckBaselinesBiasConfigFile" id="@cdktn/provider-awscc.sagemakerModelPackage.SagemakerModelPackageDriftCheckBaselinesBiasConfigFile"></a>

#### Initializer <a name="Initializer" id="@cdktn/provider-awscc.sagemakerModelPackage.SagemakerModelPackageDriftCheckBaselinesBiasConfigFile.Initializer"></a>

```go
import "github.com/cdktn-io/cdktn-provider-awscc-go/sagemaker/v3/sagemakermodelpackage"

&sagemakermodelpackage.SagemakerModelPackageDriftCheckBaselinesBiasConfigFile {
	ContentDigest: *string,
	ContentType: *string,
	S3Uri: *string,
}
```

#### Properties <a name="Properties" id="Properties"></a>

| **Name** | **Type** | **Description** |
| --- | --- | --- |
| <code><a href="#@cdktn/provider-awscc.sagemakerModelPackage.SagemakerModelPackageDriftCheckBaselinesBiasConfigFile.property.contentDigest">ContentDigest</a></code> | <code>*string</code> | The digest of the file source. |
| <code><a href="#@cdktn/provider-awscc.sagemakerModelPackage.SagemakerModelPackageDriftCheckBaselinesBiasConfigFile.property.contentType">ContentType</a></code> | <code>*string</code> | The type of content stored in the file source. |
| <code><a href="#@cdktn/provider-awscc.sagemakerModelPackage.SagemakerModelPackageDriftCheckBaselinesBiasConfigFile.property.s3Uri">S3Uri</a></code> | <code>*string</code> | The Amazon S3 URI for the file source. |

---

##### `ContentDigest`<sup>Optional</sup> <a name="ContentDigest" id="@cdktn/provider-awscc.sagemakerModelPackage.SagemakerModelPackageDriftCheckBaselinesBiasConfigFile.property.contentDigest"></a>

```go
ContentDigest *string
```

- *Type:* *string

The digest of the file source.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/awscc/1.112.0/docs/resources/sagemaker_model_package#content_digest SagemakerModelPackage#content_digest}

---

##### `ContentType`<sup>Optional</sup> <a name="ContentType" id="@cdktn/provider-awscc.sagemakerModelPackage.SagemakerModelPackageDriftCheckBaselinesBiasConfigFile.property.contentType"></a>

```go
ContentType *string
```

- *Type:* *string

The type of content stored in the file source.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/awscc/1.112.0/docs/resources/sagemaker_model_package#content_type SagemakerModelPackage#content_type}

---

##### `S3Uri`<sup>Optional</sup> <a name="S3Uri" id="@cdktn/provider-awscc.sagemakerModelPackage.SagemakerModelPackageDriftCheckBaselinesBiasConfigFile.property.s3Uri"></a>

```go
S3Uri *string
```

- *Type:* *string

The Amazon S3 URI for the file source.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/awscc/1.112.0/docs/resources/sagemaker_model_package#s3_uri SagemakerModelPackage#s3_uri}

---

### SagemakerModelPackageDriftCheckBaselinesBiasPostTrainingConstraints <a name="SagemakerModelPackageDriftCheckBaselinesBiasPostTrainingConstraints" id="@cdktn/provider-awscc.sagemakerModelPackage.SagemakerModelPackageDriftCheckBaselinesBiasPostTrainingConstraints"></a>

#### Initializer <a name="Initializer" id="@cdktn/provider-awscc.sagemakerModelPackage.SagemakerModelPackageDriftCheckBaselinesBiasPostTrainingConstraints.Initializer"></a>

```go
import "github.com/cdktn-io/cdktn-provider-awscc-go/sagemaker/v3/sagemakermodelpackage"

&sagemakermodelpackage.SagemakerModelPackageDriftCheckBaselinesBiasPostTrainingConstraints {
	ContentDigest: *string,
	ContentType: *string,
	S3Uri: *string,
}
```

#### Properties <a name="Properties" id="Properties"></a>

| **Name** | **Type** | **Description** |
| --- | --- | --- |
| <code><a href="#@cdktn/provider-awscc.sagemakerModelPackage.SagemakerModelPackageDriftCheckBaselinesBiasPostTrainingConstraints.property.contentDigest">ContentDigest</a></code> | <code>*string</code> | The digest of the metric source. |
| <code><a href="#@cdktn/provider-awscc.sagemakerModelPackage.SagemakerModelPackageDriftCheckBaselinesBiasPostTrainingConstraints.property.contentType">ContentType</a></code> | <code>*string</code> | The type of content stored in the metric source. |
| <code><a href="#@cdktn/provider-awscc.sagemakerModelPackage.SagemakerModelPackageDriftCheckBaselinesBiasPostTrainingConstraints.property.s3Uri">S3Uri</a></code> | <code>*string</code> | The Amazon S3 URI for the metric source. |

---

##### `ContentDigest`<sup>Optional</sup> <a name="ContentDigest" id="@cdktn/provider-awscc.sagemakerModelPackage.SagemakerModelPackageDriftCheckBaselinesBiasPostTrainingConstraints.property.contentDigest"></a>

```go
ContentDigest *string
```

- *Type:* *string

The digest of the metric source.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/awscc/1.112.0/docs/resources/sagemaker_model_package#content_digest SagemakerModelPackage#content_digest}

---

##### `ContentType`<sup>Optional</sup> <a name="ContentType" id="@cdktn/provider-awscc.sagemakerModelPackage.SagemakerModelPackageDriftCheckBaselinesBiasPostTrainingConstraints.property.contentType"></a>

```go
ContentType *string
```

- *Type:* *string

The type of content stored in the metric source.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/awscc/1.112.0/docs/resources/sagemaker_model_package#content_type SagemakerModelPackage#content_type}

---

##### `S3Uri`<sup>Optional</sup> <a name="S3Uri" id="@cdktn/provider-awscc.sagemakerModelPackage.SagemakerModelPackageDriftCheckBaselinesBiasPostTrainingConstraints.property.s3Uri"></a>

```go
S3Uri *string
```

- *Type:* *string

The Amazon S3 URI for the metric source.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/awscc/1.112.0/docs/resources/sagemaker_model_package#s3_uri SagemakerModelPackage#s3_uri}

---

### SagemakerModelPackageDriftCheckBaselinesBiasPreTrainingConstraints <a name="SagemakerModelPackageDriftCheckBaselinesBiasPreTrainingConstraints" id="@cdktn/provider-awscc.sagemakerModelPackage.SagemakerModelPackageDriftCheckBaselinesBiasPreTrainingConstraints"></a>

#### Initializer <a name="Initializer" id="@cdktn/provider-awscc.sagemakerModelPackage.SagemakerModelPackageDriftCheckBaselinesBiasPreTrainingConstraints.Initializer"></a>

```go
import "github.com/cdktn-io/cdktn-provider-awscc-go/sagemaker/v3/sagemakermodelpackage"

&sagemakermodelpackage.SagemakerModelPackageDriftCheckBaselinesBiasPreTrainingConstraints {
	ContentDigest: *string,
	ContentType: *string,
	S3Uri: *string,
}
```

#### Properties <a name="Properties" id="Properties"></a>

| **Name** | **Type** | **Description** |
| --- | --- | --- |
| <code><a href="#@cdktn/provider-awscc.sagemakerModelPackage.SagemakerModelPackageDriftCheckBaselinesBiasPreTrainingConstraints.property.contentDigest">ContentDigest</a></code> | <code>*string</code> | The digest of the metric source. |
| <code><a href="#@cdktn/provider-awscc.sagemakerModelPackage.SagemakerModelPackageDriftCheckBaselinesBiasPreTrainingConstraints.property.contentType">ContentType</a></code> | <code>*string</code> | The type of content stored in the metric source. |
| <code><a href="#@cdktn/provider-awscc.sagemakerModelPackage.SagemakerModelPackageDriftCheckBaselinesBiasPreTrainingConstraints.property.s3Uri">S3Uri</a></code> | <code>*string</code> | The Amazon S3 URI for the metric source. |

---

##### `ContentDigest`<sup>Optional</sup> <a name="ContentDigest" id="@cdktn/provider-awscc.sagemakerModelPackage.SagemakerModelPackageDriftCheckBaselinesBiasPreTrainingConstraints.property.contentDigest"></a>

```go
ContentDigest *string
```

- *Type:* *string

The digest of the metric source.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/awscc/1.112.0/docs/resources/sagemaker_model_package#content_digest SagemakerModelPackage#content_digest}

---

##### `ContentType`<sup>Optional</sup> <a name="ContentType" id="@cdktn/provider-awscc.sagemakerModelPackage.SagemakerModelPackageDriftCheckBaselinesBiasPreTrainingConstraints.property.contentType"></a>

```go
ContentType *string
```

- *Type:* *string

The type of content stored in the metric source.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/awscc/1.112.0/docs/resources/sagemaker_model_package#content_type SagemakerModelPackage#content_type}

---

##### `S3Uri`<sup>Optional</sup> <a name="S3Uri" id="@cdktn/provider-awscc.sagemakerModelPackage.SagemakerModelPackageDriftCheckBaselinesBiasPreTrainingConstraints.property.s3Uri"></a>

```go
S3Uri *string
```

- *Type:* *string

The Amazon S3 URI for the metric source.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/awscc/1.112.0/docs/resources/sagemaker_model_package#s3_uri SagemakerModelPackage#s3_uri}

---

### SagemakerModelPackageDriftCheckBaselinesExplainability <a name="SagemakerModelPackageDriftCheckBaselinesExplainability" id="@cdktn/provider-awscc.sagemakerModelPackage.SagemakerModelPackageDriftCheckBaselinesExplainability"></a>

#### Initializer <a name="Initializer" id="@cdktn/provider-awscc.sagemakerModelPackage.SagemakerModelPackageDriftCheckBaselinesExplainability.Initializer"></a>

```go
import "github.com/cdktn-io/cdktn-provider-awscc-go/sagemaker/v3/sagemakermodelpackage"

&sagemakermodelpackage.SagemakerModelPackageDriftCheckBaselinesExplainability {
	ConfigFile: github.com/cdktn-io/cdktn-provider-awscc-go/sagemaker/v3.sagemakerModelPackage.SagemakerModelPackageDriftCheckBaselinesExplainabilityConfigFile,
	Constraints: github.com/cdktn-io/cdktn-provider-awscc-go/sagemaker/v3.sagemakerModelPackage.SagemakerModelPackageDriftCheckBaselinesExplainabilityConstraints,
}
```

#### Properties <a name="Properties" id="Properties"></a>

| **Name** | **Type** | **Description** |
| --- | --- | --- |
| <code><a href="#@cdktn/provider-awscc.sagemakerModelPackage.SagemakerModelPackageDriftCheckBaselinesExplainability.property.configFile">ConfigFile</a></code> | <code><a href="#@cdktn/provider-awscc.sagemakerModelPackage.SagemakerModelPackageDriftCheckBaselinesExplainabilityConfigFile">SagemakerModelPackageDriftCheckBaselinesExplainabilityConfigFile</a></code> | Represents a File Source Object. |
| <code><a href="#@cdktn/provider-awscc.sagemakerModelPackage.SagemakerModelPackageDriftCheckBaselinesExplainability.property.constraints">Constraints</a></code> | <code><a href="#@cdktn/provider-awscc.sagemakerModelPackage.SagemakerModelPackageDriftCheckBaselinesExplainabilityConstraints">SagemakerModelPackageDriftCheckBaselinesExplainabilityConstraints</a></code> | Represents a Metric Source Object. |

---

##### `ConfigFile`<sup>Optional</sup> <a name="ConfigFile" id="@cdktn/provider-awscc.sagemakerModelPackage.SagemakerModelPackageDriftCheckBaselinesExplainability.property.configFile"></a>

```go
ConfigFile SagemakerModelPackageDriftCheckBaselinesExplainabilityConfigFile
```

- *Type:* <a href="#@cdktn/provider-awscc.sagemakerModelPackage.SagemakerModelPackageDriftCheckBaselinesExplainabilityConfigFile">SagemakerModelPackageDriftCheckBaselinesExplainabilityConfigFile</a>

Represents a File Source Object.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/awscc/1.112.0/docs/resources/sagemaker_model_package#config_file SagemakerModelPackage#config_file}

---

##### `Constraints`<sup>Optional</sup> <a name="Constraints" id="@cdktn/provider-awscc.sagemakerModelPackage.SagemakerModelPackageDriftCheckBaselinesExplainability.property.constraints"></a>

```go
Constraints SagemakerModelPackageDriftCheckBaselinesExplainabilityConstraints
```

- *Type:* <a href="#@cdktn/provider-awscc.sagemakerModelPackage.SagemakerModelPackageDriftCheckBaselinesExplainabilityConstraints">SagemakerModelPackageDriftCheckBaselinesExplainabilityConstraints</a>

Represents a Metric Source Object.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/awscc/1.112.0/docs/resources/sagemaker_model_package#constraints SagemakerModelPackage#constraints}

---

### SagemakerModelPackageDriftCheckBaselinesExplainabilityConfigFile <a name="SagemakerModelPackageDriftCheckBaselinesExplainabilityConfigFile" id="@cdktn/provider-awscc.sagemakerModelPackage.SagemakerModelPackageDriftCheckBaselinesExplainabilityConfigFile"></a>

#### Initializer <a name="Initializer" id="@cdktn/provider-awscc.sagemakerModelPackage.SagemakerModelPackageDriftCheckBaselinesExplainabilityConfigFile.Initializer"></a>

```go
import "github.com/cdktn-io/cdktn-provider-awscc-go/sagemaker/v3/sagemakermodelpackage"

&sagemakermodelpackage.SagemakerModelPackageDriftCheckBaselinesExplainabilityConfigFile {
	ContentDigest: *string,
	ContentType: *string,
	S3Uri: *string,
}
```

#### Properties <a name="Properties" id="Properties"></a>

| **Name** | **Type** | **Description** |
| --- | --- | --- |
| <code><a href="#@cdktn/provider-awscc.sagemakerModelPackage.SagemakerModelPackageDriftCheckBaselinesExplainabilityConfigFile.property.contentDigest">ContentDigest</a></code> | <code>*string</code> | The digest of the file source. |
| <code><a href="#@cdktn/provider-awscc.sagemakerModelPackage.SagemakerModelPackageDriftCheckBaselinesExplainabilityConfigFile.property.contentType">ContentType</a></code> | <code>*string</code> | The type of content stored in the file source. |
| <code><a href="#@cdktn/provider-awscc.sagemakerModelPackage.SagemakerModelPackageDriftCheckBaselinesExplainabilityConfigFile.property.s3Uri">S3Uri</a></code> | <code>*string</code> | The Amazon S3 URI for the file source. |

---

##### `ContentDigest`<sup>Optional</sup> <a name="ContentDigest" id="@cdktn/provider-awscc.sagemakerModelPackage.SagemakerModelPackageDriftCheckBaselinesExplainabilityConfigFile.property.contentDigest"></a>

```go
ContentDigest *string
```

- *Type:* *string

The digest of the file source.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/awscc/1.112.0/docs/resources/sagemaker_model_package#content_digest SagemakerModelPackage#content_digest}

---

##### `ContentType`<sup>Optional</sup> <a name="ContentType" id="@cdktn/provider-awscc.sagemakerModelPackage.SagemakerModelPackageDriftCheckBaselinesExplainabilityConfigFile.property.contentType"></a>

```go
ContentType *string
```

- *Type:* *string

The type of content stored in the file source.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/awscc/1.112.0/docs/resources/sagemaker_model_package#content_type SagemakerModelPackage#content_type}

---

##### `S3Uri`<sup>Optional</sup> <a name="S3Uri" id="@cdktn/provider-awscc.sagemakerModelPackage.SagemakerModelPackageDriftCheckBaselinesExplainabilityConfigFile.property.s3Uri"></a>

```go
S3Uri *string
```

- *Type:* *string

The Amazon S3 URI for the file source.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/awscc/1.112.0/docs/resources/sagemaker_model_package#s3_uri SagemakerModelPackage#s3_uri}

---

### SagemakerModelPackageDriftCheckBaselinesExplainabilityConstraints <a name="SagemakerModelPackageDriftCheckBaselinesExplainabilityConstraints" id="@cdktn/provider-awscc.sagemakerModelPackage.SagemakerModelPackageDriftCheckBaselinesExplainabilityConstraints"></a>

#### Initializer <a name="Initializer" id="@cdktn/provider-awscc.sagemakerModelPackage.SagemakerModelPackageDriftCheckBaselinesExplainabilityConstraints.Initializer"></a>

```go
import "github.com/cdktn-io/cdktn-provider-awscc-go/sagemaker/v3/sagemakermodelpackage"

&sagemakermodelpackage.SagemakerModelPackageDriftCheckBaselinesExplainabilityConstraints {
	ContentDigest: *string,
	ContentType: *string,
	S3Uri: *string,
}
```

#### Properties <a name="Properties" id="Properties"></a>

| **Name** | **Type** | **Description** |
| --- | --- | --- |
| <code><a href="#@cdktn/provider-awscc.sagemakerModelPackage.SagemakerModelPackageDriftCheckBaselinesExplainabilityConstraints.property.contentDigest">ContentDigest</a></code> | <code>*string</code> | The digest of the metric source. |
| <code><a href="#@cdktn/provider-awscc.sagemakerModelPackage.SagemakerModelPackageDriftCheckBaselinesExplainabilityConstraints.property.contentType">ContentType</a></code> | <code>*string</code> | The type of content stored in the metric source. |
| <code><a href="#@cdktn/provider-awscc.sagemakerModelPackage.SagemakerModelPackageDriftCheckBaselinesExplainabilityConstraints.property.s3Uri">S3Uri</a></code> | <code>*string</code> | The Amazon S3 URI for the metric source. |

---

##### `ContentDigest`<sup>Optional</sup> <a name="ContentDigest" id="@cdktn/provider-awscc.sagemakerModelPackage.SagemakerModelPackageDriftCheckBaselinesExplainabilityConstraints.property.contentDigest"></a>

```go
ContentDigest *string
```

- *Type:* *string

The digest of the metric source.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/awscc/1.112.0/docs/resources/sagemaker_model_package#content_digest SagemakerModelPackage#content_digest}

---

##### `ContentType`<sup>Optional</sup> <a name="ContentType" id="@cdktn/provider-awscc.sagemakerModelPackage.SagemakerModelPackageDriftCheckBaselinesExplainabilityConstraints.property.contentType"></a>

```go
ContentType *string
```

- *Type:* *string

The type of content stored in the metric source.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/awscc/1.112.0/docs/resources/sagemaker_model_package#content_type SagemakerModelPackage#content_type}

---

##### `S3Uri`<sup>Optional</sup> <a name="S3Uri" id="@cdktn/provider-awscc.sagemakerModelPackage.SagemakerModelPackageDriftCheckBaselinesExplainabilityConstraints.property.s3Uri"></a>

```go
S3Uri *string
```

- *Type:* *string

The Amazon S3 URI for the metric source.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/awscc/1.112.0/docs/resources/sagemaker_model_package#s3_uri SagemakerModelPackage#s3_uri}

---

### SagemakerModelPackageDriftCheckBaselinesModelDataQuality <a name="SagemakerModelPackageDriftCheckBaselinesModelDataQuality" id="@cdktn/provider-awscc.sagemakerModelPackage.SagemakerModelPackageDriftCheckBaselinesModelDataQuality"></a>

#### Initializer <a name="Initializer" id="@cdktn/provider-awscc.sagemakerModelPackage.SagemakerModelPackageDriftCheckBaselinesModelDataQuality.Initializer"></a>

```go
import "github.com/cdktn-io/cdktn-provider-awscc-go/sagemaker/v3/sagemakermodelpackage"

&sagemakermodelpackage.SagemakerModelPackageDriftCheckBaselinesModelDataQuality {
	Constraints: github.com/cdktn-io/cdktn-provider-awscc-go/sagemaker/v3.sagemakerModelPackage.SagemakerModelPackageDriftCheckBaselinesModelDataQualityConstraints,
	Statistics: github.com/cdktn-io/cdktn-provider-awscc-go/sagemaker/v3.sagemakerModelPackage.SagemakerModelPackageDriftCheckBaselinesModelDataQualityStatistics,
}
```

#### Properties <a name="Properties" id="Properties"></a>

| **Name** | **Type** | **Description** |
| --- | --- | --- |
| <code><a href="#@cdktn/provider-awscc.sagemakerModelPackage.SagemakerModelPackageDriftCheckBaselinesModelDataQuality.property.constraints">Constraints</a></code> | <code><a href="#@cdktn/provider-awscc.sagemakerModelPackage.SagemakerModelPackageDriftCheckBaselinesModelDataQualityConstraints">SagemakerModelPackageDriftCheckBaselinesModelDataQualityConstraints</a></code> | Represents a Metric Source Object. |
| <code><a href="#@cdktn/provider-awscc.sagemakerModelPackage.SagemakerModelPackageDriftCheckBaselinesModelDataQuality.property.statistics">Statistics</a></code> | <code><a href="#@cdktn/provider-awscc.sagemakerModelPackage.SagemakerModelPackageDriftCheckBaselinesModelDataQualityStatistics">SagemakerModelPackageDriftCheckBaselinesModelDataQualityStatistics</a></code> | Represents a Metric Source Object. |

---

##### `Constraints`<sup>Optional</sup> <a name="Constraints" id="@cdktn/provider-awscc.sagemakerModelPackage.SagemakerModelPackageDriftCheckBaselinesModelDataQuality.property.constraints"></a>

```go
Constraints SagemakerModelPackageDriftCheckBaselinesModelDataQualityConstraints
```

- *Type:* <a href="#@cdktn/provider-awscc.sagemakerModelPackage.SagemakerModelPackageDriftCheckBaselinesModelDataQualityConstraints">SagemakerModelPackageDriftCheckBaselinesModelDataQualityConstraints</a>

Represents a Metric Source Object.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/awscc/1.112.0/docs/resources/sagemaker_model_package#constraints SagemakerModelPackage#constraints}

---

##### `Statistics`<sup>Optional</sup> <a name="Statistics" id="@cdktn/provider-awscc.sagemakerModelPackage.SagemakerModelPackageDriftCheckBaselinesModelDataQuality.property.statistics"></a>

```go
Statistics SagemakerModelPackageDriftCheckBaselinesModelDataQualityStatistics
```

- *Type:* <a href="#@cdktn/provider-awscc.sagemakerModelPackage.SagemakerModelPackageDriftCheckBaselinesModelDataQualityStatistics">SagemakerModelPackageDriftCheckBaselinesModelDataQualityStatistics</a>

Represents a Metric Source Object.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/awscc/1.112.0/docs/resources/sagemaker_model_package#statistics SagemakerModelPackage#statistics}

---

### SagemakerModelPackageDriftCheckBaselinesModelDataQualityConstraints <a name="SagemakerModelPackageDriftCheckBaselinesModelDataQualityConstraints" id="@cdktn/provider-awscc.sagemakerModelPackage.SagemakerModelPackageDriftCheckBaselinesModelDataQualityConstraints"></a>

#### Initializer <a name="Initializer" id="@cdktn/provider-awscc.sagemakerModelPackage.SagemakerModelPackageDriftCheckBaselinesModelDataQualityConstraints.Initializer"></a>

```go
import "github.com/cdktn-io/cdktn-provider-awscc-go/sagemaker/v3/sagemakermodelpackage"

&sagemakermodelpackage.SagemakerModelPackageDriftCheckBaselinesModelDataQualityConstraints {
	ContentDigest: *string,
	ContentType: *string,
	S3Uri: *string,
}
```

#### Properties <a name="Properties" id="Properties"></a>

| **Name** | **Type** | **Description** |
| --- | --- | --- |
| <code><a href="#@cdktn/provider-awscc.sagemakerModelPackage.SagemakerModelPackageDriftCheckBaselinesModelDataQualityConstraints.property.contentDigest">ContentDigest</a></code> | <code>*string</code> | The digest of the metric source. |
| <code><a href="#@cdktn/provider-awscc.sagemakerModelPackage.SagemakerModelPackageDriftCheckBaselinesModelDataQualityConstraints.property.contentType">ContentType</a></code> | <code>*string</code> | The type of content stored in the metric source. |
| <code><a href="#@cdktn/provider-awscc.sagemakerModelPackage.SagemakerModelPackageDriftCheckBaselinesModelDataQualityConstraints.property.s3Uri">S3Uri</a></code> | <code>*string</code> | The Amazon S3 URI for the metric source. |

---

##### `ContentDigest`<sup>Optional</sup> <a name="ContentDigest" id="@cdktn/provider-awscc.sagemakerModelPackage.SagemakerModelPackageDriftCheckBaselinesModelDataQualityConstraints.property.contentDigest"></a>

```go
ContentDigest *string
```

- *Type:* *string

The digest of the metric source.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/awscc/1.112.0/docs/resources/sagemaker_model_package#content_digest SagemakerModelPackage#content_digest}

---

##### `ContentType`<sup>Optional</sup> <a name="ContentType" id="@cdktn/provider-awscc.sagemakerModelPackage.SagemakerModelPackageDriftCheckBaselinesModelDataQualityConstraints.property.contentType"></a>

```go
ContentType *string
```

- *Type:* *string

The type of content stored in the metric source.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/awscc/1.112.0/docs/resources/sagemaker_model_package#content_type SagemakerModelPackage#content_type}

---

##### `S3Uri`<sup>Optional</sup> <a name="S3Uri" id="@cdktn/provider-awscc.sagemakerModelPackage.SagemakerModelPackageDriftCheckBaselinesModelDataQualityConstraints.property.s3Uri"></a>

```go
S3Uri *string
```

- *Type:* *string

The Amazon S3 URI for the metric source.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/awscc/1.112.0/docs/resources/sagemaker_model_package#s3_uri SagemakerModelPackage#s3_uri}

---

### SagemakerModelPackageDriftCheckBaselinesModelDataQualityStatistics <a name="SagemakerModelPackageDriftCheckBaselinesModelDataQualityStatistics" id="@cdktn/provider-awscc.sagemakerModelPackage.SagemakerModelPackageDriftCheckBaselinesModelDataQualityStatistics"></a>

#### Initializer <a name="Initializer" id="@cdktn/provider-awscc.sagemakerModelPackage.SagemakerModelPackageDriftCheckBaselinesModelDataQualityStatistics.Initializer"></a>

```go
import "github.com/cdktn-io/cdktn-provider-awscc-go/sagemaker/v3/sagemakermodelpackage"

&sagemakermodelpackage.SagemakerModelPackageDriftCheckBaselinesModelDataQualityStatistics {
	ContentDigest: *string,
	ContentType: *string,
	S3Uri: *string,
}
```

#### Properties <a name="Properties" id="Properties"></a>

| **Name** | **Type** | **Description** |
| --- | --- | --- |
| <code><a href="#@cdktn/provider-awscc.sagemakerModelPackage.SagemakerModelPackageDriftCheckBaselinesModelDataQualityStatistics.property.contentDigest">ContentDigest</a></code> | <code>*string</code> | The digest of the metric source. |
| <code><a href="#@cdktn/provider-awscc.sagemakerModelPackage.SagemakerModelPackageDriftCheckBaselinesModelDataQualityStatistics.property.contentType">ContentType</a></code> | <code>*string</code> | The type of content stored in the metric source. |
| <code><a href="#@cdktn/provider-awscc.sagemakerModelPackage.SagemakerModelPackageDriftCheckBaselinesModelDataQualityStatistics.property.s3Uri">S3Uri</a></code> | <code>*string</code> | The Amazon S3 URI for the metric source. |

---

##### `ContentDigest`<sup>Optional</sup> <a name="ContentDigest" id="@cdktn/provider-awscc.sagemakerModelPackage.SagemakerModelPackageDriftCheckBaselinesModelDataQualityStatistics.property.contentDigest"></a>

```go
ContentDigest *string
```

- *Type:* *string

The digest of the metric source.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/awscc/1.112.0/docs/resources/sagemaker_model_package#content_digest SagemakerModelPackage#content_digest}

---

##### `ContentType`<sup>Optional</sup> <a name="ContentType" id="@cdktn/provider-awscc.sagemakerModelPackage.SagemakerModelPackageDriftCheckBaselinesModelDataQualityStatistics.property.contentType"></a>

```go
ContentType *string
```

- *Type:* *string

The type of content stored in the metric source.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/awscc/1.112.0/docs/resources/sagemaker_model_package#content_type SagemakerModelPackage#content_type}

---

##### `S3Uri`<sup>Optional</sup> <a name="S3Uri" id="@cdktn/provider-awscc.sagemakerModelPackage.SagemakerModelPackageDriftCheckBaselinesModelDataQualityStatistics.property.s3Uri"></a>

```go
S3Uri *string
```

- *Type:* *string

The Amazon S3 URI for the metric source.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/awscc/1.112.0/docs/resources/sagemaker_model_package#s3_uri SagemakerModelPackage#s3_uri}

---

### SagemakerModelPackageDriftCheckBaselinesModelQuality <a name="SagemakerModelPackageDriftCheckBaselinesModelQuality" id="@cdktn/provider-awscc.sagemakerModelPackage.SagemakerModelPackageDriftCheckBaselinesModelQuality"></a>

#### Initializer <a name="Initializer" id="@cdktn/provider-awscc.sagemakerModelPackage.SagemakerModelPackageDriftCheckBaselinesModelQuality.Initializer"></a>

```go
import "github.com/cdktn-io/cdktn-provider-awscc-go/sagemaker/v3/sagemakermodelpackage"

&sagemakermodelpackage.SagemakerModelPackageDriftCheckBaselinesModelQuality {
	Constraints: github.com/cdktn-io/cdktn-provider-awscc-go/sagemaker/v3.sagemakerModelPackage.SagemakerModelPackageDriftCheckBaselinesModelQualityConstraints,
	Statistics: github.com/cdktn-io/cdktn-provider-awscc-go/sagemaker/v3.sagemakerModelPackage.SagemakerModelPackageDriftCheckBaselinesModelQualityStatistics,
}
```

#### Properties <a name="Properties" id="Properties"></a>

| **Name** | **Type** | **Description** |
| --- | --- | --- |
| <code><a href="#@cdktn/provider-awscc.sagemakerModelPackage.SagemakerModelPackageDriftCheckBaselinesModelQuality.property.constraints">Constraints</a></code> | <code><a href="#@cdktn/provider-awscc.sagemakerModelPackage.SagemakerModelPackageDriftCheckBaselinesModelQualityConstraints">SagemakerModelPackageDriftCheckBaselinesModelQualityConstraints</a></code> | Represents a Metric Source Object. |
| <code><a href="#@cdktn/provider-awscc.sagemakerModelPackage.SagemakerModelPackageDriftCheckBaselinesModelQuality.property.statistics">Statistics</a></code> | <code><a href="#@cdktn/provider-awscc.sagemakerModelPackage.SagemakerModelPackageDriftCheckBaselinesModelQualityStatistics">SagemakerModelPackageDriftCheckBaselinesModelQualityStatistics</a></code> | Represents a Metric Source Object. |

---

##### `Constraints`<sup>Optional</sup> <a name="Constraints" id="@cdktn/provider-awscc.sagemakerModelPackage.SagemakerModelPackageDriftCheckBaselinesModelQuality.property.constraints"></a>

```go
Constraints SagemakerModelPackageDriftCheckBaselinesModelQualityConstraints
```

- *Type:* <a href="#@cdktn/provider-awscc.sagemakerModelPackage.SagemakerModelPackageDriftCheckBaselinesModelQualityConstraints">SagemakerModelPackageDriftCheckBaselinesModelQualityConstraints</a>

Represents a Metric Source Object.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/awscc/1.112.0/docs/resources/sagemaker_model_package#constraints SagemakerModelPackage#constraints}

---

##### `Statistics`<sup>Optional</sup> <a name="Statistics" id="@cdktn/provider-awscc.sagemakerModelPackage.SagemakerModelPackageDriftCheckBaselinesModelQuality.property.statistics"></a>

```go
Statistics SagemakerModelPackageDriftCheckBaselinesModelQualityStatistics
```

- *Type:* <a href="#@cdktn/provider-awscc.sagemakerModelPackage.SagemakerModelPackageDriftCheckBaselinesModelQualityStatistics">SagemakerModelPackageDriftCheckBaselinesModelQualityStatistics</a>

Represents a Metric Source Object.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/awscc/1.112.0/docs/resources/sagemaker_model_package#statistics SagemakerModelPackage#statistics}

---

### SagemakerModelPackageDriftCheckBaselinesModelQualityConstraints <a name="SagemakerModelPackageDriftCheckBaselinesModelQualityConstraints" id="@cdktn/provider-awscc.sagemakerModelPackage.SagemakerModelPackageDriftCheckBaselinesModelQualityConstraints"></a>

#### Initializer <a name="Initializer" id="@cdktn/provider-awscc.sagemakerModelPackage.SagemakerModelPackageDriftCheckBaselinesModelQualityConstraints.Initializer"></a>

```go
import "github.com/cdktn-io/cdktn-provider-awscc-go/sagemaker/v3/sagemakermodelpackage"

&sagemakermodelpackage.SagemakerModelPackageDriftCheckBaselinesModelQualityConstraints {
	ContentDigest: *string,
	ContentType: *string,
	S3Uri: *string,
}
```

#### Properties <a name="Properties" id="Properties"></a>

| **Name** | **Type** | **Description** |
| --- | --- | --- |
| <code><a href="#@cdktn/provider-awscc.sagemakerModelPackage.SagemakerModelPackageDriftCheckBaselinesModelQualityConstraints.property.contentDigest">ContentDigest</a></code> | <code>*string</code> | The digest of the metric source. |
| <code><a href="#@cdktn/provider-awscc.sagemakerModelPackage.SagemakerModelPackageDriftCheckBaselinesModelQualityConstraints.property.contentType">ContentType</a></code> | <code>*string</code> | The type of content stored in the metric source. |
| <code><a href="#@cdktn/provider-awscc.sagemakerModelPackage.SagemakerModelPackageDriftCheckBaselinesModelQualityConstraints.property.s3Uri">S3Uri</a></code> | <code>*string</code> | The Amazon S3 URI for the metric source. |

---

##### `ContentDigest`<sup>Optional</sup> <a name="ContentDigest" id="@cdktn/provider-awscc.sagemakerModelPackage.SagemakerModelPackageDriftCheckBaselinesModelQualityConstraints.property.contentDigest"></a>

```go
ContentDigest *string
```

- *Type:* *string

The digest of the metric source.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/awscc/1.112.0/docs/resources/sagemaker_model_package#content_digest SagemakerModelPackage#content_digest}

---

##### `ContentType`<sup>Optional</sup> <a name="ContentType" id="@cdktn/provider-awscc.sagemakerModelPackage.SagemakerModelPackageDriftCheckBaselinesModelQualityConstraints.property.contentType"></a>

```go
ContentType *string
```

- *Type:* *string

The type of content stored in the metric source.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/awscc/1.112.0/docs/resources/sagemaker_model_package#content_type SagemakerModelPackage#content_type}

---

##### `S3Uri`<sup>Optional</sup> <a name="S3Uri" id="@cdktn/provider-awscc.sagemakerModelPackage.SagemakerModelPackageDriftCheckBaselinesModelQualityConstraints.property.s3Uri"></a>

```go
S3Uri *string
```

- *Type:* *string

The Amazon S3 URI for the metric source.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/awscc/1.112.0/docs/resources/sagemaker_model_package#s3_uri SagemakerModelPackage#s3_uri}

---

### SagemakerModelPackageDriftCheckBaselinesModelQualityStatistics <a name="SagemakerModelPackageDriftCheckBaselinesModelQualityStatistics" id="@cdktn/provider-awscc.sagemakerModelPackage.SagemakerModelPackageDriftCheckBaselinesModelQualityStatistics"></a>

#### Initializer <a name="Initializer" id="@cdktn/provider-awscc.sagemakerModelPackage.SagemakerModelPackageDriftCheckBaselinesModelQualityStatistics.Initializer"></a>

```go
import "github.com/cdktn-io/cdktn-provider-awscc-go/sagemaker/v3/sagemakermodelpackage"

&sagemakermodelpackage.SagemakerModelPackageDriftCheckBaselinesModelQualityStatistics {
	ContentDigest: *string,
	ContentType: *string,
	S3Uri: *string,
}
```

#### Properties <a name="Properties" id="Properties"></a>

| **Name** | **Type** | **Description** |
| --- | --- | --- |
| <code><a href="#@cdktn/provider-awscc.sagemakerModelPackage.SagemakerModelPackageDriftCheckBaselinesModelQualityStatistics.property.contentDigest">ContentDigest</a></code> | <code>*string</code> | The digest of the metric source. |
| <code><a href="#@cdktn/provider-awscc.sagemakerModelPackage.SagemakerModelPackageDriftCheckBaselinesModelQualityStatistics.property.contentType">ContentType</a></code> | <code>*string</code> | The type of content stored in the metric source. |
| <code><a href="#@cdktn/provider-awscc.sagemakerModelPackage.SagemakerModelPackageDriftCheckBaselinesModelQualityStatistics.property.s3Uri">S3Uri</a></code> | <code>*string</code> | The Amazon S3 URI for the metric source. |

---

##### `ContentDigest`<sup>Optional</sup> <a name="ContentDigest" id="@cdktn/provider-awscc.sagemakerModelPackage.SagemakerModelPackageDriftCheckBaselinesModelQualityStatistics.property.contentDigest"></a>

```go
ContentDigest *string
```

- *Type:* *string

The digest of the metric source.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/awscc/1.112.0/docs/resources/sagemaker_model_package#content_digest SagemakerModelPackage#content_digest}

---

##### `ContentType`<sup>Optional</sup> <a name="ContentType" id="@cdktn/provider-awscc.sagemakerModelPackage.SagemakerModelPackageDriftCheckBaselinesModelQualityStatistics.property.contentType"></a>

```go
ContentType *string
```

- *Type:* *string

The type of content stored in the metric source.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/awscc/1.112.0/docs/resources/sagemaker_model_package#content_type SagemakerModelPackage#content_type}

---

##### `S3Uri`<sup>Optional</sup> <a name="S3Uri" id="@cdktn/provider-awscc.sagemakerModelPackage.SagemakerModelPackageDriftCheckBaselinesModelQualityStatistics.property.s3Uri"></a>

```go
S3Uri *string
```

- *Type:* *string

The Amazon S3 URI for the metric source.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/awscc/1.112.0/docs/resources/sagemaker_model_package#s3_uri SagemakerModelPackage#s3_uri}

---

### SagemakerModelPackageInferenceSpecification <a name="SagemakerModelPackageInferenceSpecification" id="@cdktn/provider-awscc.sagemakerModelPackage.SagemakerModelPackageInferenceSpecification"></a>

#### Initializer <a name="Initializer" id="@cdktn/provider-awscc.sagemakerModelPackage.SagemakerModelPackageInferenceSpecification.Initializer"></a>

```go
import "github.com/cdktn-io/cdktn-provider-awscc-go/sagemaker/v3/sagemakermodelpackage"

&sagemakermodelpackage.SagemakerModelPackageInferenceSpecification {
	Containers: interface{},
	SupportedContentTypes: *[]*string,
	SupportedRealtimeInferenceInstanceTypes: *[]*string,
	SupportedResponseMimeTypes: *[]*string,
	SupportedTransformInstanceTypes: *[]*string,
}
```

#### Properties <a name="Properties" id="Properties"></a>

| **Name** | **Type** | **Description** |
| --- | --- | --- |
| <code><a href="#@cdktn/provider-awscc.sagemakerModelPackage.SagemakerModelPackageInferenceSpecification.property.containers">Containers</a></code> | <code>interface{}</code> | The Amazon ECR registry path of the Docker image that contains the inference code. |
| <code><a href="#@cdktn/provider-awscc.sagemakerModelPackage.SagemakerModelPackageInferenceSpecification.property.supportedContentTypes">SupportedContentTypes</a></code> | <code>*[]*string</code> | The supported MIME types for the input data. |
| <code><a href="#@cdktn/provider-awscc.sagemakerModelPackage.SagemakerModelPackageInferenceSpecification.property.supportedRealtimeInferenceInstanceTypes">SupportedRealtimeInferenceInstanceTypes</a></code> | <code>*[]*string</code> | A list of the instance types that are used to generate inferences in real-time. |
| <code><a href="#@cdktn/provider-awscc.sagemakerModelPackage.SagemakerModelPackageInferenceSpecification.property.supportedResponseMimeTypes">SupportedResponseMimeTypes</a></code> | <code>*[]*string</code> | The supported MIME types for the output data. |
| <code><a href="#@cdktn/provider-awscc.sagemakerModelPackage.SagemakerModelPackageInferenceSpecification.property.supportedTransformInstanceTypes">SupportedTransformInstanceTypes</a></code> | <code>*[]*string</code> | A list of the instance types on which a transformation job can be run or on which an endpoint can be deployed. |

---

##### `Containers`<sup>Optional</sup> <a name="Containers" id="@cdktn/provider-awscc.sagemakerModelPackage.SagemakerModelPackageInferenceSpecification.property.containers"></a>

```go
Containers interface{}
```

- *Type:* interface{}

The Amazon ECR registry path of the Docker image that contains the inference code.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/awscc/1.112.0/docs/resources/sagemaker_model_package#containers SagemakerModelPackage#containers}

---

##### `SupportedContentTypes`<sup>Optional</sup> <a name="SupportedContentTypes" id="@cdktn/provider-awscc.sagemakerModelPackage.SagemakerModelPackageInferenceSpecification.property.supportedContentTypes"></a>

```go
SupportedContentTypes *[]*string
```

- *Type:* *[]*string

The supported MIME types for the input data.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/awscc/1.112.0/docs/resources/sagemaker_model_package#supported_content_types SagemakerModelPackage#supported_content_types}

---

##### `SupportedRealtimeInferenceInstanceTypes`<sup>Optional</sup> <a name="SupportedRealtimeInferenceInstanceTypes" id="@cdktn/provider-awscc.sagemakerModelPackage.SagemakerModelPackageInferenceSpecification.property.supportedRealtimeInferenceInstanceTypes"></a>

```go
SupportedRealtimeInferenceInstanceTypes *[]*string
```

- *Type:* *[]*string

A list of the instance types that are used to generate inferences in real-time.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/awscc/1.112.0/docs/resources/sagemaker_model_package#supported_realtime_inference_instance_types SagemakerModelPackage#supported_realtime_inference_instance_types}

---

##### `SupportedResponseMimeTypes`<sup>Optional</sup> <a name="SupportedResponseMimeTypes" id="@cdktn/provider-awscc.sagemakerModelPackage.SagemakerModelPackageInferenceSpecification.property.supportedResponseMimeTypes"></a>

```go
SupportedResponseMimeTypes *[]*string
```

- *Type:* *[]*string

The supported MIME types for the output data.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/awscc/1.112.0/docs/resources/sagemaker_model_package#supported_response_mime_types SagemakerModelPackage#supported_response_mime_types}

---

##### `SupportedTransformInstanceTypes`<sup>Optional</sup> <a name="SupportedTransformInstanceTypes" id="@cdktn/provider-awscc.sagemakerModelPackage.SagemakerModelPackageInferenceSpecification.property.supportedTransformInstanceTypes"></a>

```go
SupportedTransformInstanceTypes *[]*string
```

- *Type:* *[]*string

A list of the instance types on which a transformation job can be run or on which an endpoint can be deployed.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/awscc/1.112.0/docs/resources/sagemaker_model_package#supported_transform_instance_types SagemakerModelPackage#supported_transform_instance_types}

---

### SagemakerModelPackageInferenceSpecificationContainers <a name="SagemakerModelPackageInferenceSpecificationContainers" id="@cdktn/provider-awscc.sagemakerModelPackage.SagemakerModelPackageInferenceSpecificationContainers"></a>

#### Initializer <a name="Initializer" id="@cdktn/provider-awscc.sagemakerModelPackage.SagemakerModelPackageInferenceSpecificationContainers.Initializer"></a>

```go
import "github.com/cdktn-io/cdktn-provider-awscc-go/sagemaker/v3/sagemakermodelpackage"

&sagemakermodelpackage.SagemakerModelPackageInferenceSpecificationContainers {
	ContainerHostname: *string,
	Environment: *map[string]*string,
	Framework: *string,
	FrameworkVersion: *string,
	Image: *string,
	ImageDigest: *string,
	ModelDataSource: github.com/cdktn-io/cdktn-provider-awscc-go/sagemaker/v3.sagemakerModelPackage.SagemakerModelPackageInferenceSpecificationContainersModelDataSource,
	ModelDataUrl: *string,
	ModelInput: github.com/cdktn-io/cdktn-provider-awscc-go/sagemaker/v3.sagemakerModelPackage.SagemakerModelPackageInferenceSpecificationContainersModelInput,
	NearestModelName: *string,
}
```

#### Properties <a name="Properties" id="Properties"></a>

| **Name** | **Type** | **Description** |
| --- | --- | --- |
| <code><a href="#@cdktn/provider-awscc.sagemakerModelPackage.SagemakerModelPackageInferenceSpecificationContainers.property.containerHostname">ContainerHostname</a></code> | <code>*string</code> | The DNS host name for the Docker container. |
| <code><a href="#@cdktn/provider-awscc.sagemakerModelPackage.SagemakerModelPackageInferenceSpecificationContainers.property.environment">Environment</a></code> | <code>*map[string]*string</code> | Sets the environment variables in the Docker container. |
| <code><a href="#@cdktn/provider-awscc.sagemakerModelPackage.SagemakerModelPackageInferenceSpecificationContainers.property.framework">Framework</a></code> | <code>*string</code> | The machine learning framework of the model package container image. |
| <code><a href="#@cdktn/provider-awscc.sagemakerModelPackage.SagemakerModelPackageInferenceSpecificationContainers.property.frameworkVersion">FrameworkVersion</a></code> | <code>*string</code> | The framework version of the Model Package Container Image. |
| <code><a href="#@cdktn/provider-awscc.sagemakerModelPackage.SagemakerModelPackageInferenceSpecificationContainers.property.image">Image</a></code> | <code>*string</code> | The Amazon EC2 Container Registry (Amazon ECR) path where inference code is stored. |
| <code><a href="#@cdktn/provider-awscc.sagemakerModelPackage.SagemakerModelPackageInferenceSpecificationContainers.property.imageDigest">ImageDigest</a></code> | <code>*string</code> | An MD5 hash of the training algorithm that identifies the Docker image used for training. |
| <code><a href="#@cdktn/provider-awscc.sagemakerModelPackage.SagemakerModelPackageInferenceSpecificationContainers.property.modelDataSource">ModelDataSource</a></code> | <code><a href="#@cdktn/provider-awscc.sagemakerModelPackage.SagemakerModelPackageInferenceSpecificationContainersModelDataSource">SagemakerModelPackageInferenceSpecificationContainersModelDataSource</a></code> | Specifies the location of ML model data to deploy during endpoint creation. |
| <code><a href="#@cdktn/provider-awscc.sagemakerModelPackage.SagemakerModelPackageInferenceSpecificationContainers.property.modelDataUrl">ModelDataUrl</a></code> | <code>*string</code> | A structure with Model Input details. |
| <code><a href="#@cdktn/provider-awscc.sagemakerModelPackage.SagemakerModelPackageInferenceSpecificationContainers.property.modelInput">ModelInput</a></code> | <code><a href="#@cdktn/provider-awscc.sagemakerModelPackage.SagemakerModelPackageInferenceSpecificationContainersModelInput">SagemakerModelPackageInferenceSpecificationContainersModelInput</a></code> | Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/awscc/1.112.0/docs/resources/sagemaker_model_package#model_input SagemakerModelPackage#model_input}. |
| <code><a href="#@cdktn/provider-awscc.sagemakerModelPackage.SagemakerModelPackageInferenceSpecificationContainers.property.nearestModelName">NearestModelName</a></code> | <code>*string</code> | The name of a pre-trained machine learning benchmarked by Amazon SageMaker Inference Recommender model that matches your model. |

---

##### `ContainerHostname`<sup>Optional</sup> <a name="ContainerHostname" id="@cdktn/provider-awscc.sagemakerModelPackage.SagemakerModelPackageInferenceSpecificationContainers.property.containerHostname"></a>

```go
ContainerHostname *string
```

- *Type:* *string

The DNS host name for the Docker container.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/awscc/1.112.0/docs/resources/sagemaker_model_package#container_hostname SagemakerModelPackage#container_hostname}

---

##### `Environment`<sup>Optional</sup> <a name="Environment" id="@cdktn/provider-awscc.sagemakerModelPackage.SagemakerModelPackageInferenceSpecificationContainers.property.environment"></a>

```go
Environment *map[string]*string
```

- *Type:* *map[string]*string

Sets the environment variables in the Docker container.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/awscc/1.112.0/docs/resources/sagemaker_model_package#environment SagemakerModelPackage#environment}

---

##### `Framework`<sup>Optional</sup> <a name="Framework" id="@cdktn/provider-awscc.sagemakerModelPackage.SagemakerModelPackageInferenceSpecificationContainers.property.framework"></a>

```go
Framework *string
```

- *Type:* *string

The machine learning framework of the model package container image.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/awscc/1.112.0/docs/resources/sagemaker_model_package#framework SagemakerModelPackage#framework}

---

##### `FrameworkVersion`<sup>Optional</sup> <a name="FrameworkVersion" id="@cdktn/provider-awscc.sagemakerModelPackage.SagemakerModelPackageInferenceSpecificationContainers.property.frameworkVersion"></a>

```go
FrameworkVersion *string
```

- *Type:* *string

The framework version of the Model Package Container Image.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/awscc/1.112.0/docs/resources/sagemaker_model_package#framework_version SagemakerModelPackage#framework_version}

---

##### `Image`<sup>Optional</sup> <a name="Image" id="@cdktn/provider-awscc.sagemakerModelPackage.SagemakerModelPackageInferenceSpecificationContainers.property.image"></a>

```go
Image *string
```

- *Type:* *string

The Amazon EC2 Container Registry (Amazon ECR) path where inference code is stored.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/awscc/1.112.0/docs/resources/sagemaker_model_package#image SagemakerModelPackage#image}

---

##### `ImageDigest`<sup>Optional</sup> <a name="ImageDigest" id="@cdktn/provider-awscc.sagemakerModelPackage.SagemakerModelPackageInferenceSpecificationContainers.property.imageDigest"></a>

```go
ImageDigest *string
```

- *Type:* *string

An MD5 hash of the training algorithm that identifies the Docker image used for training.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/awscc/1.112.0/docs/resources/sagemaker_model_package#image_digest SagemakerModelPackage#image_digest}

---

##### `ModelDataSource`<sup>Optional</sup> <a name="ModelDataSource" id="@cdktn/provider-awscc.sagemakerModelPackage.SagemakerModelPackageInferenceSpecificationContainers.property.modelDataSource"></a>

```go
ModelDataSource SagemakerModelPackageInferenceSpecificationContainersModelDataSource
```

- *Type:* <a href="#@cdktn/provider-awscc.sagemakerModelPackage.SagemakerModelPackageInferenceSpecificationContainersModelDataSource">SagemakerModelPackageInferenceSpecificationContainersModelDataSource</a>

Specifies the location of ML model data to deploy during endpoint creation.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/awscc/1.112.0/docs/resources/sagemaker_model_package#model_data_source SagemakerModelPackage#model_data_source}

---

##### `ModelDataUrl`<sup>Optional</sup> <a name="ModelDataUrl" id="@cdktn/provider-awscc.sagemakerModelPackage.SagemakerModelPackageInferenceSpecificationContainers.property.modelDataUrl"></a>

```go
ModelDataUrl *string
```

- *Type:* *string

A structure with Model Input details.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/awscc/1.112.0/docs/resources/sagemaker_model_package#model_data_url SagemakerModelPackage#model_data_url}

---

##### `ModelInput`<sup>Optional</sup> <a name="ModelInput" id="@cdktn/provider-awscc.sagemakerModelPackage.SagemakerModelPackageInferenceSpecificationContainers.property.modelInput"></a>

```go
ModelInput SagemakerModelPackageInferenceSpecificationContainersModelInput
```

- *Type:* <a href="#@cdktn/provider-awscc.sagemakerModelPackage.SagemakerModelPackageInferenceSpecificationContainersModelInput">SagemakerModelPackageInferenceSpecificationContainersModelInput</a>

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/awscc/1.112.0/docs/resources/sagemaker_model_package#model_input SagemakerModelPackage#model_input}.

---

##### `NearestModelName`<sup>Optional</sup> <a name="NearestModelName" id="@cdktn/provider-awscc.sagemakerModelPackage.SagemakerModelPackageInferenceSpecificationContainers.property.nearestModelName"></a>

```go
NearestModelName *string
```

- *Type:* *string

The name of a pre-trained machine learning benchmarked by Amazon SageMaker Inference Recommender model that matches your model.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/awscc/1.112.0/docs/resources/sagemaker_model_package#nearest_model_name SagemakerModelPackage#nearest_model_name}

---

### SagemakerModelPackageInferenceSpecificationContainersModelDataSource <a name="SagemakerModelPackageInferenceSpecificationContainersModelDataSource" id="@cdktn/provider-awscc.sagemakerModelPackage.SagemakerModelPackageInferenceSpecificationContainersModelDataSource"></a>

#### Initializer <a name="Initializer" id="@cdktn/provider-awscc.sagemakerModelPackage.SagemakerModelPackageInferenceSpecificationContainersModelDataSource.Initializer"></a>

```go
import "github.com/cdktn-io/cdktn-provider-awscc-go/sagemaker/v3/sagemakermodelpackage"

&sagemakermodelpackage.SagemakerModelPackageInferenceSpecificationContainersModelDataSource {
	S3DataSource: github.com/cdktn-io/cdktn-provider-awscc-go/sagemaker/v3.sagemakerModelPackage.SagemakerModelPackageInferenceSpecificationContainersModelDataSourceS3DataSource,
}
```

#### Properties <a name="Properties" id="Properties"></a>

| **Name** | **Type** | **Description** |
| --- | --- | --- |
| <code><a href="#@cdktn/provider-awscc.sagemakerModelPackage.SagemakerModelPackageInferenceSpecificationContainersModelDataSource.property.s3DataSource">S3DataSource</a></code> | <code><a href="#@cdktn/provider-awscc.sagemakerModelPackage.SagemakerModelPackageInferenceSpecificationContainersModelDataSourceS3DataSource">SagemakerModelPackageInferenceSpecificationContainersModelDataSourceS3DataSource</a></code> | Specifies the S3 location of ML model data to deploy. |

---

##### `S3DataSource`<sup>Optional</sup> <a name="S3DataSource" id="@cdktn/provider-awscc.sagemakerModelPackage.SagemakerModelPackageInferenceSpecificationContainersModelDataSource.property.s3DataSource"></a>

```go
S3DataSource SagemakerModelPackageInferenceSpecificationContainersModelDataSourceS3DataSource
```

- *Type:* <a href="#@cdktn/provider-awscc.sagemakerModelPackage.SagemakerModelPackageInferenceSpecificationContainersModelDataSourceS3DataSource">SagemakerModelPackageInferenceSpecificationContainersModelDataSourceS3DataSource</a>

Specifies the S3 location of ML model data to deploy.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/awscc/1.112.0/docs/resources/sagemaker_model_package#s3_data_source SagemakerModelPackage#s3_data_source}

---

### SagemakerModelPackageInferenceSpecificationContainersModelDataSourceS3DataSource <a name="SagemakerModelPackageInferenceSpecificationContainersModelDataSourceS3DataSource" id="@cdktn/provider-awscc.sagemakerModelPackage.SagemakerModelPackageInferenceSpecificationContainersModelDataSourceS3DataSource"></a>

#### Initializer <a name="Initializer" id="@cdktn/provider-awscc.sagemakerModelPackage.SagemakerModelPackageInferenceSpecificationContainersModelDataSourceS3DataSource.Initializer"></a>

```go
import "github.com/cdktn-io/cdktn-provider-awscc-go/sagemaker/v3/sagemakermodelpackage"

&sagemakermodelpackage.SagemakerModelPackageInferenceSpecificationContainersModelDataSourceS3DataSource {
	CompressionType: *string,
	ModelAccessConfig: github.com/cdktn-io/cdktn-provider-awscc-go/sagemaker/v3.sagemakerModelPackage.SagemakerModelPackageInferenceSpecificationContainersModelDataSourceS3DataSourceModelAccessConfig,
	S3DataType: *string,
	S3Uri: *string,
}
```

#### Properties <a name="Properties" id="Properties"></a>

| **Name** | **Type** | **Description** |
| --- | --- | --- |
| <code><a href="#@cdktn/provider-awscc.sagemakerModelPackage.SagemakerModelPackageInferenceSpecificationContainersModelDataSourceS3DataSource.property.compressionType">CompressionType</a></code> | <code>*string</code> | Specifies how the ML model data is prepared. |
| <code><a href="#@cdktn/provider-awscc.sagemakerModelPackage.SagemakerModelPackageInferenceSpecificationContainersModelDataSourceS3DataSource.property.modelAccessConfig">ModelAccessConfig</a></code> | <code><a href="#@cdktn/provider-awscc.sagemakerModelPackage.SagemakerModelPackageInferenceSpecificationContainersModelDataSourceS3DataSourceModelAccessConfig">SagemakerModelPackageInferenceSpecificationContainersModelDataSourceS3DataSourceModelAccessConfig</a></code> | Specifies the access configuration file for the ML model. |
| <code><a href="#@cdktn/provider-awscc.sagemakerModelPackage.SagemakerModelPackageInferenceSpecificationContainersModelDataSourceS3DataSource.property.s3DataType">S3DataType</a></code> | <code>*string</code> | Specifies the type of ML model data to deploy. |
| <code><a href="#@cdktn/provider-awscc.sagemakerModelPackage.SagemakerModelPackageInferenceSpecificationContainersModelDataSourceS3DataSource.property.s3Uri">S3Uri</a></code> | <code>*string</code> | Specifies the S3 path of ML model data to deploy. |

---

##### `CompressionType`<sup>Optional</sup> <a name="CompressionType" id="@cdktn/provider-awscc.sagemakerModelPackage.SagemakerModelPackageInferenceSpecificationContainersModelDataSourceS3DataSource.property.compressionType"></a>

```go
CompressionType *string
```

- *Type:* *string

Specifies how the ML model data is prepared.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/awscc/1.112.0/docs/resources/sagemaker_model_package#compression_type SagemakerModelPackage#compression_type}

---

##### `ModelAccessConfig`<sup>Optional</sup> <a name="ModelAccessConfig" id="@cdktn/provider-awscc.sagemakerModelPackage.SagemakerModelPackageInferenceSpecificationContainersModelDataSourceS3DataSource.property.modelAccessConfig"></a>

```go
ModelAccessConfig SagemakerModelPackageInferenceSpecificationContainersModelDataSourceS3DataSourceModelAccessConfig
```

- *Type:* <a href="#@cdktn/provider-awscc.sagemakerModelPackage.SagemakerModelPackageInferenceSpecificationContainersModelDataSourceS3DataSourceModelAccessConfig">SagemakerModelPackageInferenceSpecificationContainersModelDataSourceS3DataSourceModelAccessConfig</a>

Specifies the access configuration file for the ML model.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/awscc/1.112.0/docs/resources/sagemaker_model_package#model_access_config SagemakerModelPackage#model_access_config}

---

##### `S3DataType`<sup>Optional</sup> <a name="S3DataType" id="@cdktn/provider-awscc.sagemakerModelPackage.SagemakerModelPackageInferenceSpecificationContainersModelDataSourceS3DataSource.property.s3DataType"></a>

```go
S3DataType *string
```

- *Type:* *string

Specifies the type of ML model data to deploy.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/awscc/1.112.0/docs/resources/sagemaker_model_package#s3_data_type SagemakerModelPackage#s3_data_type}

---

##### `S3Uri`<sup>Optional</sup> <a name="S3Uri" id="@cdktn/provider-awscc.sagemakerModelPackage.SagemakerModelPackageInferenceSpecificationContainersModelDataSourceS3DataSource.property.s3Uri"></a>

```go
S3Uri *string
```

- *Type:* *string

Specifies the S3 path of ML model data to deploy.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/awscc/1.112.0/docs/resources/sagemaker_model_package#s3_uri SagemakerModelPackage#s3_uri}

---

### SagemakerModelPackageInferenceSpecificationContainersModelDataSourceS3DataSourceModelAccessConfig <a name="SagemakerModelPackageInferenceSpecificationContainersModelDataSourceS3DataSourceModelAccessConfig" id="@cdktn/provider-awscc.sagemakerModelPackage.SagemakerModelPackageInferenceSpecificationContainersModelDataSourceS3DataSourceModelAccessConfig"></a>

#### Initializer <a name="Initializer" id="@cdktn/provider-awscc.sagemakerModelPackage.SagemakerModelPackageInferenceSpecificationContainersModelDataSourceS3DataSourceModelAccessConfig.Initializer"></a>

```go
import "github.com/cdktn-io/cdktn-provider-awscc-go/sagemaker/v3/sagemakermodelpackage"

&sagemakermodelpackage.SagemakerModelPackageInferenceSpecificationContainersModelDataSourceS3DataSourceModelAccessConfig {
	AcceptEula: interface{},
}
```

#### Properties <a name="Properties" id="Properties"></a>

| **Name** | **Type** | **Description** |
| --- | --- | --- |
| <code><a href="#@cdktn/provider-awscc.sagemakerModelPackage.SagemakerModelPackageInferenceSpecificationContainersModelDataSourceS3DataSourceModelAccessConfig.property.acceptEula">AcceptEula</a></code> | <code>interface{}</code> | Specifies agreement to the model end-user license agreement (EULA). |

---

##### `AcceptEula`<sup>Optional</sup> <a name="AcceptEula" id="@cdktn/provider-awscc.sagemakerModelPackage.SagemakerModelPackageInferenceSpecificationContainersModelDataSourceS3DataSourceModelAccessConfig.property.acceptEula"></a>

```go
AcceptEula interface{}
```

- *Type:* interface{}

Specifies agreement to the model end-user license agreement (EULA).

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/awscc/1.112.0/docs/resources/sagemaker_model_package#accept_eula SagemakerModelPackage#accept_eula}

---

### SagemakerModelPackageInferenceSpecificationContainersModelInput <a name="SagemakerModelPackageInferenceSpecificationContainersModelInput" id="@cdktn/provider-awscc.sagemakerModelPackage.SagemakerModelPackageInferenceSpecificationContainersModelInput"></a>

#### Initializer <a name="Initializer" id="@cdktn/provider-awscc.sagemakerModelPackage.SagemakerModelPackageInferenceSpecificationContainersModelInput.Initializer"></a>

```go
import "github.com/cdktn-io/cdktn-provider-awscc-go/sagemaker/v3/sagemakermodelpackage"

&sagemakermodelpackage.SagemakerModelPackageInferenceSpecificationContainersModelInput {
	DataInputConfig: *string,
}
```

#### Properties <a name="Properties" id="Properties"></a>

| **Name** | **Type** | **Description** |
| --- | --- | --- |
| <code><a href="#@cdktn/provider-awscc.sagemakerModelPackage.SagemakerModelPackageInferenceSpecificationContainersModelInput.property.dataInputConfig">DataInputConfig</a></code> | <code>*string</code> | The input configuration object for the model. |

---

##### `DataInputConfig`<sup>Optional</sup> <a name="DataInputConfig" id="@cdktn/provider-awscc.sagemakerModelPackage.SagemakerModelPackageInferenceSpecificationContainersModelInput.property.dataInputConfig"></a>

```go
DataInputConfig *string
```

- *Type:* *string

The input configuration object for the model.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/awscc/1.112.0/docs/resources/sagemaker_model_package#data_input_config SagemakerModelPackage#data_input_config}

---

### SagemakerModelPackageMetadataProperties <a name="SagemakerModelPackageMetadataProperties" id="@cdktn/provider-awscc.sagemakerModelPackage.SagemakerModelPackageMetadataProperties"></a>

#### Initializer <a name="Initializer" id="@cdktn/provider-awscc.sagemakerModelPackage.SagemakerModelPackageMetadataProperties.Initializer"></a>

```go
import "github.com/cdktn-io/cdktn-provider-awscc-go/sagemaker/v3/sagemakermodelpackage"

&sagemakermodelpackage.SagemakerModelPackageMetadataProperties {
	CommitId: *string,
	GeneratedBy: *string,
	ProjectId: *string,
	Repository: *string,
}
```

#### Properties <a name="Properties" id="Properties"></a>

| **Name** | **Type** | **Description** |
| --- | --- | --- |
| <code><a href="#@cdktn/provider-awscc.sagemakerModelPackage.SagemakerModelPackageMetadataProperties.property.commitId">CommitId</a></code> | <code>*string</code> | The commit ID. |
| <code><a href="#@cdktn/provider-awscc.sagemakerModelPackage.SagemakerModelPackageMetadataProperties.property.generatedBy">GeneratedBy</a></code> | <code>*string</code> | The entity this entity was generated by. |
| <code><a href="#@cdktn/provider-awscc.sagemakerModelPackage.SagemakerModelPackageMetadataProperties.property.projectId">ProjectId</a></code> | <code>*string</code> | The project ID metadata. |
| <code><a href="#@cdktn/provider-awscc.sagemakerModelPackage.SagemakerModelPackageMetadataProperties.property.repository">Repository</a></code> | <code>*string</code> | The repository metadata. |

---

##### `CommitId`<sup>Optional</sup> <a name="CommitId" id="@cdktn/provider-awscc.sagemakerModelPackage.SagemakerModelPackageMetadataProperties.property.commitId"></a>

```go
CommitId *string
```

- *Type:* *string

The commit ID.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/awscc/1.112.0/docs/resources/sagemaker_model_package#commit_id SagemakerModelPackage#commit_id}

---

##### `GeneratedBy`<sup>Optional</sup> <a name="GeneratedBy" id="@cdktn/provider-awscc.sagemakerModelPackage.SagemakerModelPackageMetadataProperties.property.generatedBy"></a>

```go
GeneratedBy *string
```

- *Type:* *string

The entity this entity was generated by.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/awscc/1.112.0/docs/resources/sagemaker_model_package#generated_by SagemakerModelPackage#generated_by}

---

##### `ProjectId`<sup>Optional</sup> <a name="ProjectId" id="@cdktn/provider-awscc.sagemakerModelPackage.SagemakerModelPackageMetadataProperties.property.projectId"></a>

```go
ProjectId *string
```

- *Type:* *string

The project ID metadata.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/awscc/1.112.0/docs/resources/sagemaker_model_package#project_id SagemakerModelPackage#project_id}

---

##### `Repository`<sup>Optional</sup> <a name="Repository" id="@cdktn/provider-awscc.sagemakerModelPackage.SagemakerModelPackageMetadataProperties.property.repository"></a>

```go
Repository *string
```

- *Type:* *string

The repository metadata.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/awscc/1.112.0/docs/resources/sagemaker_model_package#repository SagemakerModelPackage#repository}

---

### SagemakerModelPackageModelCard <a name="SagemakerModelPackageModelCard" id="@cdktn/provider-awscc.sagemakerModelPackage.SagemakerModelPackageModelCard"></a>

#### Initializer <a name="Initializer" id="@cdktn/provider-awscc.sagemakerModelPackage.SagemakerModelPackageModelCard.Initializer"></a>

```go
import "github.com/cdktn-io/cdktn-provider-awscc-go/sagemaker/v3/sagemakermodelpackage"

&sagemakermodelpackage.SagemakerModelPackageModelCard {
	ModelCardContent: *string,
	ModelCardStatus: *string,
}
```

#### Properties <a name="Properties" id="Properties"></a>

| **Name** | **Type** | **Description** |
| --- | --- | --- |
| <code><a href="#@cdktn/provider-awscc.sagemakerModelPackage.SagemakerModelPackageModelCard.property.modelCardContent">ModelCardContent</a></code> | <code>*string</code> | The content of the model card. |
| <code><a href="#@cdktn/provider-awscc.sagemakerModelPackage.SagemakerModelPackageModelCard.property.modelCardStatus">ModelCardStatus</a></code> | <code>*string</code> | The approval status of the model card within your organization. |

---

##### `ModelCardContent`<sup>Optional</sup> <a name="ModelCardContent" id="@cdktn/provider-awscc.sagemakerModelPackage.SagemakerModelPackageModelCard.property.modelCardContent"></a>

```go
ModelCardContent *string
```

- *Type:* *string

The content of the model card.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/awscc/1.112.0/docs/resources/sagemaker_model_package#model_card_content SagemakerModelPackage#model_card_content}

---

##### `ModelCardStatus`<sup>Optional</sup> <a name="ModelCardStatus" id="@cdktn/provider-awscc.sagemakerModelPackage.SagemakerModelPackageModelCard.property.modelCardStatus"></a>

```go
ModelCardStatus *string
```

- *Type:* *string

The approval status of the model card within your organization.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/awscc/1.112.0/docs/resources/sagemaker_model_package#model_card_status SagemakerModelPackage#model_card_status}

---

### SagemakerModelPackageModelMetrics <a name="SagemakerModelPackageModelMetrics" id="@cdktn/provider-awscc.sagemakerModelPackage.SagemakerModelPackageModelMetrics"></a>

#### Initializer <a name="Initializer" id="@cdktn/provider-awscc.sagemakerModelPackage.SagemakerModelPackageModelMetrics.Initializer"></a>

```go
import "github.com/cdktn-io/cdktn-provider-awscc-go/sagemaker/v3/sagemakermodelpackage"

&sagemakermodelpackage.SagemakerModelPackageModelMetrics {
	Bias: github.com/cdktn-io/cdktn-provider-awscc-go/sagemaker/v3.sagemakerModelPackage.SagemakerModelPackageModelMetricsBias,
	Explainability: github.com/cdktn-io/cdktn-provider-awscc-go/sagemaker/v3.sagemakerModelPackage.SagemakerModelPackageModelMetricsExplainability,
	ModelDataQuality: github.com/cdktn-io/cdktn-provider-awscc-go/sagemaker/v3.sagemakerModelPackage.SagemakerModelPackageModelMetricsModelDataQuality,
	ModelQuality: github.com/cdktn-io/cdktn-provider-awscc-go/sagemaker/v3.sagemakerModelPackage.SagemakerModelPackageModelMetricsModelQuality,
}
```

#### Properties <a name="Properties" id="Properties"></a>

| **Name** | **Type** | **Description** |
| --- | --- | --- |
| <code><a href="#@cdktn/provider-awscc.sagemakerModelPackage.SagemakerModelPackageModelMetrics.property.bias">Bias</a></code> | <code><a href="#@cdktn/provider-awscc.sagemakerModelPackage.SagemakerModelPackageModelMetricsBias">SagemakerModelPackageModelMetricsBias</a></code> | Contains bias metrics for a model. |
| <code><a href="#@cdktn/provider-awscc.sagemakerModelPackage.SagemakerModelPackageModelMetrics.property.explainability">Explainability</a></code> | <code><a href="#@cdktn/provider-awscc.sagemakerModelPackage.SagemakerModelPackageModelMetricsExplainability">SagemakerModelPackageModelMetricsExplainability</a></code> | Contains explainability metrics for a model. |
| <code><a href="#@cdktn/provider-awscc.sagemakerModelPackage.SagemakerModelPackageModelMetrics.property.modelDataQuality">ModelDataQuality</a></code> | <code><a href="#@cdktn/provider-awscc.sagemakerModelPackage.SagemakerModelPackageModelMetricsModelDataQuality">SagemakerModelPackageModelMetricsModelDataQuality</a></code> | Metrics that measure the quality of the input data for a model. |
| <code><a href="#@cdktn/provider-awscc.sagemakerModelPackage.SagemakerModelPackageModelMetrics.property.modelQuality">ModelQuality</a></code> | <code><a href="#@cdktn/provider-awscc.sagemakerModelPackage.SagemakerModelPackageModelMetricsModelQuality">SagemakerModelPackageModelMetricsModelQuality</a></code> | Metrics that measure the quality of a model. |

---

##### `Bias`<sup>Optional</sup> <a name="Bias" id="@cdktn/provider-awscc.sagemakerModelPackage.SagemakerModelPackageModelMetrics.property.bias"></a>

```go
Bias SagemakerModelPackageModelMetricsBias
```

- *Type:* <a href="#@cdktn/provider-awscc.sagemakerModelPackage.SagemakerModelPackageModelMetricsBias">SagemakerModelPackageModelMetricsBias</a>

Contains bias metrics for a model.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/awscc/1.112.0/docs/resources/sagemaker_model_package#bias SagemakerModelPackage#bias}

---

##### `Explainability`<sup>Optional</sup> <a name="Explainability" id="@cdktn/provider-awscc.sagemakerModelPackage.SagemakerModelPackageModelMetrics.property.explainability"></a>

```go
Explainability SagemakerModelPackageModelMetricsExplainability
```

- *Type:* <a href="#@cdktn/provider-awscc.sagemakerModelPackage.SagemakerModelPackageModelMetricsExplainability">SagemakerModelPackageModelMetricsExplainability</a>

Contains explainability metrics for a model.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/awscc/1.112.0/docs/resources/sagemaker_model_package#explainability SagemakerModelPackage#explainability}

---

##### `ModelDataQuality`<sup>Optional</sup> <a name="ModelDataQuality" id="@cdktn/provider-awscc.sagemakerModelPackage.SagemakerModelPackageModelMetrics.property.modelDataQuality"></a>

```go
ModelDataQuality SagemakerModelPackageModelMetricsModelDataQuality
```

- *Type:* <a href="#@cdktn/provider-awscc.sagemakerModelPackage.SagemakerModelPackageModelMetricsModelDataQuality">SagemakerModelPackageModelMetricsModelDataQuality</a>

Metrics that measure the quality of the input data for a model.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/awscc/1.112.0/docs/resources/sagemaker_model_package#model_data_quality SagemakerModelPackage#model_data_quality}

---

##### `ModelQuality`<sup>Optional</sup> <a name="ModelQuality" id="@cdktn/provider-awscc.sagemakerModelPackage.SagemakerModelPackageModelMetrics.property.modelQuality"></a>

```go
ModelQuality SagemakerModelPackageModelMetricsModelQuality
```

- *Type:* <a href="#@cdktn/provider-awscc.sagemakerModelPackage.SagemakerModelPackageModelMetricsModelQuality">SagemakerModelPackageModelMetricsModelQuality</a>

Metrics that measure the quality of a model.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/awscc/1.112.0/docs/resources/sagemaker_model_package#model_quality SagemakerModelPackage#model_quality}

---

### SagemakerModelPackageModelMetricsBias <a name="SagemakerModelPackageModelMetricsBias" id="@cdktn/provider-awscc.sagemakerModelPackage.SagemakerModelPackageModelMetricsBias"></a>

#### Initializer <a name="Initializer" id="@cdktn/provider-awscc.sagemakerModelPackage.SagemakerModelPackageModelMetricsBias.Initializer"></a>

```go
import "github.com/cdktn-io/cdktn-provider-awscc-go/sagemaker/v3/sagemakermodelpackage"

&sagemakermodelpackage.SagemakerModelPackageModelMetricsBias {
	PostTrainingReport: github.com/cdktn-io/cdktn-provider-awscc-go/sagemaker/v3.sagemakerModelPackage.SagemakerModelPackageModelMetricsBiasPostTrainingReport,
	PreTrainingReport: github.com/cdktn-io/cdktn-provider-awscc-go/sagemaker/v3.sagemakerModelPackage.SagemakerModelPackageModelMetricsBiasPreTrainingReport,
	Report: github.com/cdktn-io/cdktn-provider-awscc-go/sagemaker/v3.sagemakerModelPackage.SagemakerModelPackageModelMetricsBiasReport,
}
```

#### Properties <a name="Properties" id="Properties"></a>

| **Name** | **Type** | **Description** |
| --- | --- | --- |
| <code><a href="#@cdktn/provider-awscc.sagemakerModelPackage.SagemakerModelPackageModelMetricsBias.property.postTrainingReport">PostTrainingReport</a></code> | <code><a href="#@cdktn/provider-awscc.sagemakerModelPackage.SagemakerModelPackageModelMetricsBiasPostTrainingReport">SagemakerModelPackageModelMetricsBiasPostTrainingReport</a></code> | Represents a Metric Source Object. |
| <code><a href="#@cdktn/provider-awscc.sagemakerModelPackage.SagemakerModelPackageModelMetricsBias.property.preTrainingReport">PreTrainingReport</a></code> | <code><a href="#@cdktn/provider-awscc.sagemakerModelPackage.SagemakerModelPackageModelMetricsBiasPreTrainingReport">SagemakerModelPackageModelMetricsBiasPreTrainingReport</a></code> | Represents a Metric Source Object. |
| <code><a href="#@cdktn/provider-awscc.sagemakerModelPackage.SagemakerModelPackageModelMetricsBias.property.report">Report</a></code> | <code><a href="#@cdktn/provider-awscc.sagemakerModelPackage.SagemakerModelPackageModelMetricsBiasReport">SagemakerModelPackageModelMetricsBiasReport</a></code> | Represents a Metric Source Object. |

---

##### `PostTrainingReport`<sup>Optional</sup> <a name="PostTrainingReport" id="@cdktn/provider-awscc.sagemakerModelPackage.SagemakerModelPackageModelMetricsBias.property.postTrainingReport"></a>

```go
PostTrainingReport SagemakerModelPackageModelMetricsBiasPostTrainingReport
```

- *Type:* <a href="#@cdktn/provider-awscc.sagemakerModelPackage.SagemakerModelPackageModelMetricsBiasPostTrainingReport">SagemakerModelPackageModelMetricsBiasPostTrainingReport</a>

Represents a Metric Source Object.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/awscc/1.112.0/docs/resources/sagemaker_model_package#post_training_report SagemakerModelPackage#post_training_report}

---

##### `PreTrainingReport`<sup>Optional</sup> <a name="PreTrainingReport" id="@cdktn/provider-awscc.sagemakerModelPackage.SagemakerModelPackageModelMetricsBias.property.preTrainingReport"></a>

```go
PreTrainingReport SagemakerModelPackageModelMetricsBiasPreTrainingReport
```

- *Type:* <a href="#@cdktn/provider-awscc.sagemakerModelPackage.SagemakerModelPackageModelMetricsBiasPreTrainingReport">SagemakerModelPackageModelMetricsBiasPreTrainingReport</a>

Represents a Metric Source Object.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/awscc/1.112.0/docs/resources/sagemaker_model_package#pre_training_report SagemakerModelPackage#pre_training_report}

---

##### `Report`<sup>Optional</sup> <a name="Report" id="@cdktn/provider-awscc.sagemakerModelPackage.SagemakerModelPackageModelMetricsBias.property.report"></a>

```go
Report SagemakerModelPackageModelMetricsBiasReport
```

- *Type:* <a href="#@cdktn/provider-awscc.sagemakerModelPackage.SagemakerModelPackageModelMetricsBiasReport">SagemakerModelPackageModelMetricsBiasReport</a>

Represents a Metric Source Object.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/awscc/1.112.0/docs/resources/sagemaker_model_package#report SagemakerModelPackage#report}

---

### SagemakerModelPackageModelMetricsBiasPostTrainingReport <a name="SagemakerModelPackageModelMetricsBiasPostTrainingReport" id="@cdktn/provider-awscc.sagemakerModelPackage.SagemakerModelPackageModelMetricsBiasPostTrainingReport"></a>

#### Initializer <a name="Initializer" id="@cdktn/provider-awscc.sagemakerModelPackage.SagemakerModelPackageModelMetricsBiasPostTrainingReport.Initializer"></a>

```go
import "github.com/cdktn-io/cdktn-provider-awscc-go/sagemaker/v3/sagemakermodelpackage"

&sagemakermodelpackage.SagemakerModelPackageModelMetricsBiasPostTrainingReport {
	ContentDigest: *string,
	ContentType: *string,
	S3Uri: *string,
}
```

#### Properties <a name="Properties" id="Properties"></a>

| **Name** | **Type** | **Description** |
| --- | --- | --- |
| <code><a href="#@cdktn/provider-awscc.sagemakerModelPackage.SagemakerModelPackageModelMetricsBiasPostTrainingReport.property.contentDigest">ContentDigest</a></code> | <code>*string</code> | The digest of the metric source. |
| <code><a href="#@cdktn/provider-awscc.sagemakerModelPackage.SagemakerModelPackageModelMetricsBiasPostTrainingReport.property.contentType">ContentType</a></code> | <code>*string</code> | The type of content stored in the metric source. |
| <code><a href="#@cdktn/provider-awscc.sagemakerModelPackage.SagemakerModelPackageModelMetricsBiasPostTrainingReport.property.s3Uri">S3Uri</a></code> | <code>*string</code> | The Amazon S3 URI for the metric source. |

---

##### `ContentDigest`<sup>Optional</sup> <a name="ContentDigest" id="@cdktn/provider-awscc.sagemakerModelPackage.SagemakerModelPackageModelMetricsBiasPostTrainingReport.property.contentDigest"></a>

```go
ContentDigest *string
```

- *Type:* *string

The digest of the metric source.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/awscc/1.112.0/docs/resources/sagemaker_model_package#content_digest SagemakerModelPackage#content_digest}

---

##### `ContentType`<sup>Optional</sup> <a name="ContentType" id="@cdktn/provider-awscc.sagemakerModelPackage.SagemakerModelPackageModelMetricsBiasPostTrainingReport.property.contentType"></a>

```go
ContentType *string
```

- *Type:* *string

The type of content stored in the metric source.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/awscc/1.112.0/docs/resources/sagemaker_model_package#content_type SagemakerModelPackage#content_type}

---

##### `S3Uri`<sup>Optional</sup> <a name="S3Uri" id="@cdktn/provider-awscc.sagemakerModelPackage.SagemakerModelPackageModelMetricsBiasPostTrainingReport.property.s3Uri"></a>

```go
S3Uri *string
```

- *Type:* *string

The Amazon S3 URI for the metric source.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/awscc/1.112.0/docs/resources/sagemaker_model_package#s3_uri SagemakerModelPackage#s3_uri}

---

### SagemakerModelPackageModelMetricsBiasPreTrainingReport <a name="SagemakerModelPackageModelMetricsBiasPreTrainingReport" id="@cdktn/provider-awscc.sagemakerModelPackage.SagemakerModelPackageModelMetricsBiasPreTrainingReport"></a>

#### Initializer <a name="Initializer" id="@cdktn/provider-awscc.sagemakerModelPackage.SagemakerModelPackageModelMetricsBiasPreTrainingReport.Initializer"></a>

```go
import "github.com/cdktn-io/cdktn-provider-awscc-go/sagemaker/v3/sagemakermodelpackage"

&sagemakermodelpackage.SagemakerModelPackageModelMetricsBiasPreTrainingReport {
	ContentDigest: *string,
	ContentType: *string,
	S3Uri: *string,
}
```

#### Properties <a name="Properties" id="Properties"></a>

| **Name** | **Type** | **Description** |
| --- | --- | --- |
| <code><a href="#@cdktn/provider-awscc.sagemakerModelPackage.SagemakerModelPackageModelMetricsBiasPreTrainingReport.property.contentDigest">ContentDigest</a></code> | <code>*string</code> | The digest of the metric source. |
| <code><a href="#@cdktn/provider-awscc.sagemakerModelPackage.SagemakerModelPackageModelMetricsBiasPreTrainingReport.property.contentType">ContentType</a></code> | <code>*string</code> | The type of content stored in the metric source. |
| <code><a href="#@cdktn/provider-awscc.sagemakerModelPackage.SagemakerModelPackageModelMetricsBiasPreTrainingReport.property.s3Uri">S3Uri</a></code> | <code>*string</code> | The Amazon S3 URI for the metric source. |

---

##### `ContentDigest`<sup>Optional</sup> <a name="ContentDigest" id="@cdktn/provider-awscc.sagemakerModelPackage.SagemakerModelPackageModelMetricsBiasPreTrainingReport.property.contentDigest"></a>

```go
ContentDigest *string
```

- *Type:* *string

The digest of the metric source.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/awscc/1.112.0/docs/resources/sagemaker_model_package#content_digest SagemakerModelPackage#content_digest}

---

##### `ContentType`<sup>Optional</sup> <a name="ContentType" id="@cdktn/provider-awscc.sagemakerModelPackage.SagemakerModelPackageModelMetricsBiasPreTrainingReport.property.contentType"></a>

```go
ContentType *string
```

- *Type:* *string

The type of content stored in the metric source.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/awscc/1.112.0/docs/resources/sagemaker_model_package#content_type SagemakerModelPackage#content_type}

---

##### `S3Uri`<sup>Optional</sup> <a name="S3Uri" id="@cdktn/provider-awscc.sagemakerModelPackage.SagemakerModelPackageModelMetricsBiasPreTrainingReport.property.s3Uri"></a>

```go
S3Uri *string
```

- *Type:* *string

The Amazon S3 URI for the metric source.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/awscc/1.112.0/docs/resources/sagemaker_model_package#s3_uri SagemakerModelPackage#s3_uri}

---

### SagemakerModelPackageModelMetricsBiasReport <a name="SagemakerModelPackageModelMetricsBiasReport" id="@cdktn/provider-awscc.sagemakerModelPackage.SagemakerModelPackageModelMetricsBiasReport"></a>

#### Initializer <a name="Initializer" id="@cdktn/provider-awscc.sagemakerModelPackage.SagemakerModelPackageModelMetricsBiasReport.Initializer"></a>

```go
import "github.com/cdktn-io/cdktn-provider-awscc-go/sagemaker/v3/sagemakermodelpackage"

&sagemakermodelpackage.SagemakerModelPackageModelMetricsBiasReport {
	ContentDigest: *string,
	ContentType: *string,
	S3Uri: *string,
}
```

#### Properties <a name="Properties" id="Properties"></a>

| **Name** | **Type** | **Description** |
| --- | --- | --- |
| <code><a href="#@cdktn/provider-awscc.sagemakerModelPackage.SagemakerModelPackageModelMetricsBiasReport.property.contentDigest">ContentDigest</a></code> | <code>*string</code> | The digest of the metric source. |
| <code><a href="#@cdktn/provider-awscc.sagemakerModelPackage.SagemakerModelPackageModelMetricsBiasReport.property.contentType">ContentType</a></code> | <code>*string</code> | The type of content stored in the metric source. |
| <code><a href="#@cdktn/provider-awscc.sagemakerModelPackage.SagemakerModelPackageModelMetricsBiasReport.property.s3Uri">S3Uri</a></code> | <code>*string</code> | The Amazon S3 URI for the metric source. |

---

##### `ContentDigest`<sup>Optional</sup> <a name="ContentDigest" id="@cdktn/provider-awscc.sagemakerModelPackage.SagemakerModelPackageModelMetricsBiasReport.property.contentDigest"></a>

```go
ContentDigest *string
```

- *Type:* *string

The digest of the metric source.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/awscc/1.112.0/docs/resources/sagemaker_model_package#content_digest SagemakerModelPackage#content_digest}

---

##### `ContentType`<sup>Optional</sup> <a name="ContentType" id="@cdktn/provider-awscc.sagemakerModelPackage.SagemakerModelPackageModelMetricsBiasReport.property.contentType"></a>

```go
ContentType *string
```

- *Type:* *string

The type of content stored in the metric source.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/awscc/1.112.0/docs/resources/sagemaker_model_package#content_type SagemakerModelPackage#content_type}

---

##### `S3Uri`<sup>Optional</sup> <a name="S3Uri" id="@cdktn/provider-awscc.sagemakerModelPackage.SagemakerModelPackageModelMetricsBiasReport.property.s3Uri"></a>

```go
S3Uri *string
```

- *Type:* *string

The Amazon S3 URI for the metric source.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/awscc/1.112.0/docs/resources/sagemaker_model_package#s3_uri SagemakerModelPackage#s3_uri}

---

### SagemakerModelPackageModelMetricsExplainability <a name="SagemakerModelPackageModelMetricsExplainability" id="@cdktn/provider-awscc.sagemakerModelPackage.SagemakerModelPackageModelMetricsExplainability"></a>

#### Initializer <a name="Initializer" id="@cdktn/provider-awscc.sagemakerModelPackage.SagemakerModelPackageModelMetricsExplainability.Initializer"></a>

```go
import "github.com/cdktn-io/cdktn-provider-awscc-go/sagemaker/v3/sagemakermodelpackage"

&sagemakermodelpackage.SagemakerModelPackageModelMetricsExplainability {
	Report: github.com/cdktn-io/cdktn-provider-awscc-go/sagemaker/v3.sagemakerModelPackage.SagemakerModelPackageModelMetricsExplainabilityReport,
}
```

#### Properties <a name="Properties" id="Properties"></a>

| **Name** | **Type** | **Description** |
| --- | --- | --- |
| <code><a href="#@cdktn/provider-awscc.sagemakerModelPackage.SagemakerModelPackageModelMetricsExplainability.property.report">Report</a></code> | <code><a href="#@cdktn/provider-awscc.sagemakerModelPackage.SagemakerModelPackageModelMetricsExplainabilityReport">SagemakerModelPackageModelMetricsExplainabilityReport</a></code> | Represents a Metric Source Object. |

---

##### `Report`<sup>Optional</sup> <a name="Report" id="@cdktn/provider-awscc.sagemakerModelPackage.SagemakerModelPackageModelMetricsExplainability.property.report"></a>

```go
Report SagemakerModelPackageModelMetricsExplainabilityReport
```

- *Type:* <a href="#@cdktn/provider-awscc.sagemakerModelPackage.SagemakerModelPackageModelMetricsExplainabilityReport">SagemakerModelPackageModelMetricsExplainabilityReport</a>

Represents a Metric Source Object.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/awscc/1.112.0/docs/resources/sagemaker_model_package#report SagemakerModelPackage#report}

---

### SagemakerModelPackageModelMetricsExplainabilityReport <a name="SagemakerModelPackageModelMetricsExplainabilityReport" id="@cdktn/provider-awscc.sagemakerModelPackage.SagemakerModelPackageModelMetricsExplainabilityReport"></a>

#### Initializer <a name="Initializer" id="@cdktn/provider-awscc.sagemakerModelPackage.SagemakerModelPackageModelMetricsExplainabilityReport.Initializer"></a>

```go
import "github.com/cdktn-io/cdktn-provider-awscc-go/sagemaker/v3/sagemakermodelpackage"

&sagemakermodelpackage.SagemakerModelPackageModelMetricsExplainabilityReport {
	ContentDigest: *string,
	ContentType: *string,
	S3Uri: *string,
}
```

#### Properties <a name="Properties" id="Properties"></a>

| **Name** | **Type** | **Description** |
| --- | --- | --- |
| <code><a href="#@cdktn/provider-awscc.sagemakerModelPackage.SagemakerModelPackageModelMetricsExplainabilityReport.property.contentDigest">ContentDigest</a></code> | <code>*string</code> | The digest of the metric source. |
| <code><a href="#@cdktn/provider-awscc.sagemakerModelPackage.SagemakerModelPackageModelMetricsExplainabilityReport.property.contentType">ContentType</a></code> | <code>*string</code> | The type of content stored in the metric source. |
| <code><a href="#@cdktn/provider-awscc.sagemakerModelPackage.SagemakerModelPackageModelMetricsExplainabilityReport.property.s3Uri">S3Uri</a></code> | <code>*string</code> | The Amazon S3 URI for the metric source. |

---

##### `ContentDigest`<sup>Optional</sup> <a name="ContentDigest" id="@cdktn/provider-awscc.sagemakerModelPackage.SagemakerModelPackageModelMetricsExplainabilityReport.property.contentDigest"></a>

```go
ContentDigest *string
```

- *Type:* *string

The digest of the metric source.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/awscc/1.112.0/docs/resources/sagemaker_model_package#content_digest SagemakerModelPackage#content_digest}

---

##### `ContentType`<sup>Optional</sup> <a name="ContentType" id="@cdktn/provider-awscc.sagemakerModelPackage.SagemakerModelPackageModelMetricsExplainabilityReport.property.contentType"></a>

```go
ContentType *string
```

- *Type:* *string

The type of content stored in the metric source.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/awscc/1.112.0/docs/resources/sagemaker_model_package#content_type SagemakerModelPackage#content_type}

---

##### `S3Uri`<sup>Optional</sup> <a name="S3Uri" id="@cdktn/provider-awscc.sagemakerModelPackage.SagemakerModelPackageModelMetricsExplainabilityReport.property.s3Uri"></a>

```go
S3Uri *string
```

- *Type:* *string

The Amazon S3 URI for the metric source.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/awscc/1.112.0/docs/resources/sagemaker_model_package#s3_uri SagemakerModelPackage#s3_uri}

---

### SagemakerModelPackageModelMetricsModelDataQuality <a name="SagemakerModelPackageModelMetricsModelDataQuality" id="@cdktn/provider-awscc.sagemakerModelPackage.SagemakerModelPackageModelMetricsModelDataQuality"></a>

#### Initializer <a name="Initializer" id="@cdktn/provider-awscc.sagemakerModelPackage.SagemakerModelPackageModelMetricsModelDataQuality.Initializer"></a>

```go
import "github.com/cdktn-io/cdktn-provider-awscc-go/sagemaker/v3/sagemakermodelpackage"

&sagemakermodelpackage.SagemakerModelPackageModelMetricsModelDataQuality {
	Constraints: github.com/cdktn-io/cdktn-provider-awscc-go/sagemaker/v3.sagemakerModelPackage.SagemakerModelPackageModelMetricsModelDataQualityConstraints,
	Statistics: github.com/cdktn-io/cdktn-provider-awscc-go/sagemaker/v3.sagemakerModelPackage.SagemakerModelPackageModelMetricsModelDataQualityStatistics,
}
```

#### Properties <a name="Properties" id="Properties"></a>

| **Name** | **Type** | **Description** |
| --- | --- | --- |
| <code><a href="#@cdktn/provider-awscc.sagemakerModelPackage.SagemakerModelPackageModelMetricsModelDataQuality.property.constraints">Constraints</a></code> | <code><a href="#@cdktn/provider-awscc.sagemakerModelPackage.SagemakerModelPackageModelMetricsModelDataQualityConstraints">SagemakerModelPackageModelMetricsModelDataQualityConstraints</a></code> | Represents a Metric Source Object. |
| <code><a href="#@cdktn/provider-awscc.sagemakerModelPackage.SagemakerModelPackageModelMetricsModelDataQuality.property.statistics">Statistics</a></code> | <code><a href="#@cdktn/provider-awscc.sagemakerModelPackage.SagemakerModelPackageModelMetricsModelDataQualityStatistics">SagemakerModelPackageModelMetricsModelDataQualityStatistics</a></code> | Represents a Metric Source Object. |

---

##### `Constraints`<sup>Optional</sup> <a name="Constraints" id="@cdktn/provider-awscc.sagemakerModelPackage.SagemakerModelPackageModelMetricsModelDataQuality.property.constraints"></a>

```go
Constraints SagemakerModelPackageModelMetricsModelDataQualityConstraints
```

- *Type:* <a href="#@cdktn/provider-awscc.sagemakerModelPackage.SagemakerModelPackageModelMetricsModelDataQualityConstraints">SagemakerModelPackageModelMetricsModelDataQualityConstraints</a>

Represents a Metric Source Object.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/awscc/1.112.0/docs/resources/sagemaker_model_package#constraints SagemakerModelPackage#constraints}

---

##### `Statistics`<sup>Optional</sup> <a name="Statistics" id="@cdktn/provider-awscc.sagemakerModelPackage.SagemakerModelPackageModelMetricsModelDataQuality.property.statistics"></a>

```go
Statistics SagemakerModelPackageModelMetricsModelDataQualityStatistics
```

- *Type:* <a href="#@cdktn/provider-awscc.sagemakerModelPackage.SagemakerModelPackageModelMetricsModelDataQualityStatistics">SagemakerModelPackageModelMetricsModelDataQualityStatistics</a>

Represents a Metric Source Object.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/awscc/1.112.0/docs/resources/sagemaker_model_package#statistics SagemakerModelPackage#statistics}

---

### SagemakerModelPackageModelMetricsModelDataQualityConstraints <a name="SagemakerModelPackageModelMetricsModelDataQualityConstraints" id="@cdktn/provider-awscc.sagemakerModelPackage.SagemakerModelPackageModelMetricsModelDataQualityConstraints"></a>

#### Initializer <a name="Initializer" id="@cdktn/provider-awscc.sagemakerModelPackage.SagemakerModelPackageModelMetricsModelDataQualityConstraints.Initializer"></a>

```go
import "github.com/cdktn-io/cdktn-provider-awscc-go/sagemaker/v3/sagemakermodelpackage"

&sagemakermodelpackage.SagemakerModelPackageModelMetricsModelDataQualityConstraints {
	ContentDigest: *string,
	ContentType: *string,
	S3Uri: *string,
}
```

#### Properties <a name="Properties" id="Properties"></a>

| **Name** | **Type** | **Description** |
| --- | --- | --- |
| <code><a href="#@cdktn/provider-awscc.sagemakerModelPackage.SagemakerModelPackageModelMetricsModelDataQualityConstraints.property.contentDigest">ContentDigest</a></code> | <code>*string</code> | The digest of the metric source. |
| <code><a href="#@cdktn/provider-awscc.sagemakerModelPackage.SagemakerModelPackageModelMetricsModelDataQualityConstraints.property.contentType">ContentType</a></code> | <code>*string</code> | The type of content stored in the metric source. |
| <code><a href="#@cdktn/provider-awscc.sagemakerModelPackage.SagemakerModelPackageModelMetricsModelDataQualityConstraints.property.s3Uri">S3Uri</a></code> | <code>*string</code> | The Amazon S3 URI for the metric source. |

---

##### `ContentDigest`<sup>Optional</sup> <a name="ContentDigest" id="@cdktn/provider-awscc.sagemakerModelPackage.SagemakerModelPackageModelMetricsModelDataQualityConstraints.property.contentDigest"></a>

```go
ContentDigest *string
```

- *Type:* *string

The digest of the metric source.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/awscc/1.112.0/docs/resources/sagemaker_model_package#content_digest SagemakerModelPackage#content_digest}

---

##### `ContentType`<sup>Optional</sup> <a name="ContentType" id="@cdktn/provider-awscc.sagemakerModelPackage.SagemakerModelPackageModelMetricsModelDataQualityConstraints.property.contentType"></a>

```go
ContentType *string
```

- *Type:* *string

The type of content stored in the metric source.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/awscc/1.112.0/docs/resources/sagemaker_model_package#content_type SagemakerModelPackage#content_type}

---

##### `S3Uri`<sup>Optional</sup> <a name="S3Uri" id="@cdktn/provider-awscc.sagemakerModelPackage.SagemakerModelPackageModelMetricsModelDataQualityConstraints.property.s3Uri"></a>

```go
S3Uri *string
```

- *Type:* *string

The Amazon S3 URI for the metric source.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/awscc/1.112.0/docs/resources/sagemaker_model_package#s3_uri SagemakerModelPackage#s3_uri}

---

### SagemakerModelPackageModelMetricsModelDataQualityStatistics <a name="SagemakerModelPackageModelMetricsModelDataQualityStatistics" id="@cdktn/provider-awscc.sagemakerModelPackage.SagemakerModelPackageModelMetricsModelDataQualityStatistics"></a>

#### Initializer <a name="Initializer" id="@cdktn/provider-awscc.sagemakerModelPackage.SagemakerModelPackageModelMetricsModelDataQualityStatistics.Initializer"></a>

```go
import "github.com/cdktn-io/cdktn-provider-awscc-go/sagemaker/v3/sagemakermodelpackage"

&sagemakermodelpackage.SagemakerModelPackageModelMetricsModelDataQualityStatistics {
	ContentDigest: *string,
	ContentType: *string,
	S3Uri: *string,
}
```

#### Properties <a name="Properties" id="Properties"></a>

| **Name** | **Type** | **Description** |
| --- | --- | --- |
| <code><a href="#@cdktn/provider-awscc.sagemakerModelPackage.SagemakerModelPackageModelMetricsModelDataQualityStatistics.property.contentDigest">ContentDigest</a></code> | <code>*string</code> | The digest of the metric source. |
| <code><a href="#@cdktn/provider-awscc.sagemakerModelPackage.SagemakerModelPackageModelMetricsModelDataQualityStatistics.property.contentType">ContentType</a></code> | <code>*string</code> | The type of content stored in the metric source. |
| <code><a href="#@cdktn/provider-awscc.sagemakerModelPackage.SagemakerModelPackageModelMetricsModelDataQualityStatistics.property.s3Uri">S3Uri</a></code> | <code>*string</code> | The Amazon S3 URI for the metric source. |

---

##### `ContentDigest`<sup>Optional</sup> <a name="ContentDigest" id="@cdktn/provider-awscc.sagemakerModelPackage.SagemakerModelPackageModelMetricsModelDataQualityStatistics.property.contentDigest"></a>

```go
ContentDigest *string
```

- *Type:* *string

The digest of the metric source.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/awscc/1.112.0/docs/resources/sagemaker_model_package#content_digest SagemakerModelPackage#content_digest}

---

##### `ContentType`<sup>Optional</sup> <a name="ContentType" id="@cdktn/provider-awscc.sagemakerModelPackage.SagemakerModelPackageModelMetricsModelDataQualityStatistics.property.contentType"></a>

```go
ContentType *string
```

- *Type:* *string

The type of content stored in the metric source.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/awscc/1.112.0/docs/resources/sagemaker_model_package#content_type SagemakerModelPackage#content_type}

---

##### `S3Uri`<sup>Optional</sup> <a name="S3Uri" id="@cdktn/provider-awscc.sagemakerModelPackage.SagemakerModelPackageModelMetricsModelDataQualityStatistics.property.s3Uri"></a>

```go
S3Uri *string
```

- *Type:* *string

The Amazon S3 URI for the metric source.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/awscc/1.112.0/docs/resources/sagemaker_model_package#s3_uri SagemakerModelPackage#s3_uri}

---

### SagemakerModelPackageModelMetricsModelQuality <a name="SagemakerModelPackageModelMetricsModelQuality" id="@cdktn/provider-awscc.sagemakerModelPackage.SagemakerModelPackageModelMetricsModelQuality"></a>

#### Initializer <a name="Initializer" id="@cdktn/provider-awscc.sagemakerModelPackage.SagemakerModelPackageModelMetricsModelQuality.Initializer"></a>

```go
import "github.com/cdktn-io/cdktn-provider-awscc-go/sagemaker/v3/sagemakermodelpackage"

&sagemakermodelpackage.SagemakerModelPackageModelMetricsModelQuality {
	Constraints: github.com/cdktn-io/cdktn-provider-awscc-go/sagemaker/v3.sagemakerModelPackage.SagemakerModelPackageModelMetricsModelQualityConstraints,
	Statistics: github.com/cdktn-io/cdktn-provider-awscc-go/sagemaker/v3.sagemakerModelPackage.SagemakerModelPackageModelMetricsModelQualityStatistics,
}
```

#### Properties <a name="Properties" id="Properties"></a>

| **Name** | **Type** | **Description** |
| --- | --- | --- |
| <code><a href="#@cdktn/provider-awscc.sagemakerModelPackage.SagemakerModelPackageModelMetricsModelQuality.property.constraints">Constraints</a></code> | <code><a href="#@cdktn/provider-awscc.sagemakerModelPackage.SagemakerModelPackageModelMetricsModelQualityConstraints">SagemakerModelPackageModelMetricsModelQualityConstraints</a></code> | Represents a Metric Source Object. |
| <code><a href="#@cdktn/provider-awscc.sagemakerModelPackage.SagemakerModelPackageModelMetricsModelQuality.property.statistics">Statistics</a></code> | <code><a href="#@cdktn/provider-awscc.sagemakerModelPackage.SagemakerModelPackageModelMetricsModelQualityStatistics">SagemakerModelPackageModelMetricsModelQualityStatistics</a></code> | Represents a Metric Source Object. |

---

##### `Constraints`<sup>Optional</sup> <a name="Constraints" id="@cdktn/provider-awscc.sagemakerModelPackage.SagemakerModelPackageModelMetricsModelQuality.property.constraints"></a>

```go
Constraints SagemakerModelPackageModelMetricsModelQualityConstraints
```

- *Type:* <a href="#@cdktn/provider-awscc.sagemakerModelPackage.SagemakerModelPackageModelMetricsModelQualityConstraints">SagemakerModelPackageModelMetricsModelQualityConstraints</a>

Represents a Metric Source Object.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/awscc/1.112.0/docs/resources/sagemaker_model_package#constraints SagemakerModelPackage#constraints}

---

##### `Statistics`<sup>Optional</sup> <a name="Statistics" id="@cdktn/provider-awscc.sagemakerModelPackage.SagemakerModelPackageModelMetricsModelQuality.property.statistics"></a>

```go
Statistics SagemakerModelPackageModelMetricsModelQualityStatistics
```

- *Type:* <a href="#@cdktn/provider-awscc.sagemakerModelPackage.SagemakerModelPackageModelMetricsModelQualityStatistics">SagemakerModelPackageModelMetricsModelQualityStatistics</a>

Represents a Metric Source Object.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/awscc/1.112.0/docs/resources/sagemaker_model_package#statistics SagemakerModelPackage#statistics}

---

### SagemakerModelPackageModelMetricsModelQualityConstraints <a name="SagemakerModelPackageModelMetricsModelQualityConstraints" id="@cdktn/provider-awscc.sagemakerModelPackage.SagemakerModelPackageModelMetricsModelQualityConstraints"></a>

#### Initializer <a name="Initializer" id="@cdktn/provider-awscc.sagemakerModelPackage.SagemakerModelPackageModelMetricsModelQualityConstraints.Initializer"></a>

```go
import "github.com/cdktn-io/cdktn-provider-awscc-go/sagemaker/v3/sagemakermodelpackage"

&sagemakermodelpackage.SagemakerModelPackageModelMetricsModelQualityConstraints {
	ContentDigest: *string,
	ContentType: *string,
	S3Uri: *string,
}
```

#### Properties <a name="Properties" id="Properties"></a>

| **Name** | **Type** | **Description** |
| --- | --- | --- |
| <code><a href="#@cdktn/provider-awscc.sagemakerModelPackage.SagemakerModelPackageModelMetricsModelQualityConstraints.property.contentDigest">ContentDigest</a></code> | <code>*string</code> | The digest of the metric source. |
| <code><a href="#@cdktn/provider-awscc.sagemakerModelPackage.SagemakerModelPackageModelMetricsModelQualityConstraints.property.contentType">ContentType</a></code> | <code>*string</code> | The type of content stored in the metric source. |
| <code><a href="#@cdktn/provider-awscc.sagemakerModelPackage.SagemakerModelPackageModelMetricsModelQualityConstraints.property.s3Uri">S3Uri</a></code> | <code>*string</code> | The Amazon S3 URI for the metric source. |

---

##### `ContentDigest`<sup>Optional</sup> <a name="ContentDigest" id="@cdktn/provider-awscc.sagemakerModelPackage.SagemakerModelPackageModelMetricsModelQualityConstraints.property.contentDigest"></a>

```go
ContentDigest *string
```

- *Type:* *string

The digest of the metric source.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/awscc/1.112.0/docs/resources/sagemaker_model_package#content_digest SagemakerModelPackage#content_digest}

---

##### `ContentType`<sup>Optional</sup> <a name="ContentType" id="@cdktn/provider-awscc.sagemakerModelPackage.SagemakerModelPackageModelMetricsModelQualityConstraints.property.contentType"></a>

```go
ContentType *string
```

- *Type:* *string

The type of content stored in the metric source.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/awscc/1.112.0/docs/resources/sagemaker_model_package#content_type SagemakerModelPackage#content_type}

---

##### `S3Uri`<sup>Optional</sup> <a name="S3Uri" id="@cdktn/provider-awscc.sagemakerModelPackage.SagemakerModelPackageModelMetricsModelQualityConstraints.property.s3Uri"></a>

```go
S3Uri *string
```

- *Type:* *string

The Amazon S3 URI for the metric source.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/awscc/1.112.0/docs/resources/sagemaker_model_package#s3_uri SagemakerModelPackage#s3_uri}

---

### SagemakerModelPackageModelMetricsModelQualityStatistics <a name="SagemakerModelPackageModelMetricsModelQualityStatistics" id="@cdktn/provider-awscc.sagemakerModelPackage.SagemakerModelPackageModelMetricsModelQualityStatistics"></a>

#### Initializer <a name="Initializer" id="@cdktn/provider-awscc.sagemakerModelPackage.SagemakerModelPackageModelMetricsModelQualityStatistics.Initializer"></a>

```go
import "github.com/cdktn-io/cdktn-provider-awscc-go/sagemaker/v3/sagemakermodelpackage"

&sagemakermodelpackage.SagemakerModelPackageModelMetricsModelQualityStatistics {
	ContentDigest: *string,
	ContentType: *string,
	S3Uri: *string,
}
```

#### Properties <a name="Properties" id="Properties"></a>

| **Name** | **Type** | **Description** |
| --- | --- | --- |
| <code><a href="#@cdktn/provider-awscc.sagemakerModelPackage.SagemakerModelPackageModelMetricsModelQualityStatistics.property.contentDigest">ContentDigest</a></code> | <code>*string</code> | The digest of the metric source. |
| <code><a href="#@cdktn/provider-awscc.sagemakerModelPackage.SagemakerModelPackageModelMetricsModelQualityStatistics.property.contentType">ContentType</a></code> | <code>*string</code> | The type of content stored in the metric source. |
| <code><a href="#@cdktn/provider-awscc.sagemakerModelPackage.SagemakerModelPackageModelMetricsModelQualityStatistics.property.s3Uri">S3Uri</a></code> | <code>*string</code> | The Amazon S3 URI for the metric source. |

---

##### `ContentDigest`<sup>Optional</sup> <a name="ContentDigest" id="@cdktn/provider-awscc.sagemakerModelPackage.SagemakerModelPackageModelMetricsModelQualityStatistics.property.contentDigest"></a>

```go
ContentDigest *string
```

- *Type:* *string

The digest of the metric source.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/awscc/1.112.0/docs/resources/sagemaker_model_package#content_digest SagemakerModelPackage#content_digest}

---

##### `ContentType`<sup>Optional</sup> <a name="ContentType" id="@cdktn/provider-awscc.sagemakerModelPackage.SagemakerModelPackageModelMetricsModelQualityStatistics.property.contentType"></a>

```go
ContentType *string
```

- *Type:* *string

The type of content stored in the metric source.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/awscc/1.112.0/docs/resources/sagemaker_model_package#content_type SagemakerModelPackage#content_type}

---

##### `S3Uri`<sup>Optional</sup> <a name="S3Uri" id="@cdktn/provider-awscc.sagemakerModelPackage.SagemakerModelPackageModelMetricsModelQualityStatistics.property.s3Uri"></a>

```go
S3Uri *string
```

- *Type:* *string

The Amazon S3 URI for the metric source.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/awscc/1.112.0/docs/resources/sagemaker_model_package#s3_uri SagemakerModelPackage#s3_uri}

---

### SagemakerModelPackageModelPackageStatusDetails <a name="SagemakerModelPackageModelPackageStatusDetails" id="@cdktn/provider-awscc.sagemakerModelPackage.SagemakerModelPackageModelPackageStatusDetails"></a>

#### Initializer <a name="Initializer" id="@cdktn/provider-awscc.sagemakerModelPackage.SagemakerModelPackageModelPackageStatusDetails.Initializer"></a>

```go
import "github.com/cdktn-io/cdktn-provider-awscc-go/sagemaker/v3/sagemakermodelpackage"

&sagemakermodelpackage.SagemakerModelPackageModelPackageStatusDetails {
	ValidationStatuses: interface{},
}
```

#### Properties <a name="Properties" id="Properties"></a>

| **Name** | **Type** | **Description** |
| --- | --- | --- |
| <code><a href="#@cdktn/provider-awscc.sagemakerModelPackage.SagemakerModelPackageModelPackageStatusDetails.property.validationStatuses">ValidationStatuses</a></code> | <code>interface{}</code> | Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/awscc/1.112.0/docs/resources/sagemaker_model_package#validation_statuses SagemakerModelPackage#validation_statuses}. |

---

##### `ValidationStatuses`<sup>Optional</sup> <a name="ValidationStatuses" id="@cdktn/provider-awscc.sagemakerModelPackage.SagemakerModelPackageModelPackageStatusDetails.property.validationStatuses"></a>

```go
ValidationStatuses interface{}
```

- *Type:* interface{}

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/awscc/1.112.0/docs/resources/sagemaker_model_package#validation_statuses SagemakerModelPackage#validation_statuses}.

---

### SagemakerModelPackageModelPackageStatusDetailsValidationStatuses <a name="SagemakerModelPackageModelPackageStatusDetailsValidationStatuses" id="@cdktn/provider-awscc.sagemakerModelPackage.SagemakerModelPackageModelPackageStatusDetailsValidationStatuses"></a>

#### Initializer <a name="Initializer" id="@cdktn/provider-awscc.sagemakerModelPackage.SagemakerModelPackageModelPackageStatusDetailsValidationStatuses.Initializer"></a>

```go
import "github.com/cdktn-io/cdktn-provider-awscc-go/sagemaker/v3/sagemakermodelpackage"

&sagemakermodelpackage.SagemakerModelPackageModelPackageStatusDetailsValidationStatuses {
	FailureReason: *string,
	Name: *string,
	Status: *string,
}
```

#### Properties <a name="Properties" id="Properties"></a>

| **Name** | **Type** | **Description** |
| --- | --- | --- |
| <code><a href="#@cdktn/provider-awscc.sagemakerModelPackage.SagemakerModelPackageModelPackageStatusDetailsValidationStatuses.property.failureReason">FailureReason</a></code> | <code>*string</code> | If the overall status is Failed, the reason for the failure. |
| <code><a href="#@cdktn/provider-awscc.sagemakerModelPackage.SagemakerModelPackageModelPackageStatusDetailsValidationStatuses.property.name">Name</a></code> | <code>*string</code> | The name of the model package for which the overall status is being reported. |
| <code><a href="#@cdktn/provider-awscc.sagemakerModelPackage.SagemakerModelPackageModelPackageStatusDetailsValidationStatuses.property.status">Status</a></code> | <code>*string</code> | The current status. |

---

##### `FailureReason`<sup>Optional</sup> <a name="FailureReason" id="@cdktn/provider-awscc.sagemakerModelPackage.SagemakerModelPackageModelPackageStatusDetailsValidationStatuses.property.failureReason"></a>

```go
FailureReason *string
```

- *Type:* *string

If the overall status is Failed, the reason for the failure.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/awscc/1.112.0/docs/resources/sagemaker_model_package#failure_reason SagemakerModelPackage#failure_reason}

---

##### `Name`<sup>Optional</sup> <a name="Name" id="@cdktn/provider-awscc.sagemakerModelPackage.SagemakerModelPackageModelPackageStatusDetailsValidationStatuses.property.name"></a>

```go
Name *string
```

- *Type:* *string

The name of the model package for which the overall status is being reported.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/awscc/1.112.0/docs/resources/sagemaker_model_package#name SagemakerModelPackage#name}

---

##### `Status`<sup>Optional</sup> <a name="Status" id="@cdktn/provider-awscc.sagemakerModelPackage.SagemakerModelPackageModelPackageStatusDetailsValidationStatuses.property.status"></a>

```go
Status *string
```

- *Type:* *string

The current status.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/awscc/1.112.0/docs/resources/sagemaker_model_package#status SagemakerModelPackage#status}

---

### SagemakerModelPackageSecurityConfig <a name="SagemakerModelPackageSecurityConfig" id="@cdktn/provider-awscc.sagemakerModelPackage.SagemakerModelPackageSecurityConfig"></a>

#### Initializer <a name="Initializer" id="@cdktn/provider-awscc.sagemakerModelPackage.SagemakerModelPackageSecurityConfig.Initializer"></a>

```go
import "github.com/cdktn-io/cdktn-provider-awscc-go/sagemaker/v3/sagemakermodelpackage"

&sagemakermodelpackage.SagemakerModelPackageSecurityConfig {
	KmsKeyId: *string,
}
```

#### Properties <a name="Properties" id="Properties"></a>

| **Name** | **Type** | **Description** |
| --- | --- | --- |
| <code><a href="#@cdktn/provider-awscc.sagemakerModelPackage.SagemakerModelPackageSecurityConfig.property.kmsKeyId">KmsKeyId</a></code> | <code>*string</code> | The AWS KMS Key ID (KMSKeyId) used for encryption of model package information. |

---

##### `KmsKeyId`<sup>Optional</sup> <a name="KmsKeyId" id="@cdktn/provider-awscc.sagemakerModelPackage.SagemakerModelPackageSecurityConfig.property.kmsKeyId"></a>

```go
KmsKeyId *string
```

- *Type:* *string

The AWS KMS Key ID (KMSKeyId) used for encryption of model package information.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/awscc/1.112.0/docs/resources/sagemaker_model_package#kms_key_id SagemakerModelPackage#kms_key_id}

---

### SagemakerModelPackageSourceAlgorithmSpecification <a name="SagemakerModelPackageSourceAlgorithmSpecification" id="@cdktn/provider-awscc.sagemakerModelPackage.SagemakerModelPackageSourceAlgorithmSpecification"></a>

#### Initializer <a name="Initializer" id="@cdktn/provider-awscc.sagemakerModelPackage.SagemakerModelPackageSourceAlgorithmSpecification.Initializer"></a>

```go
import "github.com/cdktn-io/cdktn-provider-awscc-go/sagemaker/v3/sagemakermodelpackage"

&sagemakermodelpackage.SagemakerModelPackageSourceAlgorithmSpecification {
	SourceAlgorithms: interface{},
}
```

#### Properties <a name="Properties" id="Properties"></a>

| **Name** | **Type** | **Description** |
| --- | --- | --- |
| <code><a href="#@cdktn/provider-awscc.sagemakerModelPackage.SagemakerModelPackageSourceAlgorithmSpecification.property.sourceAlgorithms">SourceAlgorithms</a></code> | <code>interface{}</code> | A list of algorithms that were used to create a model package. |

---

##### `SourceAlgorithms`<sup>Optional</sup> <a name="SourceAlgorithms" id="@cdktn/provider-awscc.sagemakerModelPackage.SagemakerModelPackageSourceAlgorithmSpecification.property.sourceAlgorithms"></a>

```go
SourceAlgorithms interface{}
```

- *Type:* interface{}

A list of algorithms that were used to create a model package.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/awscc/1.112.0/docs/resources/sagemaker_model_package#source_algorithms SagemakerModelPackage#source_algorithms}

---

### SagemakerModelPackageSourceAlgorithmSpecificationSourceAlgorithms <a name="SagemakerModelPackageSourceAlgorithmSpecificationSourceAlgorithms" id="@cdktn/provider-awscc.sagemakerModelPackage.SagemakerModelPackageSourceAlgorithmSpecificationSourceAlgorithms"></a>

#### Initializer <a name="Initializer" id="@cdktn/provider-awscc.sagemakerModelPackage.SagemakerModelPackageSourceAlgorithmSpecificationSourceAlgorithms.Initializer"></a>

```go
import "github.com/cdktn-io/cdktn-provider-awscc-go/sagemaker/v3/sagemakermodelpackage"

&sagemakermodelpackage.SagemakerModelPackageSourceAlgorithmSpecificationSourceAlgorithms {
	AlgorithmName: *string,
	ModelDataUrl: *string,
}
```

#### Properties <a name="Properties" id="Properties"></a>

| **Name** | **Type** | **Description** |
| --- | --- | --- |
| <code><a href="#@cdktn/provider-awscc.sagemakerModelPackage.SagemakerModelPackageSourceAlgorithmSpecificationSourceAlgorithms.property.algorithmName">AlgorithmName</a></code> | <code>*string</code> | The name of an algorithm that was used to create the model package. |
| <code><a href="#@cdktn/provider-awscc.sagemakerModelPackage.SagemakerModelPackageSourceAlgorithmSpecificationSourceAlgorithms.property.modelDataUrl">ModelDataUrl</a></code> | <code>*string</code> | The Amazon S3 path where the model artifacts, which result from model training, are stored. |

---

##### `AlgorithmName`<sup>Optional</sup> <a name="AlgorithmName" id="@cdktn/provider-awscc.sagemakerModelPackage.SagemakerModelPackageSourceAlgorithmSpecificationSourceAlgorithms.property.algorithmName"></a>

```go
AlgorithmName *string
```

- *Type:* *string

The name of an algorithm that was used to create the model package.

The algorithm must be either an algorithm resource in your Amazon SageMaker account or an algorithm in AWS Marketplace that you are subscribed to.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/awscc/1.112.0/docs/resources/sagemaker_model_package#algorithm_name SagemakerModelPackage#algorithm_name}

---

##### `ModelDataUrl`<sup>Optional</sup> <a name="ModelDataUrl" id="@cdktn/provider-awscc.sagemakerModelPackage.SagemakerModelPackageSourceAlgorithmSpecificationSourceAlgorithms.property.modelDataUrl"></a>

```go
ModelDataUrl *string
```

- *Type:* *string

The Amazon S3 path where the model artifacts, which result from model training, are stored.

This path must point to a single gzip compressed tar archive (.tar.gz suffix).

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/awscc/1.112.0/docs/resources/sagemaker_model_package#model_data_url SagemakerModelPackage#model_data_url}

---

### SagemakerModelPackageTags <a name="SagemakerModelPackageTags" id="@cdktn/provider-awscc.sagemakerModelPackage.SagemakerModelPackageTags"></a>

#### Initializer <a name="Initializer" id="@cdktn/provider-awscc.sagemakerModelPackage.SagemakerModelPackageTags.Initializer"></a>

```go
import "github.com/cdktn-io/cdktn-provider-awscc-go/sagemaker/v3/sagemakermodelpackage"

&sagemakermodelpackage.SagemakerModelPackageTags {
	Key: *string,
	Value: *string,
}
```

#### Properties <a name="Properties" id="Properties"></a>

| **Name** | **Type** | **Description** |
| --- | --- | --- |
| <code><a href="#@cdktn/provider-awscc.sagemakerModelPackage.SagemakerModelPackageTags.property.key">Key</a></code> | <code>*string</code> | The key name of the tag. |
| <code><a href="#@cdktn/provider-awscc.sagemakerModelPackage.SagemakerModelPackageTags.property.value">Value</a></code> | <code>*string</code> | The value for the tag. |

---

##### `Key`<sup>Optional</sup> <a name="Key" id="@cdktn/provider-awscc.sagemakerModelPackage.SagemakerModelPackageTags.property.key"></a>

```go
Key *string
```

- *Type:* *string

The key name of the tag.

You can specify a value that is 1 to 127 Unicode characters in length and cannot be prefixed with aws:. You can use any of the following characters: the set of Unicode letters, digits, whitespace, _, ., /, =, +, and -.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/awscc/1.112.0/docs/resources/sagemaker_model_package#key SagemakerModelPackage#key}

---

##### `Value`<sup>Optional</sup> <a name="Value" id="@cdktn/provider-awscc.sagemakerModelPackage.SagemakerModelPackageTags.property.value"></a>

```go
Value *string
```

- *Type:* *string

The value for the tag.

You can specify a value that is 1 to 255 Unicode characters in length and cannot be prefixed with aws:. You can use any of the following characters: the set of Unicode letters, digits, whitespace, _, ., /, =, +, and -.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/awscc/1.112.0/docs/resources/sagemaker_model_package#value SagemakerModelPackage#value}

---

### SagemakerModelPackageValidationSpecification <a name="SagemakerModelPackageValidationSpecification" id="@cdktn/provider-awscc.sagemakerModelPackage.SagemakerModelPackageValidationSpecification"></a>

#### Initializer <a name="Initializer" id="@cdktn/provider-awscc.sagemakerModelPackage.SagemakerModelPackageValidationSpecification.Initializer"></a>

```go
import "github.com/cdktn-io/cdktn-provider-awscc-go/sagemaker/v3/sagemakermodelpackage"

&sagemakermodelpackage.SagemakerModelPackageValidationSpecification {
	ValidationProfiles: interface{},
	ValidationRole: *string,
}
```

#### Properties <a name="Properties" id="Properties"></a>

| **Name** | **Type** | **Description** |
| --- | --- | --- |
| <code><a href="#@cdktn/provider-awscc.sagemakerModelPackage.SagemakerModelPackageValidationSpecification.property.validationProfiles">ValidationProfiles</a></code> | <code>interface{}</code> | Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/awscc/1.112.0/docs/resources/sagemaker_model_package#validation_profiles SagemakerModelPackage#validation_profiles}. |
| <code><a href="#@cdktn/provider-awscc.sagemakerModelPackage.SagemakerModelPackageValidationSpecification.property.validationRole">ValidationRole</a></code> | <code>*string</code> | The IAM roles to be used for the validation of the model package. |

---

##### `ValidationProfiles`<sup>Optional</sup> <a name="ValidationProfiles" id="@cdktn/provider-awscc.sagemakerModelPackage.SagemakerModelPackageValidationSpecification.property.validationProfiles"></a>

```go
ValidationProfiles interface{}
```

- *Type:* interface{}

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/awscc/1.112.0/docs/resources/sagemaker_model_package#validation_profiles SagemakerModelPackage#validation_profiles}.

---

##### `ValidationRole`<sup>Optional</sup> <a name="ValidationRole" id="@cdktn/provider-awscc.sagemakerModelPackage.SagemakerModelPackageValidationSpecification.property.validationRole"></a>

```go
ValidationRole *string
```

- *Type:* *string

The IAM roles to be used for the validation of the model package.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/awscc/1.112.0/docs/resources/sagemaker_model_package#validation_role SagemakerModelPackage#validation_role}

---

### SagemakerModelPackageValidationSpecificationValidationProfiles <a name="SagemakerModelPackageValidationSpecificationValidationProfiles" id="@cdktn/provider-awscc.sagemakerModelPackage.SagemakerModelPackageValidationSpecificationValidationProfiles"></a>

#### Initializer <a name="Initializer" id="@cdktn/provider-awscc.sagemakerModelPackage.SagemakerModelPackageValidationSpecificationValidationProfiles.Initializer"></a>

```go
import "github.com/cdktn-io/cdktn-provider-awscc-go/sagemaker/v3/sagemakermodelpackage"

&sagemakermodelpackage.SagemakerModelPackageValidationSpecificationValidationProfiles {
	ProfileName: *string,
	TransformJobDefinition: github.com/cdktn-io/cdktn-provider-awscc-go/sagemaker/v3.sagemakerModelPackage.SagemakerModelPackageValidationSpecificationValidationProfilesTransformJobDefinition,
}
```

#### Properties <a name="Properties" id="Properties"></a>

| **Name** | **Type** | **Description** |
| --- | --- | --- |
| <code><a href="#@cdktn/provider-awscc.sagemakerModelPackage.SagemakerModelPackageValidationSpecificationValidationProfiles.property.profileName">ProfileName</a></code> | <code>*string</code> | The name of the profile for the model package. |
| <code><a href="#@cdktn/provider-awscc.sagemakerModelPackage.SagemakerModelPackageValidationSpecificationValidationProfiles.property.transformJobDefinition">TransformJobDefinition</a></code> | <code><a href="#@cdktn/provider-awscc.sagemakerModelPackage.SagemakerModelPackageValidationSpecificationValidationProfilesTransformJobDefinition">SagemakerModelPackageValidationSpecificationValidationProfilesTransformJobDefinition</a></code> | Defines the input needed to run a transform job using the inference specification specified in the algorithm. |

---

##### `ProfileName`<sup>Optional</sup> <a name="ProfileName" id="@cdktn/provider-awscc.sagemakerModelPackage.SagemakerModelPackageValidationSpecificationValidationProfiles.property.profileName"></a>

```go
ProfileName *string
```

- *Type:* *string

The name of the profile for the model package.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/awscc/1.112.0/docs/resources/sagemaker_model_package#profile_name SagemakerModelPackage#profile_name}

---

##### `TransformJobDefinition`<sup>Optional</sup> <a name="TransformJobDefinition" id="@cdktn/provider-awscc.sagemakerModelPackage.SagemakerModelPackageValidationSpecificationValidationProfiles.property.transformJobDefinition"></a>

```go
TransformJobDefinition SagemakerModelPackageValidationSpecificationValidationProfilesTransformJobDefinition
```

- *Type:* <a href="#@cdktn/provider-awscc.sagemakerModelPackage.SagemakerModelPackageValidationSpecificationValidationProfilesTransformJobDefinition">SagemakerModelPackageValidationSpecificationValidationProfilesTransformJobDefinition</a>

Defines the input needed to run a transform job using the inference specification specified in the algorithm.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/awscc/1.112.0/docs/resources/sagemaker_model_package#transform_job_definition SagemakerModelPackage#transform_job_definition}

---

### SagemakerModelPackageValidationSpecificationValidationProfilesTransformJobDefinition <a name="SagemakerModelPackageValidationSpecificationValidationProfilesTransformJobDefinition" id="@cdktn/provider-awscc.sagemakerModelPackage.SagemakerModelPackageValidationSpecificationValidationProfilesTransformJobDefinition"></a>

#### Initializer <a name="Initializer" id="@cdktn/provider-awscc.sagemakerModelPackage.SagemakerModelPackageValidationSpecificationValidationProfilesTransformJobDefinition.Initializer"></a>

```go
import "github.com/cdktn-io/cdktn-provider-awscc-go/sagemaker/v3/sagemakermodelpackage"

&sagemakermodelpackage.SagemakerModelPackageValidationSpecificationValidationProfilesTransformJobDefinition {
	BatchStrategy: *string,
	Environment: *map[string]*string,
	MaxConcurrentTransforms: *f64,
	MaxPayloadInMb: *f64,
	TransformInput: github.com/cdktn-io/cdktn-provider-awscc-go/sagemaker/v3.sagemakerModelPackage.SagemakerModelPackageValidationSpecificationValidationProfilesTransformJobDefinitionTransformInput,
	TransformOutput: github.com/cdktn-io/cdktn-provider-awscc-go/sagemaker/v3.sagemakerModelPackage.SagemakerModelPackageValidationSpecificationValidationProfilesTransformJobDefinitionTransformOutput,
	TransformResources: github.com/cdktn-io/cdktn-provider-awscc-go/sagemaker/v3.sagemakerModelPackage.SagemakerModelPackageValidationSpecificationValidationProfilesTransformJobDefinitionTransformResources,
}
```

#### Properties <a name="Properties" id="Properties"></a>

| **Name** | **Type** | **Description** |
| --- | --- | --- |
| <code><a href="#@cdktn/provider-awscc.sagemakerModelPackage.SagemakerModelPackageValidationSpecificationValidationProfilesTransformJobDefinition.property.batchStrategy">BatchStrategy</a></code> | <code>*string</code> | A string that determines the number of records included in a single mini-batch. |
| <code><a href="#@cdktn/provider-awscc.sagemakerModelPackage.SagemakerModelPackageValidationSpecificationValidationProfilesTransformJobDefinition.property.environment">Environment</a></code> | <code>*map[string]*string</code> | Sets the environment variables in the Docker container. |
| <code><a href="#@cdktn/provider-awscc.sagemakerModelPackage.SagemakerModelPackageValidationSpecificationValidationProfilesTransformJobDefinition.property.maxConcurrentTransforms">MaxConcurrentTransforms</a></code> | <code>*f64</code> | The maximum number of parallel requests that can be sent to each instance in a transform job. |
| <code><a href="#@cdktn/provider-awscc.sagemakerModelPackage.SagemakerModelPackageValidationSpecificationValidationProfilesTransformJobDefinition.property.maxPayloadInMb">MaxPayloadInMb</a></code> | <code>*f64</code> | The maximum payload size allowed, in MB. A payload is the data portion of a record (without metadata). |
| <code><a href="#@cdktn/provider-awscc.sagemakerModelPackage.SagemakerModelPackageValidationSpecificationValidationProfilesTransformJobDefinition.property.transformInput">TransformInput</a></code> | <code><a href="#@cdktn/provider-awscc.sagemakerModelPackage.SagemakerModelPackageValidationSpecificationValidationProfilesTransformJobDefinitionTransformInput">SagemakerModelPackageValidationSpecificationValidationProfilesTransformJobDefinitionTransformInput</a></code> | Describes the input source of a transform job and the way the transform job consumes it. |
| <code><a href="#@cdktn/provider-awscc.sagemakerModelPackage.SagemakerModelPackageValidationSpecificationValidationProfilesTransformJobDefinition.property.transformOutput">TransformOutput</a></code> | <code><a href="#@cdktn/provider-awscc.sagemakerModelPackage.SagemakerModelPackageValidationSpecificationValidationProfilesTransformJobDefinitionTransformOutput">SagemakerModelPackageValidationSpecificationValidationProfilesTransformJobDefinitionTransformOutput</a></code> | Describes the results of a transform job. |
| <code><a href="#@cdktn/provider-awscc.sagemakerModelPackage.SagemakerModelPackageValidationSpecificationValidationProfilesTransformJobDefinition.property.transformResources">TransformResources</a></code> | <code><a href="#@cdktn/provider-awscc.sagemakerModelPackage.SagemakerModelPackageValidationSpecificationValidationProfilesTransformJobDefinitionTransformResources">SagemakerModelPackageValidationSpecificationValidationProfilesTransformJobDefinitionTransformResources</a></code> | Describes the resources, including ML instance types and ML instance count, to use for transform job. |

---

##### `BatchStrategy`<sup>Optional</sup> <a name="BatchStrategy" id="@cdktn/provider-awscc.sagemakerModelPackage.SagemakerModelPackageValidationSpecificationValidationProfilesTransformJobDefinition.property.batchStrategy"></a>

```go
BatchStrategy *string
```

- *Type:* *string

A string that determines the number of records included in a single mini-batch.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/awscc/1.112.0/docs/resources/sagemaker_model_package#batch_strategy SagemakerModelPackage#batch_strategy}

---

##### `Environment`<sup>Optional</sup> <a name="Environment" id="@cdktn/provider-awscc.sagemakerModelPackage.SagemakerModelPackageValidationSpecificationValidationProfilesTransformJobDefinition.property.environment"></a>

```go
Environment *map[string]*string
```

- *Type:* *map[string]*string

Sets the environment variables in the Docker container.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/awscc/1.112.0/docs/resources/sagemaker_model_package#environment SagemakerModelPackage#environment}

---

##### `MaxConcurrentTransforms`<sup>Optional</sup> <a name="MaxConcurrentTransforms" id="@cdktn/provider-awscc.sagemakerModelPackage.SagemakerModelPackageValidationSpecificationValidationProfilesTransformJobDefinition.property.maxConcurrentTransforms"></a>

```go
MaxConcurrentTransforms *f64
```

- *Type:* *f64

The maximum number of parallel requests that can be sent to each instance in a transform job.

The default value is 1.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/awscc/1.112.0/docs/resources/sagemaker_model_package#max_concurrent_transforms SagemakerModelPackage#max_concurrent_transforms}

---

##### `MaxPayloadInMb`<sup>Optional</sup> <a name="MaxPayloadInMb" id="@cdktn/provider-awscc.sagemakerModelPackage.SagemakerModelPackageValidationSpecificationValidationProfilesTransformJobDefinition.property.maxPayloadInMb"></a>

```go
MaxPayloadInMb *f64
```

- *Type:* *f64

The maximum payload size allowed, in MB. A payload is the data portion of a record (without metadata).

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/awscc/1.112.0/docs/resources/sagemaker_model_package#max_payload_in_mb SagemakerModelPackage#max_payload_in_mb}

---

##### `TransformInput`<sup>Optional</sup> <a name="TransformInput" id="@cdktn/provider-awscc.sagemakerModelPackage.SagemakerModelPackageValidationSpecificationValidationProfilesTransformJobDefinition.property.transformInput"></a>

```go
TransformInput SagemakerModelPackageValidationSpecificationValidationProfilesTransformJobDefinitionTransformInput
```

- *Type:* <a href="#@cdktn/provider-awscc.sagemakerModelPackage.SagemakerModelPackageValidationSpecificationValidationProfilesTransformJobDefinitionTransformInput">SagemakerModelPackageValidationSpecificationValidationProfilesTransformJobDefinitionTransformInput</a>

Describes the input source of a transform job and the way the transform job consumes it.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/awscc/1.112.0/docs/resources/sagemaker_model_package#transform_input SagemakerModelPackage#transform_input}

---

##### `TransformOutput`<sup>Optional</sup> <a name="TransformOutput" id="@cdktn/provider-awscc.sagemakerModelPackage.SagemakerModelPackageValidationSpecificationValidationProfilesTransformJobDefinition.property.transformOutput"></a>

```go
TransformOutput SagemakerModelPackageValidationSpecificationValidationProfilesTransformJobDefinitionTransformOutput
```

- *Type:* <a href="#@cdktn/provider-awscc.sagemakerModelPackage.SagemakerModelPackageValidationSpecificationValidationProfilesTransformJobDefinitionTransformOutput">SagemakerModelPackageValidationSpecificationValidationProfilesTransformJobDefinitionTransformOutput</a>

Describes the results of a transform job.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/awscc/1.112.0/docs/resources/sagemaker_model_package#transform_output SagemakerModelPackage#transform_output}

---

##### `TransformResources`<sup>Optional</sup> <a name="TransformResources" id="@cdktn/provider-awscc.sagemakerModelPackage.SagemakerModelPackageValidationSpecificationValidationProfilesTransformJobDefinition.property.transformResources"></a>

```go
TransformResources SagemakerModelPackageValidationSpecificationValidationProfilesTransformJobDefinitionTransformResources
```

- *Type:* <a href="#@cdktn/provider-awscc.sagemakerModelPackage.SagemakerModelPackageValidationSpecificationValidationProfilesTransformJobDefinitionTransformResources">SagemakerModelPackageValidationSpecificationValidationProfilesTransformJobDefinitionTransformResources</a>

Describes the resources, including ML instance types and ML instance count, to use for transform job.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/awscc/1.112.0/docs/resources/sagemaker_model_package#transform_resources SagemakerModelPackage#transform_resources}

---

### SagemakerModelPackageValidationSpecificationValidationProfilesTransformJobDefinitionTransformInput <a name="SagemakerModelPackageValidationSpecificationValidationProfilesTransformJobDefinitionTransformInput" id="@cdktn/provider-awscc.sagemakerModelPackage.SagemakerModelPackageValidationSpecificationValidationProfilesTransformJobDefinitionTransformInput"></a>

#### Initializer <a name="Initializer" id="@cdktn/provider-awscc.sagemakerModelPackage.SagemakerModelPackageValidationSpecificationValidationProfilesTransformJobDefinitionTransformInput.Initializer"></a>

```go
import "github.com/cdktn-io/cdktn-provider-awscc-go/sagemaker/v3/sagemakermodelpackage"

&sagemakermodelpackage.SagemakerModelPackageValidationSpecificationValidationProfilesTransformJobDefinitionTransformInput {
	CompressionType: *string,
	ContentType: *string,
	DataSource: github.com/cdktn-io/cdktn-provider-awscc-go/sagemaker/v3.sagemakerModelPackage.SagemakerModelPackageValidationSpecificationValidationProfilesTransformJobDefinitionTransformInputDataSource,
	SplitType: *string,
}
```

#### Properties <a name="Properties" id="Properties"></a>

| **Name** | **Type** | **Description** |
| --- | --- | --- |
| <code><a href="#@cdktn/provider-awscc.sagemakerModelPackage.SagemakerModelPackageValidationSpecificationValidationProfilesTransformJobDefinitionTransformInput.property.compressionType">CompressionType</a></code> | <code>*string</code> | If your transform data is compressed, specify the compression type. |
| <code><a href="#@cdktn/provider-awscc.sagemakerModelPackage.SagemakerModelPackageValidationSpecificationValidationProfilesTransformJobDefinitionTransformInput.property.contentType">ContentType</a></code> | <code>*string</code> | The multipurpose internet mail extension (MIME) type of the data. |
| <code><a href="#@cdktn/provider-awscc.sagemakerModelPackage.SagemakerModelPackageValidationSpecificationValidationProfilesTransformJobDefinitionTransformInput.property.dataSource">DataSource</a></code> | <code><a href="#@cdktn/provider-awscc.sagemakerModelPackage.SagemakerModelPackageValidationSpecificationValidationProfilesTransformJobDefinitionTransformInputDataSource">SagemakerModelPackageValidationSpecificationValidationProfilesTransformJobDefinitionTransformInputDataSource</a></code> | Describes the input source of a transform job and the way the transform job consumes it. |
| <code><a href="#@cdktn/provider-awscc.sagemakerModelPackage.SagemakerModelPackageValidationSpecificationValidationProfilesTransformJobDefinitionTransformInput.property.splitType">SplitType</a></code> | <code>*string</code> | The method to use to split the transform job's data files into smaller batches. |

---

##### `CompressionType`<sup>Optional</sup> <a name="CompressionType" id="@cdktn/provider-awscc.sagemakerModelPackage.SagemakerModelPackageValidationSpecificationValidationProfilesTransformJobDefinitionTransformInput.property.compressionType"></a>

```go
CompressionType *string
```

- *Type:* *string

If your transform data is compressed, specify the compression type.

Amazon SageMaker automatically decompresses the data for the transform job accordingly. The default value is None.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/awscc/1.112.0/docs/resources/sagemaker_model_package#compression_type SagemakerModelPackage#compression_type}

---

##### `ContentType`<sup>Optional</sup> <a name="ContentType" id="@cdktn/provider-awscc.sagemakerModelPackage.SagemakerModelPackageValidationSpecificationValidationProfilesTransformJobDefinitionTransformInput.property.contentType"></a>

```go
ContentType *string
```

- *Type:* *string

The multipurpose internet mail extension (MIME) type of the data.

Amazon SageMaker uses the MIME type with each http call to transfer data to the transform job.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/awscc/1.112.0/docs/resources/sagemaker_model_package#content_type SagemakerModelPackage#content_type}

---

##### `DataSource`<sup>Optional</sup> <a name="DataSource" id="@cdktn/provider-awscc.sagemakerModelPackage.SagemakerModelPackageValidationSpecificationValidationProfilesTransformJobDefinitionTransformInput.property.dataSource"></a>

```go
DataSource SagemakerModelPackageValidationSpecificationValidationProfilesTransformJobDefinitionTransformInputDataSource
```

- *Type:* <a href="#@cdktn/provider-awscc.sagemakerModelPackage.SagemakerModelPackageValidationSpecificationValidationProfilesTransformJobDefinitionTransformInputDataSource">SagemakerModelPackageValidationSpecificationValidationProfilesTransformJobDefinitionTransformInputDataSource</a>

Describes the input source of a transform job and the way the transform job consumes it.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/awscc/1.112.0/docs/resources/sagemaker_model_package#data_source SagemakerModelPackage#data_source}

---

##### `SplitType`<sup>Optional</sup> <a name="SplitType" id="@cdktn/provider-awscc.sagemakerModelPackage.SagemakerModelPackageValidationSpecificationValidationProfilesTransformJobDefinitionTransformInput.property.splitType"></a>

```go
SplitType *string
```

- *Type:* *string

The method to use to split the transform job's data files into smaller batches.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/awscc/1.112.0/docs/resources/sagemaker_model_package#split_type SagemakerModelPackage#split_type}

---

### SagemakerModelPackageValidationSpecificationValidationProfilesTransformJobDefinitionTransformInputDataSource <a name="SagemakerModelPackageValidationSpecificationValidationProfilesTransformJobDefinitionTransformInputDataSource" id="@cdktn/provider-awscc.sagemakerModelPackage.SagemakerModelPackageValidationSpecificationValidationProfilesTransformJobDefinitionTransformInputDataSource"></a>

#### Initializer <a name="Initializer" id="@cdktn/provider-awscc.sagemakerModelPackage.SagemakerModelPackageValidationSpecificationValidationProfilesTransformJobDefinitionTransformInputDataSource.Initializer"></a>

```go
import "github.com/cdktn-io/cdktn-provider-awscc-go/sagemaker/v3/sagemakermodelpackage"

&sagemakermodelpackage.SagemakerModelPackageValidationSpecificationValidationProfilesTransformJobDefinitionTransformInputDataSource {
	S3DataSource: github.com/cdktn-io/cdktn-provider-awscc-go/sagemaker/v3.sagemakerModelPackage.SagemakerModelPackageValidationSpecificationValidationProfilesTransformJobDefinitionTransformInputDataSourceS3DataSource,
}
```

#### Properties <a name="Properties" id="Properties"></a>

| **Name** | **Type** | **Description** |
| --- | --- | --- |
| <code><a href="#@cdktn/provider-awscc.sagemakerModelPackage.SagemakerModelPackageValidationSpecificationValidationProfilesTransformJobDefinitionTransformInputDataSource.property.s3DataSource">S3DataSource</a></code> | <code><a href="#@cdktn/provider-awscc.sagemakerModelPackage.SagemakerModelPackageValidationSpecificationValidationProfilesTransformJobDefinitionTransformInputDataSourceS3DataSource">SagemakerModelPackageValidationSpecificationValidationProfilesTransformJobDefinitionTransformInputDataSourceS3DataSource</a></code> | Describes the S3 data source. |

---

##### `S3DataSource`<sup>Optional</sup> <a name="S3DataSource" id="@cdktn/provider-awscc.sagemakerModelPackage.SagemakerModelPackageValidationSpecificationValidationProfilesTransformJobDefinitionTransformInputDataSource.property.s3DataSource"></a>

```go
S3DataSource SagemakerModelPackageValidationSpecificationValidationProfilesTransformJobDefinitionTransformInputDataSourceS3DataSource
```

- *Type:* <a href="#@cdktn/provider-awscc.sagemakerModelPackage.SagemakerModelPackageValidationSpecificationValidationProfilesTransformJobDefinitionTransformInputDataSourceS3DataSource">SagemakerModelPackageValidationSpecificationValidationProfilesTransformJobDefinitionTransformInputDataSourceS3DataSource</a>

Describes the S3 data source.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/awscc/1.112.0/docs/resources/sagemaker_model_package#s3_data_source SagemakerModelPackage#s3_data_source}

---

### SagemakerModelPackageValidationSpecificationValidationProfilesTransformJobDefinitionTransformInputDataSourceS3DataSource <a name="SagemakerModelPackageValidationSpecificationValidationProfilesTransformJobDefinitionTransformInputDataSourceS3DataSource" id="@cdktn/provider-awscc.sagemakerModelPackage.SagemakerModelPackageValidationSpecificationValidationProfilesTransformJobDefinitionTransformInputDataSourceS3DataSource"></a>

#### Initializer <a name="Initializer" id="@cdktn/provider-awscc.sagemakerModelPackage.SagemakerModelPackageValidationSpecificationValidationProfilesTransformJobDefinitionTransformInputDataSourceS3DataSource.Initializer"></a>

```go
import "github.com/cdktn-io/cdktn-provider-awscc-go/sagemaker/v3/sagemakermodelpackage"

&sagemakermodelpackage.SagemakerModelPackageValidationSpecificationValidationProfilesTransformJobDefinitionTransformInputDataSourceS3DataSource {
	S3DataType: *string,
	S3Uri: *string,
}
```

#### Properties <a name="Properties" id="Properties"></a>

| **Name** | **Type** | **Description** |
| --- | --- | --- |
| <code><a href="#@cdktn/provider-awscc.sagemakerModelPackage.SagemakerModelPackageValidationSpecificationValidationProfilesTransformJobDefinitionTransformInputDataSourceS3DataSource.property.s3DataType">S3DataType</a></code> | <code>*string</code> | The S3 Data Source Type. |
| <code><a href="#@cdktn/provider-awscc.sagemakerModelPackage.SagemakerModelPackageValidationSpecificationValidationProfilesTransformJobDefinitionTransformInputDataSourceS3DataSource.property.s3Uri">S3Uri</a></code> | <code>*string</code> | Depending on the value specified for the S3DataType, identifies either a key name prefix or a manifest. |

---

##### `S3DataType`<sup>Optional</sup> <a name="S3DataType" id="@cdktn/provider-awscc.sagemakerModelPackage.SagemakerModelPackageValidationSpecificationValidationProfilesTransformJobDefinitionTransformInputDataSourceS3DataSource.property.s3DataType"></a>

```go
S3DataType *string
```

- *Type:* *string

The S3 Data Source Type.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/awscc/1.112.0/docs/resources/sagemaker_model_package#s3_data_type SagemakerModelPackage#s3_data_type}

---

##### `S3Uri`<sup>Optional</sup> <a name="S3Uri" id="@cdktn/provider-awscc.sagemakerModelPackage.SagemakerModelPackageValidationSpecificationValidationProfilesTransformJobDefinitionTransformInputDataSourceS3DataSource.property.s3Uri"></a>

```go
S3Uri *string
```

- *Type:* *string

Depending on the value specified for the S3DataType, identifies either a key name prefix or a manifest.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/awscc/1.112.0/docs/resources/sagemaker_model_package#s3_uri SagemakerModelPackage#s3_uri}

---

### SagemakerModelPackageValidationSpecificationValidationProfilesTransformJobDefinitionTransformOutput <a name="SagemakerModelPackageValidationSpecificationValidationProfilesTransformJobDefinitionTransformOutput" id="@cdktn/provider-awscc.sagemakerModelPackage.SagemakerModelPackageValidationSpecificationValidationProfilesTransformJobDefinitionTransformOutput"></a>

#### Initializer <a name="Initializer" id="@cdktn/provider-awscc.sagemakerModelPackage.SagemakerModelPackageValidationSpecificationValidationProfilesTransformJobDefinitionTransformOutput.Initializer"></a>

```go
import "github.com/cdktn-io/cdktn-provider-awscc-go/sagemaker/v3/sagemakermodelpackage"

&sagemakermodelpackage.SagemakerModelPackageValidationSpecificationValidationProfilesTransformJobDefinitionTransformOutput {
	Accept: *string,
	AssembleWith: *string,
	KmsKeyId: *string,
	S3OutputPath: *string,
}
```

#### Properties <a name="Properties" id="Properties"></a>

| **Name** | **Type** | **Description** |
| --- | --- | --- |
| <code><a href="#@cdktn/provider-awscc.sagemakerModelPackage.SagemakerModelPackageValidationSpecificationValidationProfilesTransformJobDefinitionTransformOutput.property.accept">Accept</a></code> | <code>*string</code> | The MIME type used to specify the output data. |
| <code><a href="#@cdktn/provider-awscc.sagemakerModelPackage.SagemakerModelPackageValidationSpecificationValidationProfilesTransformJobDefinitionTransformOutput.property.assembleWith">AssembleWith</a></code> | <code>*string</code> | Defines how to assemble the results of the transform job as a single S3 object. |
| <code><a href="#@cdktn/provider-awscc.sagemakerModelPackage.SagemakerModelPackageValidationSpecificationValidationProfilesTransformJobDefinitionTransformOutput.property.kmsKeyId">KmsKeyId</a></code> | <code>*string</code> | The AWS Key Management Service (AWS KMS) key that Amazon SageMaker uses to encrypt the model artifacts at rest using Amazon S3 server-side encryption. |
| <code><a href="#@cdktn/provider-awscc.sagemakerModelPackage.SagemakerModelPackageValidationSpecificationValidationProfilesTransformJobDefinitionTransformOutput.property.s3OutputPath">S3OutputPath</a></code> | <code>*string</code> | The Amazon S3 path where you want Amazon SageMaker to store the results of the transform job. |

---

##### `Accept`<sup>Optional</sup> <a name="Accept" id="@cdktn/provider-awscc.sagemakerModelPackage.SagemakerModelPackageValidationSpecificationValidationProfilesTransformJobDefinitionTransformOutput.property.accept"></a>

```go
Accept *string
```

- *Type:* *string

The MIME type used to specify the output data.

Amazon SageMaker uses the MIME type with each http call to transfer data from the transform job.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/awscc/1.112.0/docs/resources/sagemaker_model_package#accept SagemakerModelPackage#accept}

---

##### `AssembleWith`<sup>Optional</sup> <a name="AssembleWith" id="@cdktn/provider-awscc.sagemakerModelPackage.SagemakerModelPackageValidationSpecificationValidationProfilesTransformJobDefinitionTransformOutput.property.assembleWith"></a>

```go
AssembleWith *string
```

- *Type:* *string

Defines how to assemble the results of the transform job as a single S3 object.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/awscc/1.112.0/docs/resources/sagemaker_model_package#assemble_with SagemakerModelPackage#assemble_with}

---

##### `KmsKeyId`<sup>Optional</sup> <a name="KmsKeyId" id="@cdktn/provider-awscc.sagemakerModelPackage.SagemakerModelPackageValidationSpecificationValidationProfilesTransformJobDefinitionTransformOutput.property.kmsKeyId"></a>

```go
KmsKeyId *string
```

- *Type:* *string

The AWS Key Management Service (AWS KMS) key that Amazon SageMaker uses to encrypt the model artifacts at rest using Amazon S3 server-side encryption.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/awscc/1.112.0/docs/resources/sagemaker_model_package#kms_key_id SagemakerModelPackage#kms_key_id}

---

##### `S3OutputPath`<sup>Optional</sup> <a name="S3OutputPath" id="@cdktn/provider-awscc.sagemakerModelPackage.SagemakerModelPackageValidationSpecificationValidationProfilesTransformJobDefinitionTransformOutput.property.s3OutputPath"></a>

```go
S3OutputPath *string
```

- *Type:* *string

The Amazon S3 path where you want Amazon SageMaker to store the results of the transform job.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/awscc/1.112.0/docs/resources/sagemaker_model_package#s3_output_path SagemakerModelPackage#s3_output_path}

---

### SagemakerModelPackageValidationSpecificationValidationProfilesTransformJobDefinitionTransformResources <a name="SagemakerModelPackageValidationSpecificationValidationProfilesTransformJobDefinitionTransformResources" id="@cdktn/provider-awscc.sagemakerModelPackage.SagemakerModelPackageValidationSpecificationValidationProfilesTransformJobDefinitionTransformResources"></a>

#### Initializer <a name="Initializer" id="@cdktn/provider-awscc.sagemakerModelPackage.SagemakerModelPackageValidationSpecificationValidationProfilesTransformJobDefinitionTransformResources.Initializer"></a>

```go
import "github.com/cdktn-io/cdktn-provider-awscc-go/sagemaker/v3/sagemakermodelpackage"

&sagemakermodelpackage.SagemakerModelPackageValidationSpecificationValidationProfilesTransformJobDefinitionTransformResources {
	InstanceCount: *f64,
	InstanceType: *string,
	VolumeKmsKeyId: *string,
}
```

#### Properties <a name="Properties" id="Properties"></a>

| **Name** | **Type** | **Description** |
| --- | --- | --- |
| <code><a href="#@cdktn/provider-awscc.sagemakerModelPackage.SagemakerModelPackageValidationSpecificationValidationProfilesTransformJobDefinitionTransformResources.property.instanceCount">InstanceCount</a></code> | <code>*f64</code> | The number of ML compute instances to use in the transform job. |
| <code><a href="#@cdktn/provider-awscc.sagemakerModelPackage.SagemakerModelPackageValidationSpecificationValidationProfilesTransformJobDefinitionTransformResources.property.instanceType">InstanceType</a></code> | <code>*string</code> | The ML compute instance type for the transform job. |
| <code><a href="#@cdktn/provider-awscc.sagemakerModelPackage.SagemakerModelPackageValidationSpecificationValidationProfilesTransformJobDefinitionTransformResources.property.volumeKmsKeyId">VolumeKmsKeyId</a></code> | <code>*string</code> | The AWS Key Management Service (AWS KMS) key that Amazon SageMaker uses to encrypt model data on the storage volume attached to the ML compute instance(s) that run the batch transform job. |

---

##### `InstanceCount`<sup>Optional</sup> <a name="InstanceCount" id="@cdktn/provider-awscc.sagemakerModelPackage.SagemakerModelPackageValidationSpecificationValidationProfilesTransformJobDefinitionTransformResources.property.instanceCount"></a>

```go
InstanceCount *f64
```

- *Type:* *f64

The number of ML compute instances to use in the transform job.

For distributed transform jobs, specify a value greater than 1. The default value is 1.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/awscc/1.112.0/docs/resources/sagemaker_model_package#instance_count SagemakerModelPackage#instance_count}

---

##### `InstanceType`<sup>Optional</sup> <a name="InstanceType" id="@cdktn/provider-awscc.sagemakerModelPackage.SagemakerModelPackageValidationSpecificationValidationProfilesTransformJobDefinitionTransformResources.property.instanceType"></a>

```go
InstanceType *string
```

- *Type:* *string

The ML compute instance type for the transform job.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/awscc/1.112.0/docs/resources/sagemaker_model_package#instance_type SagemakerModelPackage#instance_type}

---

##### `VolumeKmsKeyId`<sup>Optional</sup> <a name="VolumeKmsKeyId" id="@cdktn/provider-awscc.sagemakerModelPackage.SagemakerModelPackageValidationSpecificationValidationProfilesTransformJobDefinitionTransformResources.property.volumeKmsKeyId"></a>

```go
VolumeKmsKeyId *string
```

- *Type:* *string

The AWS Key Management Service (AWS KMS) key that Amazon SageMaker uses to encrypt model data on the storage volume attached to the ML compute instance(s) that run the batch transform job.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/awscc/1.112.0/docs/resources/sagemaker_model_package#volume_kms_key_id SagemakerModelPackage#volume_kms_key_id}

---

## Classes <a name="Classes" id="Classes"></a>

### SagemakerModelPackageAdditionalInferenceSpecificationsList <a name="SagemakerModelPackageAdditionalInferenceSpecificationsList" id="@cdktn/provider-awscc.sagemakerModelPackage.SagemakerModelPackageAdditionalInferenceSpecificationsList"></a>

#### Initializers <a name="Initializers" id="@cdktn/provider-awscc.sagemakerModelPackage.SagemakerModelPackageAdditionalInferenceSpecificationsList.Initializer"></a>

```go
import "github.com/cdktn-io/cdktn-provider-awscc-go/sagemaker/v3/sagemakermodelpackage"

sagemakermodelpackage.NewSagemakerModelPackageAdditionalInferenceSpecificationsList(terraformResource IInterpolatingParent, terraformAttribute *string, wrapsSet *bool) SagemakerModelPackageAdditionalInferenceSpecificationsList
```

| **Name** | **Type** | **Description** |
| --- | --- | --- |
| <code><a href="#@cdktn/provider-awscc.sagemakerModelPackage.SagemakerModelPackageAdditionalInferenceSpecificationsList.Initializer.parameter.terraformResource">terraformResource</a></code> | <code>github.com/open-constructs/cdk-terrain-go/cdktn.IInterpolatingParent</code> | The parent resource. |
| <code><a href="#@cdktn/provider-awscc.sagemakerModelPackage.SagemakerModelPackageAdditionalInferenceSpecificationsList.Initializer.parameter.terraformAttribute">terraformAttribute</a></code> | <code>*string</code> | The attribute on the parent resource this class is referencing. |
| <code><a href="#@cdktn/provider-awscc.sagemakerModelPackage.SagemakerModelPackageAdditionalInferenceSpecificationsList.Initializer.parameter.wrapsSet">wrapsSet</a></code> | <code>*bool</code> | whether the list is wrapping a set (will add tolist() to be able to access an item via an index). |

---

##### `terraformResource`<sup>Required</sup> <a name="terraformResource" id="@cdktn/provider-awscc.sagemakerModelPackage.SagemakerModelPackageAdditionalInferenceSpecificationsList.Initializer.parameter.terraformResource"></a>

- *Type:* github.com/open-constructs/cdk-terrain-go/cdktn.IInterpolatingParent

The parent resource.

---

##### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-awscc.sagemakerModelPackage.SagemakerModelPackageAdditionalInferenceSpecificationsList.Initializer.parameter.terraformAttribute"></a>

- *Type:* *string

The attribute on the parent resource this class is referencing.

---

##### `wrapsSet`<sup>Required</sup> <a name="wrapsSet" id="@cdktn/provider-awscc.sagemakerModelPackage.SagemakerModelPackageAdditionalInferenceSpecificationsList.Initializer.parameter.wrapsSet"></a>

- *Type:* *bool

whether the list is wrapping a set (will add tolist() to be able to access an item via an index).

---

#### Methods <a name="Methods" id="Methods"></a>

| **Name** | **Description** |
| --- | --- |
| <code><a href="#@cdktn/provider-awscc.sagemakerModelPackage.SagemakerModelPackageAdditionalInferenceSpecificationsList.allWithMapKey">AllWithMapKey</a></code> | Creating an iterator for this complex list. |
| <code><a href="#@cdktn/provider-awscc.sagemakerModelPackage.SagemakerModelPackageAdditionalInferenceSpecificationsList.computeFqn">ComputeFqn</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.sagemakerModelPackage.SagemakerModelPackageAdditionalInferenceSpecificationsList.resolve">Resolve</a></code> | Produce the Token's value at resolution time. |
| <code><a href="#@cdktn/provider-awscc.sagemakerModelPackage.SagemakerModelPackageAdditionalInferenceSpecificationsList.toString">ToString</a></code> | Return a string representation of this resolvable object. |
| <code><a href="#@cdktn/provider-awscc.sagemakerModelPackage.SagemakerModelPackageAdditionalInferenceSpecificationsList.get">Get</a></code> | *No description.* |

---

##### `AllWithMapKey` <a name="AllWithMapKey" id="@cdktn/provider-awscc.sagemakerModelPackage.SagemakerModelPackageAdditionalInferenceSpecificationsList.allWithMapKey"></a>

```go
func AllWithMapKey(mapKeyAttributeName *string) DynamicListTerraformIterator
```

Creating an iterator for this complex list.

The list will be converted into a map with the mapKeyAttributeName as the key.

###### `mapKeyAttributeName`<sup>Required</sup> <a name="mapKeyAttributeName" id="@cdktn/provider-awscc.sagemakerModelPackage.SagemakerModelPackageAdditionalInferenceSpecificationsList.allWithMapKey.parameter.mapKeyAttributeName"></a>

- *Type:* *string

---

##### `ComputeFqn` <a name="ComputeFqn" id="@cdktn/provider-awscc.sagemakerModelPackage.SagemakerModelPackageAdditionalInferenceSpecificationsList.computeFqn"></a>

```go
func ComputeFqn() *string
```

##### `Resolve` <a name="Resolve" id="@cdktn/provider-awscc.sagemakerModelPackage.SagemakerModelPackageAdditionalInferenceSpecificationsList.resolve"></a>

```go
func Resolve(_context IResolveContext) interface{}
```

Produce the Token's value at resolution time.

###### `_context`<sup>Required</sup> <a name="_context" id="@cdktn/provider-awscc.sagemakerModelPackage.SagemakerModelPackageAdditionalInferenceSpecificationsList.resolve.parameter._context"></a>

- *Type:* github.com/open-constructs/cdk-terrain-go/cdktn.IResolveContext

---

##### `ToString` <a name="ToString" id="@cdktn/provider-awscc.sagemakerModelPackage.SagemakerModelPackageAdditionalInferenceSpecificationsList.toString"></a>

```go
func ToString() *string
```

Return a string representation of this resolvable object.

Returns a reversible string representation.

##### `Get` <a name="Get" id="@cdktn/provider-awscc.sagemakerModelPackage.SagemakerModelPackageAdditionalInferenceSpecificationsList.get"></a>

```go
func Get(index *f64) SagemakerModelPackageAdditionalInferenceSpecificationsOutputReference
```

###### `index`<sup>Required</sup> <a name="index" id="@cdktn/provider-awscc.sagemakerModelPackage.SagemakerModelPackageAdditionalInferenceSpecificationsList.get.parameter.index"></a>

- *Type:* *f64

the index of the item to return.

---


#### Properties <a name="Properties" id="Properties"></a>

| **Name** | **Type** | **Description** |
| --- | --- | --- |
| <code><a href="#@cdktn/provider-awscc.sagemakerModelPackage.SagemakerModelPackageAdditionalInferenceSpecificationsList.property.creationStack">CreationStack</a></code> | <code>*[]*string</code> | The creation stack of this resolvable which will be appended to errors thrown during resolution. |
| <code><a href="#@cdktn/provider-awscc.sagemakerModelPackage.SagemakerModelPackageAdditionalInferenceSpecificationsList.property.fqn">Fqn</a></code> | <code>*string</code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.sagemakerModelPackage.SagemakerModelPackageAdditionalInferenceSpecificationsList.property.internalValue">InternalValue</a></code> | <code>interface{}</code> | *No description.* |

---

##### `CreationStack`<sup>Required</sup> <a name="CreationStack" id="@cdktn/provider-awscc.sagemakerModelPackage.SagemakerModelPackageAdditionalInferenceSpecificationsList.property.creationStack"></a>

```go
func CreationStack() *[]*string
```

- *Type:* *[]*string

The creation stack of this resolvable which will be appended to errors thrown during resolution.

If this returns an empty array the stack will not be attached.

---

##### `Fqn`<sup>Required</sup> <a name="Fqn" id="@cdktn/provider-awscc.sagemakerModelPackage.SagemakerModelPackageAdditionalInferenceSpecificationsList.property.fqn"></a>

```go
func Fqn() *string
```

- *Type:* *string

---

##### `InternalValue`<sup>Optional</sup> <a name="InternalValue" id="@cdktn/provider-awscc.sagemakerModelPackage.SagemakerModelPackageAdditionalInferenceSpecificationsList.property.internalValue"></a>

```go
func InternalValue() interface{}
```

- *Type:* interface{}

---


### SagemakerModelPackageAdditionalInferenceSpecificationsOutputReference <a name="SagemakerModelPackageAdditionalInferenceSpecificationsOutputReference" id="@cdktn/provider-awscc.sagemakerModelPackage.SagemakerModelPackageAdditionalInferenceSpecificationsOutputReference"></a>

#### Initializers <a name="Initializers" id="@cdktn/provider-awscc.sagemakerModelPackage.SagemakerModelPackageAdditionalInferenceSpecificationsOutputReference.Initializer"></a>

```go
import "github.com/cdktn-io/cdktn-provider-awscc-go/sagemaker/v3/sagemakermodelpackage"

sagemakermodelpackage.NewSagemakerModelPackageAdditionalInferenceSpecificationsOutputReference(terraformResource IInterpolatingParent, terraformAttribute *string, complexObjectIndex *f64, complexObjectIsFromSet *bool) SagemakerModelPackageAdditionalInferenceSpecificationsOutputReference
```

| **Name** | **Type** | **Description** |
| --- | --- | --- |
| <code><a href="#@cdktn/provider-awscc.sagemakerModelPackage.SagemakerModelPackageAdditionalInferenceSpecificationsOutputReference.Initializer.parameter.terraformResource">terraformResource</a></code> | <code>github.com/open-constructs/cdk-terrain-go/cdktn.IInterpolatingParent</code> | The parent resource. |
| <code><a href="#@cdktn/provider-awscc.sagemakerModelPackage.SagemakerModelPackageAdditionalInferenceSpecificationsOutputReference.Initializer.parameter.terraformAttribute">terraformAttribute</a></code> | <code>*string</code> | The attribute on the parent resource this class is referencing. |
| <code><a href="#@cdktn/provider-awscc.sagemakerModelPackage.SagemakerModelPackageAdditionalInferenceSpecificationsOutputReference.Initializer.parameter.complexObjectIndex">complexObjectIndex</a></code> | <code>*f64</code> | the index of this item in the list. |
| <code><a href="#@cdktn/provider-awscc.sagemakerModelPackage.SagemakerModelPackageAdditionalInferenceSpecificationsOutputReference.Initializer.parameter.complexObjectIsFromSet">complexObjectIsFromSet</a></code> | <code>*bool</code> | whether the list is wrapping a set (will add tolist() to be able to access an item via an index). |

---

##### `terraformResource`<sup>Required</sup> <a name="terraformResource" id="@cdktn/provider-awscc.sagemakerModelPackage.SagemakerModelPackageAdditionalInferenceSpecificationsOutputReference.Initializer.parameter.terraformResource"></a>

- *Type:* github.com/open-constructs/cdk-terrain-go/cdktn.IInterpolatingParent

The parent resource.

---

##### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-awscc.sagemakerModelPackage.SagemakerModelPackageAdditionalInferenceSpecificationsOutputReference.Initializer.parameter.terraformAttribute"></a>

- *Type:* *string

The attribute on the parent resource this class is referencing.

---

##### `complexObjectIndex`<sup>Required</sup> <a name="complexObjectIndex" id="@cdktn/provider-awscc.sagemakerModelPackage.SagemakerModelPackageAdditionalInferenceSpecificationsOutputReference.Initializer.parameter.complexObjectIndex"></a>

- *Type:* *f64

the index of this item in the list.

---

##### `complexObjectIsFromSet`<sup>Required</sup> <a name="complexObjectIsFromSet" id="@cdktn/provider-awscc.sagemakerModelPackage.SagemakerModelPackageAdditionalInferenceSpecificationsOutputReference.Initializer.parameter.complexObjectIsFromSet"></a>

- *Type:* *bool

whether the list is wrapping a set (will add tolist() to be able to access an item via an index).

---

#### Methods <a name="Methods" id="Methods"></a>

| **Name** | **Description** |
| --- | --- |
| <code><a href="#@cdktn/provider-awscc.sagemakerModelPackage.SagemakerModelPackageAdditionalInferenceSpecificationsOutputReference.computeFqn">ComputeFqn</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.sagemakerModelPackage.SagemakerModelPackageAdditionalInferenceSpecificationsOutputReference.getAnyMapAttribute">GetAnyMapAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.sagemakerModelPackage.SagemakerModelPackageAdditionalInferenceSpecificationsOutputReference.getBooleanAttribute">GetBooleanAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.sagemakerModelPackage.SagemakerModelPackageAdditionalInferenceSpecificationsOutputReference.getBooleanMapAttribute">GetBooleanMapAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.sagemakerModelPackage.SagemakerModelPackageAdditionalInferenceSpecificationsOutputReference.getListAttribute">GetListAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.sagemakerModelPackage.SagemakerModelPackageAdditionalInferenceSpecificationsOutputReference.getNumberAttribute">GetNumberAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.sagemakerModelPackage.SagemakerModelPackageAdditionalInferenceSpecificationsOutputReference.getNumberListAttribute">GetNumberListAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.sagemakerModelPackage.SagemakerModelPackageAdditionalInferenceSpecificationsOutputReference.getNumberMapAttribute">GetNumberMapAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.sagemakerModelPackage.SagemakerModelPackageAdditionalInferenceSpecificationsOutputReference.getStringAttribute">GetStringAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.sagemakerModelPackage.SagemakerModelPackageAdditionalInferenceSpecificationsOutputReference.getStringMapAttribute">GetStringMapAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.sagemakerModelPackage.SagemakerModelPackageAdditionalInferenceSpecificationsOutputReference.interpolationForAttribute">InterpolationForAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.sagemakerModelPackage.SagemakerModelPackageAdditionalInferenceSpecificationsOutputReference.resolve">Resolve</a></code> | Produce the Token's value at resolution time. |
| <code><a href="#@cdktn/provider-awscc.sagemakerModelPackage.SagemakerModelPackageAdditionalInferenceSpecificationsOutputReference.toString">ToString</a></code> | Return a string representation of this resolvable object. |
| <code><a href="#@cdktn/provider-awscc.sagemakerModelPackage.SagemakerModelPackageAdditionalInferenceSpecificationsOutputReference.putContainers">PutContainers</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.sagemakerModelPackage.SagemakerModelPackageAdditionalInferenceSpecificationsOutputReference.resetContainers">ResetContainers</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.sagemakerModelPackage.SagemakerModelPackageAdditionalInferenceSpecificationsOutputReference.resetDescription">ResetDescription</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.sagemakerModelPackage.SagemakerModelPackageAdditionalInferenceSpecificationsOutputReference.resetName">ResetName</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.sagemakerModelPackage.SagemakerModelPackageAdditionalInferenceSpecificationsOutputReference.resetSupportedContentTypes">ResetSupportedContentTypes</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.sagemakerModelPackage.SagemakerModelPackageAdditionalInferenceSpecificationsOutputReference.resetSupportedRealtimeInferenceInstanceTypes">ResetSupportedRealtimeInferenceInstanceTypes</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.sagemakerModelPackage.SagemakerModelPackageAdditionalInferenceSpecificationsOutputReference.resetSupportedResponseMimeTypes">ResetSupportedResponseMimeTypes</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.sagemakerModelPackage.SagemakerModelPackageAdditionalInferenceSpecificationsOutputReference.resetSupportedTransformInstanceTypes">ResetSupportedTransformInstanceTypes</a></code> | *No description.* |

---

##### `ComputeFqn` <a name="ComputeFqn" id="@cdktn/provider-awscc.sagemakerModelPackage.SagemakerModelPackageAdditionalInferenceSpecificationsOutputReference.computeFqn"></a>

```go
func ComputeFqn() *string
```

##### `GetAnyMapAttribute` <a name="GetAnyMapAttribute" id="@cdktn/provider-awscc.sagemakerModelPackage.SagemakerModelPackageAdditionalInferenceSpecificationsOutputReference.getAnyMapAttribute"></a>

```go
func GetAnyMapAttribute(terraformAttribute *string) *map[string]interface{}
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-awscc.sagemakerModelPackage.SagemakerModelPackageAdditionalInferenceSpecificationsOutputReference.getAnyMapAttribute.parameter.terraformAttribute"></a>

- *Type:* *string

---

##### `GetBooleanAttribute` <a name="GetBooleanAttribute" id="@cdktn/provider-awscc.sagemakerModelPackage.SagemakerModelPackageAdditionalInferenceSpecificationsOutputReference.getBooleanAttribute"></a>

```go
func GetBooleanAttribute(terraformAttribute *string) IResolvable
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-awscc.sagemakerModelPackage.SagemakerModelPackageAdditionalInferenceSpecificationsOutputReference.getBooleanAttribute.parameter.terraformAttribute"></a>

- *Type:* *string

---

##### `GetBooleanMapAttribute` <a name="GetBooleanMapAttribute" id="@cdktn/provider-awscc.sagemakerModelPackage.SagemakerModelPackageAdditionalInferenceSpecificationsOutputReference.getBooleanMapAttribute"></a>

```go
func GetBooleanMapAttribute(terraformAttribute *string) *map[string]*bool
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-awscc.sagemakerModelPackage.SagemakerModelPackageAdditionalInferenceSpecificationsOutputReference.getBooleanMapAttribute.parameter.terraformAttribute"></a>

- *Type:* *string

---

##### `GetListAttribute` <a name="GetListAttribute" id="@cdktn/provider-awscc.sagemakerModelPackage.SagemakerModelPackageAdditionalInferenceSpecificationsOutputReference.getListAttribute"></a>

```go
func GetListAttribute(terraformAttribute *string) *[]*string
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-awscc.sagemakerModelPackage.SagemakerModelPackageAdditionalInferenceSpecificationsOutputReference.getListAttribute.parameter.terraformAttribute"></a>

- *Type:* *string

---

##### `GetNumberAttribute` <a name="GetNumberAttribute" id="@cdktn/provider-awscc.sagemakerModelPackage.SagemakerModelPackageAdditionalInferenceSpecificationsOutputReference.getNumberAttribute"></a>

```go
func GetNumberAttribute(terraformAttribute *string) *f64
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-awscc.sagemakerModelPackage.SagemakerModelPackageAdditionalInferenceSpecificationsOutputReference.getNumberAttribute.parameter.terraformAttribute"></a>

- *Type:* *string

---

##### `GetNumberListAttribute` <a name="GetNumberListAttribute" id="@cdktn/provider-awscc.sagemakerModelPackage.SagemakerModelPackageAdditionalInferenceSpecificationsOutputReference.getNumberListAttribute"></a>

```go
func GetNumberListAttribute(terraformAttribute *string) *[]*f64
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-awscc.sagemakerModelPackage.SagemakerModelPackageAdditionalInferenceSpecificationsOutputReference.getNumberListAttribute.parameter.terraformAttribute"></a>

- *Type:* *string

---

##### `GetNumberMapAttribute` <a name="GetNumberMapAttribute" id="@cdktn/provider-awscc.sagemakerModelPackage.SagemakerModelPackageAdditionalInferenceSpecificationsOutputReference.getNumberMapAttribute"></a>

```go
func GetNumberMapAttribute(terraformAttribute *string) *map[string]*f64
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-awscc.sagemakerModelPackage.SagemakerModelPackageAdditionalInferenceSpecificationsOutputReference.getNumberMapAttribute.parameter.terraformAttribute"></a>

- *Type:* *string

---

##### `GetStringAttribute` <a name="GetStringAttribute" id="@cdktn/provider-awscc.sagemakerModelPackage.SagemakerModelPackageAdditionalInferenceSpecificationsOutputReference.getStringAttribute"></a>

```go
func GetStringAttribute(terraformAttribute *string) *string
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-awscc.sagemakerModelPackage.SagemakerModelPackageAdditionalInferenceSpecificationsOutputReference.getStringAttribute.parameter.terraformAttribute"></a>

- *Type:* *string

---

##### `GetStringMapAttribute` <a name="GetStringMapAttribute" id="@cdktn/provider-awscc.sagemakerModelPackage.SagemakerModelPackageAdditionalInferenceSpecificationsOutputReference.getStringMapAttribute"></a>

```go
func GetStringMapAttribute(terraformAttribute *string) *map[string]*string
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-awscc.sagemakerModelPackage.SagemakerModelPackageAdditionalInferenceSpecificationsOutputReference.getStringMapAttribute.parameter.terraformAttribute"></a>

- *Type:* *string

---

##### `InterpolationForAttribute` <a name="InterpolationForAttribute" id="@cdktn/provider-awscc.sagemakerModelPackage.SagemakerModelPackageAdditionalInferenceSpecificationsOutputReference.interpolationForAttribute"></a>

```go
func InterpolationForAttribute(property *string) IResolvable
```

###### `property`<sup>Required</sup> <a name="property" id="@cdktn/provider-awscc.sagemakerModelPackage.SagemakerModelPackageAdditionalInferenceSpecificationsOutputReference.interpolationForAttribute.parameter.property"></a>

- *Type:* *string

---

##### `Resolve` <a name="Resolve" id="@cdktn/provider-awscc.sagemakerModelPackage.SagemakerModelPackageAdditionalInferenceSpecificationsOutputReference.resolve"></a>

```go
func Resolve(_context IResolveContext) interface{}
```

Produce the Token's value at resolution time.

###### `_context`<sup>Required</sup> <a name="_context" id="@cdktn/provider-awscc.sagemakerModelPackage.SagemakerModelPackageAdditionalInferenceSpecificationsOutputReference.resolve.parameter._context"></a>

- *Type:* github.com/open-constructs/cdk-terrain-go/cdktn.IResolveContext

---

##### `ToString` <a name="ToString" id="@cdktn/provider-awscc.sagemakerModelPackage.SagemakerModelPackageAdditionalInferenceSpecificationsOutputReference.toString"></a>

```go
func ToString() *string
```

Return a string representation of this resolvable object.

Returns a reversible string representation.

##### `PutContainers` <a name="PutContainers" id="@cdktn/provider-awscc.sagemakerModelPackage.SagemakerModelPackageAdditionalInferenceSpecificationsOutputReference.putContainers"></a>

```go
func PutContainers(value interface{})
```

###### `value`<sup>Required</sup> <a name="value" id="@cdktn/provider-awscc.sagemakerModelPackage.SagemakerModelPackageAdditionalInferenceSpecificationsOutputReference.putContainers.parameter.value"></a>

- *Type:* interface{}

---

##### `ResetContainers` <a name="ResetContainers" id="@cdktn/provider-awscc.sagemakerModelPackage.SagemakerModelPackageAdditionalInferenceSpecificationsOutputReference.resetContainers"></a>

```go
func ResetContainers()
```

##### `ResetDescription` <a name="ResetDescription" id="@cdktn/provider-awscc.sagemakerModelPackage.SagemakerModelPackageAdditionalInferenceSpecificationsOutputReference.resetDescription"></a>

```go
func ResetDescription()
```

##### `ResetName` <a name="ResetName" id="@cdktn/provider-awscc.sagemakerModelPackage.SagemakerModelPackageAdditionalInferenceSpecificationsOutputReference.resetName"></a>

```go
func ResetName()
```

##### `ResetSupportedContentTypes` <a name="ResetSupportedContentTypes" id="@cdktn/provider-awscc.sagemakerModelPackage.SagemakerModelPackageAdditionalInferenceSpecificationsOutputReference.resetSupportedContentTypes"></a>

```go
func ResetSupportedContentTypes()
```

##### `ResetSupportedRealtimeInferenceInstanceTypes` <a name="ResetSupportedRealtimeInferenceInstanceTypes" id="@cdktn/provider-awscc.sagemakerModelPackage.SagemakerModelPackageAdditionalInferenceSpecificationsOutputReference.resetSupportedRealtimeInferenceInstanceTypes"></a>

```go
func ResetSupportedRealtimeInferenceInstanceTypes()
```

##### `ResetSupportedResponseMimeTypes` <a name="ResetSupportedResponseMimeTypes" id="@cdktn/provider-awscc.sagemakerModelPackage.SagemakerModelPackageAdditionalInferenceSpecificationsOutputReference.resetSupportedResponseMimeTypes"></a>

```go
func ResetSupportedResponseMimeTypes()
```

##### `ResetSupportedTransformInstanceTypes` <a name="ResetSupportedTransformInstanceTypes" id="@cdktn/provider-awscc.sagemakerModelPackage.SagemakerModelPackageAdditionalInferenceSpecificationsOutputReference.resetSupportedTransformInstanceTypes"></a>

```go
func ResetSupportedTransformInstanceTypes()
```


#### Properties <a name="Properties" id="Properties"></a>

| **Name** | **Type** | **Description** |
| --- | --- | --- |
| <code><a href="#@cdktn/provider-awscc.sagemakerModelPackage.SagemakerModelPackageAdditionalInferenceSpecificationsOutputReference.property.creationStack">CreationStack</a></code> | <code>*[]*string</code> | The creation stack of this resolvable which will be appended to errors thrown during resolution. |
| <code><a href="#@cdktn/provider-awscc.sagemakerModelPackage.SagemakerModelPackageAdditionalInferenceSpecificationsOutputReference.property.fqn">Fqn</a></code> | <code>*string</code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.sagemakerModelPackage.SagemakerModelPackageAdditionalInferenceSpecificationsOutputReference.property.containers">Containers</a></code> | <code><a href="#@cdktn/provider-awscc.sagemakerModelPackage.SagemakerModelPackageInferenceSpecificationContainersList">SagemakerModelPackageInferenceSpecificationContainersList</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.sagemakerModelPackage.SagemakerModelPackageAdditionalInferenceSpecificationsOutputReference.property.containersInput">ContainersInput</a></code> | <code>interface{}</code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.sagemakerModelPackage.SagemakerModelPackageAdditionalInferenceSpecificationsOutputReference.property.descriptionInput">DescriptionInput</a></code> | <code>*string</code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.sagemakerModelPackage.SagemakerModelPackageAdditionalInferenceSpecificationsOutputReference.property.nameInput">NameInput</a></code> | <code>*string</code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.sagemakerModelPackage.SagemakerModelPackageAdditionalInferenceSpecificationsOutputReference.property.supportedContentTypesInput">SupportedContentTypesInput</a></code> | <code>*[]*string</code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.sagemakerModelPackage.SagemakerModelPackageAdditionalInferenceSpecificationsOutputReference.property.supportedRealtimeInferenceInstanceTypesInput">SupportedRealtimeInferenceInstanceTypesInput</a></code> | <code>*[]*string</code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.sagemakerModelPackage.SagemakerModelPackageAdditionalInferenceSpecificationsOutputReference.property.supportedResponseMimeTypesInput">SupportedResponseMimeTypesInput</a></code> | <code>*[]*string</code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.sagemakerModelPackage.SagemakerModelPackageAdditionalInferenceSpecificationsOutputReference.property.supportedTransformInstanceTypesInput">SupportedTransformInstanceTypesInput</a></code> | <code>*[]*string</code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.sagemakerModelPackage.SagemakerModelPackageAdditionalInferenceSpecificationsOutputReference.property.description">Description</a></code> | <code>*string</code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.sagemakerModelPackage.SagemakerModelPackageAdditionalInferenceSpecificationsOutputReference.property.name">Name</a></code> | <code>*string</code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.sagemakerModelPackage.SagemakerModelPackageAdditionalInferenceSpecificationsOutputReference.property.supportedContentTypes">SupportedContentTypes</a></code> | <code>*[]*string</code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.sagemakerModelPackage.SagemakerModelPackageAdditionalInferenceSpecificationsOutputReference.property.supportedRealtimeInferenceInstanceTypes">SupportedRealtimeInferenceInstanceTypes</a></code> | <code>*[]*string</code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.sagemakerModelPackage.SagemakerModelPackageAdditionalInferenceSpecificationsOutputReference.property.supportedResponseMimeTypes">SupportedResponseMimeTypes</a></code> | <code>*[]*string</code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.sagemakerModelPackage.SagemakerModelPackageAdditionalInferenceSpecificationsOutputReference.property.supportedTransformInstanceTypes">SupportedTransformInstanceTypes</a></code> | <code>*[]*string</code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.sagemakerModelPackage.SagemakerModelPackageAdditionalInferenceSpecificationsOutputReference.property.internalValue">InternalValue</a></code> | <code>interface{}</code> | *No description.* |

---

##### `CreationStack`<sup>Required</sup> <a name="CreationStack" id="@cdktn/provider-awscc.sagemakerModelPackage.SagemakerModelPackageAdditionalInferenceSpecificationsOutputReference.property.creationStack"></a>

```go
func CreationStack() *[]*string
```

- *Type:* *[]*string

The creation stack of this resolvable which will be appended to errors thrown during resolution.

If this returns an empty array the stack will not be attached.

---

##### `Fqn`<sup>Required</sup> <a name="Fqn" id="@cdktn/provider-awscc.sagemakerModelPackage.SagemakerModelPackageAdditionalInferenceSpecificationsOutputReference.property.fqn"></a>

```go
func Fqn() *string
```

- *Type:* *string

---

##### `Containers`<sup>Required</sup> <a name="Containers" id="@cdktn/provider-awscc.sagemakerModelPackage.SagemakerModelPackageAdditionalInferenceSpecificationsOutputReference.property.containers"></a>

```go
func Containers() SagemakerModelPackageInferenceSpecificationContainersList
```

- *Type:* <a href="#@cdktn/provider-awscc.sagemakerModelPackage.SagemakerModelPackageInferenceSpecificationContainersList">SagemakerModelPackageInferenceSpecificationContainersList</a>

---

##### `ContainersInput`<sup>Optional</sup> <a name="ContainersInput" id="@cdktn/provider-awscc.sagemakerModelPackage.SagemakerModelPackageAdditionalInferenceSpecificationsOutputReference.property.containersInput"></a>

```go
func ContainersInput() interface{}
```

- *Type:* interface{}

---

##### `DescriptionInput`<sup>Optional</sup> <a name="DescriptionInput" id="@cdktn/provider-awscc.sagemakerModelPackage.SagemakerModelPackageAdditionalInferenceSpecificationsOutputReference.property.descriptionInput"></a>

```go
func DescriptionInput() *string
```

- *Type:* *string

---

##### `NameInput`<sup>Optional</sup> <a name="NameInput" id="@cdktn/provider-awscc.sagemakerModelPackage.SagemakerModelPackageAdditionalInferenceSpecificationsOutputReference.property.nameInput"></a>

```go
func NameInput() *string
```

- *Type:* *string

---

##### `SupportedContentTypesInput`<sup>Optional</sup> <a name="SupportedContentTypesInput" id="@cdktn/provider-awscc.sagemakerModelPackage.SagemakerModelPackageAdditionalInferenceSpecificationsOutputReference.property.supportedContentTypesInput"></a>

```go
func SupportedContentTypesInput() *[]*string
```

- *Type:* *[]*string

---

##### `SupportedRealtimeInferenceInstanceTypesInput`<sup>Optional</sup> <a name="SupportedRealtimeInferenceInstanceTypesInput" id="@cdktn/provider-awscc.sagemakerModelPackage.SagemakerModelPackageAdditionalInferenceSpecificationsOutputReference.property.supportedRealtimeInferenceInstanceTypesInput"></a>

```go
func SupportedRealtimeInferenceInstanceTypesInput() *[]*string
```

- *Type:* *[]*string

---

##### `SupportedResponseMimeTypesInput`<sup>Optional</sup> <a name="SupportedResponseMimeTypesInput" id="@cdktn/provider-awscc.sagemakerModelPackage.SagemakerModelPackageAdditionalInferenceSpecificationsOutputReference.property.supportedResponseMimeTypesInput"></a>

```go
func SupportedResponseMimeTypesInput() *[]*string
```

- *Type:* *[]*string

---

##### `SupportedTransformInstanceTypesInput`<sup>Optional</sup> <a name="SupportedTransformInstanceTypesInput" id="@cdktn/provider-awscc.sagemakerModelPackage.SagemakerModelPackageAdditionalInferenceSpecificationsOutputReference.property.supportedTransformInstanceTypesInput"></a>

```go
func SupportedTransformInstanceTypesInput() *[]*string
```

- *Type:* *[]*string

---

##### `Description`<sup>Required</sup> <a name="Description" id="@cdktn/provider-awscc.sagemakerModelPackage.SagemakerModelPackageAdditionalInferenceSpecificationsOutputReference.property.description"></a>

```go
func Description() *string
```

- *Type:* *string

---

##### `Name`<sup>Required</sup> <a name="Name" id="@cdktn/provider-awscc.sagemakerModelPackage.SagemakerModelPackageAdditionalInferenceSpecificationsOutputReference.property.name"></a>

```go
func Name() *string
```

- *Type:* *string

---

##### `SupportedContentTypes`<sup>Required</sup> <a name="SupportedContentTypes" id="@cdktn/provider-awscc.sagemakerModelPackage.SagemakerModelPackageAdditionalInferenceSpecificationsOutputReference.property.supportedContentTypes"></a>

```go
func SupportedContentTypes() *[]*string
```

- *Type:* *[]*string

---

##### `SupportedRealtimeInferenceInstanceTypes`<sup>Required</sup> <a name="SupportedRealtimeInferenceInstanceTypes" id="@cdktn/provider-awscc.sagemakerModelPackage.SagemakerModelPackageAdditionalInferenceSpecificationsOutputReference.property.supportedRealtimeInferenceInstanceTypes"></a>

```go
func SupportedRealtimeInferenceInstanceTypes() *[]*string
```

- *Type:* *[]*string

---

##### `SupportedResponseMimeTypes`<sup>Required</sup> <a name="SupportedResponseMimeTypes" id="@cdktn/provider-awscc.sagemakerModelPackage.SagemakerModelPackageAdditionalInferenceSpecificationsOutputReference.property.supportedResponseMimeTypes"></a>

```go
func SupportedResponseMimeTypes() *[]*string
```

- *Type:* *[]*string

---

##### `SupportedTransformInstanceTypes`<sup>Required</sup> <a name="SupportedTransformInstanceTypes" id="@cdktn/provider-awscc.sagemakerModelPackage.SagemakerModelPackageAdditionalInferenceSpecificationsOutputReference.property.supportedTransformInstanceTypes"></a>

```go
func SupportedTransformInstanceTypes() *[]*string
```

- *Type:* *[]*string

---

##### `InternalValue`<sup>Optional</sup> <a name="InternalValue" id="@cdktn/provider-awscc.sagemakerModelPackage.SagemakerModelPackageAdditionalInferenceSpecificationsOutputReference.property.internalValue"></a>

```go
func InternalValue() interface{}
```

- *Type:* interface{}

---


### SagemakerModelPackageDriftCheckBaselinesBiasOutputReference <a name="SagemakerModelPackageDriftCheckBaselinesBiasOutputReference" id="@cdktn/provider-awscc.sagemakerModelPackage.SagemakerModelPackageDriftCheckBaselinesBiasOutputReference"></a>

#### Initializers <a name="Initializers" id="@cdktn/provider-awscc.sagemakerModelPackage.SagemakerModelPackageDriftCheckBaselinesBiasOutputReference.Initializer"></a>

```go
import "github.com/cdktn-io/cdktn-provider-awscc-go/sagemaker/v3/sagemakermodelpackage"

sagemakermodelpackage.NewSagemakerModelPackageDriftCheckBaselinesBiasOutputReference(terraformResource IInterpolatingParent, terraformAttribute *string) SagemakerModelPackageDriftCheckBaselinesBiasOutputReference
```

| **Name** | **Type** | **Description** |
| --- | --- | --- |
| <code><a href="#@cdktn/provider-awscc.sagemakerModelPackage.SagemakerModelPackageDriftCheckBaselinesBiasOutputReference.Initializer.parameter.terraformResource">terraformResource</a></code> | <code>github.com/open-constructs/cdk-terrain-go/cdktn.IInterpolatingParent</code> | The parent resource. |
| <code><a href="#@cdktn/provider-awscc.sagemakerModelPackage.SagemakerModelPackageDriftCheckBaselinesBiasOutputReference.Initializer.parameter.terraformAttribute">terraformAttribute</a></code> | <code>*string</code> | The attribute on the parent resource this class is referencing. |

---

##### `terraformResource`<sup>Required</sup> <a name="terraformResource" id="@cdktn/provider-awscc.sagemakerModelPackage.SagemakerModelPackageDriftCheckBaselinesBiasOutputReference.Initializer.parameter.terraformResource"></a>

- *Type:* github.com/open-constructs/cdk-terrain-go/cdktn.IInterpolatingParent

The parent resource.

---

##### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-awscc.sagemakerModelPackage.SagemakerModelPackageDriftCheckBaselinesBiasOutputReference.Initializer.parameter.terraformAttribute"></a>

- *Type:* *string

The attribute on the parent resource this class is referencing.

---

#### Methods <a name="Methods" id="Methods"></a>

| **Name** | **Description** |
| --- | --- |
| <code><a href="#@cdktn/provider-awscc.sagemakerModelPackage.SagemakerModelPackageDriftCheckBaselinesBiasOutputReference.computeFqn">ComputeFqn</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.sagemakerModelPackage.SagemakerModelPackageDriftCheckBaselinesBiasOutputReference.getAnyMapAttribute">GetAnyMapAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.sagemakerModelPackage.SagemakerModelPackageDriftCheckBaselinesBiasOutputReference.getBooleanAttribute">GetBooleanAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.sagemakerModelPackage.SagemakerModelPackageDriftCheckBaselinesBiasOutputReference.getBooleanMapAttribute">GetBooleanMapAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.sagemakerModelPackage.SagemakerModelPackageDriftCheckBaselinesBiasOutputReference.getListAttribute">GetListAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.sagemakerModelPackage.SagemakerModelPackageDriftCheckBaselinesBiasOutputReference.getNumberAttribute">GetNumberAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.sagemakerModelPackage.SagemakerModelPackageDriftCheckBaselinesBiasOutputReference.getNumberListAttribute">GetNumberListAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.sagemakerModelPackage.SagemakerModelPackageDriftCheckBaselinesBiasOutputReference.getNumberMapAttribute">GetNumberMapAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.sagemakerModelPackage.SagemakerModelPackageDriftCheckBaselinesBiasOutputReference.getStringAttribute">GetStringAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.sagemakerModelPackage.SagemakerModelPackageDriftCheckBaselinesBiasOutputReference.getStringMapAttribute">GetStringMapAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.sagemakerModelPackage.SagemakerModelPackageDriftCheckBaselinesBiasOutputReference.interpolationForAttribute">InterpolationForAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.sagemakerModelPackage.SagemakerModelPackageDriftCheckBaselinesBiasOutputReference.resolve">Resolve</a></code> | Produce the Token's value at resolution time. |
| <code><a href="#@cdktn/provider-awscc.sagemakerModelPackage.SagemakerModelPackageDriftCheckBaselinesBiasOutputReference.toString">ToString</a></code> | Return a string representation of this resolvable object. |
| <code><a href="#@cdktn/provider-awscc.sagemakerModelPackage.SagemakerModelPackageDriftCheckBaselinesBiasOutputReference.putConfigFile">PutConfigFile</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.sagemakerModelPackage.SagemakerModelPackageDriftCheckBaselinesBiasOutputReference.putPostTrainingConstraints">PutPostTrainingConstraints</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.sagemakerModelPackage.SagemakerModelPackageDriftCheckBaselinesBiasOutputReference.putPreTrainingConstraints">PutPreTrainingConstraints</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.sagemakerModelPackage.SagemakerModelPackageDriftCheckBaselinesBiasOutputReference.resetConfigFile">ResetConfigFile</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.sagemakerModelPackage.SagemakerModelPackageDriftCheckBaselinesBiasOutputReference.resetPostTrainingConstraints">ResetPostTrainingConstraints</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.sagemakerModelPackage.SagemakerModelPackageDriftCheckBaselinesBiasOutputReference.resetPreTrainingConstraints">ResetPreTrainingConstraints</a></code> | *No description.* |

---

##### `ComputeFqn` <a name="ComputeFqn" id="@cdktn/provider-awscc.sagemakerModelPackage.SagemakerModelPackageDriftCheckBaselinesBiasOutputReference.computeFqn"></a>

```go
func ComputeFqn() *string
```

##### `GetAnyMapAttribute` <a name="GetAnyMapAttribute" id="@cdktn/provider-awscc.sagemakerModelPackage.SagemakerModelPackageDriftCheckBaselinesBiasOutputReference.getAnyMapAttribute"></a>

```go
func GetAnyMapAttribute(terraformAttribute *string) *map[string]interface{}
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-awscc.sagemakerModelPackage.SagemakerModelPackageDriftCheckBaselinesBiasOutputReference.getAnyMapAttribute.parameter.terraformAttribute"></a>

- *Type:* *string

---

##### `GetBooleanAttribute` <a name="GetBooleanAttribute" id="@cdktn/provider-awscc.sagemakerModelPackage.SagemakerModelPackageDriftCheckBaselinesBiasOutputReference.getBooleanAttribute"></a>

```go
func GetBooleanAttribute(terraformAttribute *string) IResolvable
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-awscc.sagemakerModelPackage.SagemakerModelPackageDriftCheckBaselinesBiasOutputReference.getBooleanAttribute.parameter.terraformAttribute"></a>

- *Type:* *string

---

##### `GetBooleanMapAttribute` <a name="GetBooleanMapAttribute" id="@cdktn/provider-awscc.sagemakerModelPackage.SagemakerModelPackageDriftCheckBaselinesBiasOutputReference.getBooleanMapAttribute"></a>

```go
func GetBooleanMapAttribute(terraformAttribute *string) *map[string]*bool
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-awscc.sagemakerModelPackage.SagemakerModelPackageDriftCheckBaselinesBiasOutputReference.getBooleanMapAttribute.parameter.terraformAttribute"></a>

- *Type:* *string

---

##### `GetListAttribute` <a name="GetListAttribute" id="@cdktn/provider-awscc.sagemakerModelPackage.SagemakerModelPackageDriftCheckBaselinesBiasOutputReference.getListAttribute"></a>

```go
func GetListAttribute(terraformAttribute *string) *[]*string
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-awscc.sagemakerModelPackage.SagemakerModelPackageDriftCheckBaselinesBiasOutputReference.getListAttribute.parameter.terraformAttribute"></a>

- *Type:* *string

---

##### `GetNumberAttribute` <a name="GetNumberAttribute" id="@cdktn/provider-awscc.sagemakerModelPackage.SagemakerModelPackageDriftCheckBaselinesBiasOutputReference.getNumberAttribute"></a>

```go
func GetNumberAttribute(terraformAttribute *string) *f64
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-awscc.sagemakerModelPackage.SagemakerModelPackageDriftCheckBaselinesBiasOutputReference.getNumberAttribute.parameter.terraformAttribute"></a>

- *Type:* *string

---

##### `GetNumberListAttribute` <a name="GetNumberListAttribute" id="@cdktn/provider-awscc.sagemakerModelPackage.SagemakerModelPackageDriftCheckBaselinesBiasOutputReference.getNumberListAttribute"></a>

```go
func GetNumberListAttribute(terraformAttribute *string) *[]*f64
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-awscc.sagemakerModelPackage.SagemakerModelPackageDriftCheckBaselinesBiasOutputReference.getNumberListAttribute.parameter.terraformAttribute"></a>

- *Type:* *string

---

##### `GetNumberMapAttribute` <a name="GetNumberMapAttribute" id="@cdktn/provider-awscc.sagemakerModelPackage.SagemakerModelPackageDriftCheckBaselinesBiasOutputReference.getNumberMapAttribute"></a>

```go
func GetNumberMapAttribute(terraformAttribute *string) *map[string]*f64
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-awscc.sagemakerModelPackage.SagemakerModelPackageDriftCheckBaselinesBiasOutputReference.getNumberMapAttribute.parameter.terraformAttribute"></a>

- *Type:* *string

---

##### `GetStringAttribute` <a name="GetStringAttribute" id="@cdktn/provider-awscc.sagemakerModelPackage.SagemakerModelPackageDriftCheckBaselinesBiasOutputReference.getStringAttribute"></a>

```go
func GetStringAttribute(terraformAttribute *string) *string
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-awscc.sagemakerModelPackage.SagemakerModelPackageDriftCheckBaselinesBiasOutputReference.getStringAttribute.parameter.terraformAttribute"></a>

- *Type:* *string

---

##### `GetStringMapAttribute` <a name="GetStringMapAttribute" id="@cdktn/provider-awscc.sagemakerModelPackage.SagemakerModelPackageDriftCheckBaselinesBiasOutputReference.getStringMapAttribute"></a>

```go
func GetStringMapAttribute(terraformAttribute *string) *map[string]*string
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-awscc.sagemakerModelPackage.SagemakerModelPackageDriftCheckBaselinesBiasOutputReference.getStringMapAttribute.parameter.terraformAttribute"></a>

- *Type:* *string

---

##### `InterpolationForAttribute` <a name="InterpolationForAttribute" id="@cdktn/provider-awscc.sagemakerModelPackage.SagemakerModelPackageDriftCheckBaselinesBiasOutputReference.interpolationForAttribute"></a>

```go
func InterpolationForAttribute(property *string) IResolvable
```

###### `property`<sup>Required</sup> <a name="property" id="@cdktn/provider-awscc.sagemakerModelPackage.SagemakerModelPackageDriftCheckBaselinesBiasOutputReference.interpolationForAttribute.parameter.property"></a>

- *Type:* *string

---

##### `Resolve` <a name="Resolve" id="@cdktn/provider-awscc.sagemakerModelPackage.SagemakerModelPackageDriftCheckBaselinesBiasOutputReference.resolve"></a>

```go
func Resolve(_context IResolveContext) interface{}
```

Produce the Token's value at resolution time.

###### `_context`<sup>Required</sup> <a name="_context" id="@cdktn/provider-awscc.sagemakerModelPackage.SagemakerModelPackageDriftCheckBaselinesBiasOutputReference.resolve.parameter._context"></a>

- *Type:* github.com/open-constructs/cdk-terrain-go/cdktn.IResolveContext

---

##### `ToString` <a name="ToString" id="@cdktn/provider-awscc.sagemakerModelPackage.SagemakerModelPackageDriftCheckBaselinesBiasOutputReference.toString"></a>

```go
func ToString() *string
```

Return a string representation of this resolvable object.

Returns a reversible string representation.

##### `PutConfigFile` <a name="PutConfigFile" id="@cdktn/provider-awscc.sagemakerModelPackage.SagemakerModelPackageDriftCheckBaselinesBiasOutputReference.putConfigFile"></a>

```go
func PutConfigFile(value SagemakerModelPackageDriftCheckBaselinesBiasConfigFile)
```

###### `value`<sup>Required</sup> <a name="value" id="@cdktn/provider-awscc.sagemakerModelPackage.SagemakerModelPackageDriftCheckBaselinesBiasOutputReference.putConfigFile.parameter.value"></a>

- *Type:* <a href="#@cdktn/provider-awscc.sagemakerModelPackage.SagemakerModelPackageDriftCheckBaselinesBiasConfigFile">SagemakerModelPackageDriftCheckBaselinesBiasConfigFile</a>

---

##### `PutPostTrainingConstraints` <a name="PutPostTrainingConstraints" id="@cdktn/provider-awscc.sagemakerModelPackage.SagemakerModelPackageDriftCheckBaselinesBiasOutputReference.putPostTrainingConstraints"></a>

```go
func PutPostTrainingConstraints(value SagemakerModelPackageDriftCheckBaselinesBiasPostTrainingConstraints)
```

###### `value`<sup>Required</sup> <a name="value" id="@cdktn/provider-awscc.sagemakerModelPackage.SagemakerModelPackageDriftCheckBaselinesBiasOutputReference.putPostTrainingConstraints.parameter.value"></a>

- *Type:* <a href="#@cdktn/provider-awscc.sagemakerModelPackage.SagemakerModelPackageDriftCheckBaselinesBiasPostTrainingConstraints">SagemakerModelPackageDriftCheckBaselinesBiasPostTrainingConstraints</a>

---

##### `PutPreTrainingConstraints` <a name="PutPreTrainingConstraints" id="@cdktn/provider-awscc.sagemakerModelPackage.SagemakerModelPackageDriftCheckBaselinesBiasOutputReference.putPreTrainingConstraints"></a>

```go
func PutPreTrainingConstraints(value SagemakerModelPackageDriftCheckBaselinesBiasPreTrainingConstraints)
```

###### `value`<sup>Required</sup> <a name="value" id="@cdktn/provider-awscc.sagemakerModelPackage.SagemakerModelPackageDriftCheckBaselinesBiasOutputReference.putPreTrainingConstraints.parameter.value"></a>

- *Type:* <a href="#@cdktn/provider-awscc.sagemakerModelPackage.SagemakerModelPackageDriftCheckBaselinesBiasPreTrainingConstraints">SagemakerModelPackageDriftCheckBaselinesBiasPreTrainingConstraints</a>

---

##### `ResetConfigFile` <a name="ResetConfigFile" id="@cdktn/provider-awscc.sagemakerModelPackage.SagemakerModelPackageDriftCheckBaselinesBiasOutputReference.resetConfigFile"></a>

```go
func ResetConfigFile()
```

##### `ResetPostTrainingConstraints` <a name="ResetPostTrainingConstraints" id="@cdktn/provider-awscc.sagemakerModelPackage.SagemakerModelPackageDriftCheckBaselinesBiasOutputReference.resetPostTrainingConstraints"></a>

```go
func ResetPostTrainingConstraints()
```

##### `ResetPreTrainingConstraints` <a name="ResetPreTrainingConstraints" id="@cdktn/provider-awscc.sagemakerModelPackage.SagemakerModelPackageDriftCheckBaselinesBiasOutputReference.resetPreTrainingConstraints"></a>

```go
func ResetPreTrainingConstraints()
```


#### Properties <a name="Properties" id="Properties"></a>

| **Name** | **Type** | **Description** |
| --- | --- | --- |
| <code><a href="#@cdktn/provider-awscc.sagemakerModelPackage.SagemakerModelPackageDriftCheckBaselinesBiasOutputReference.property.creationStack">CreationStack</a></code> | <code>*[]*string</code> | The creation stack of this resolvable which will be appended to errors thrown during resolution. |
| <code><a href="#@cdktn/provider-awscc.sagemakerModelPackage.SagemakerModelPackageDriftCheckBaselinesBiasOutputReference.property.fqn">Fqn</a></code> | <code>*string</code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.sagemakerModelPackage.SagemakerModelPackageDriftCheckBaselinesBiasOutputReference.property.configFile">ConfigFile</a></code> | <code><a href="#@cdktn/provider-awscc.sagemakerModelPackage.SagemakerModelPackageModelMetricsBiasReportOutputReference">SagemakerModelPackageModelMetricsBiasReportOutputReference</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.sagemakerModelPackage.SagemakerModelPackageDriftCheckBaselinesBiasOutputReference.property.postTrainingConstraints">PostTrainingConstraints</a></code> | <code><a href="#@cdktn/provider-awscc.sagemakerModelPackage.SagemakerModelPackageModelMetricsBiasReportOutputReference">SagemakerModelPackageModelMetricsBiasReportOutputReference</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.sagemakerModelPackage.SagemakerModelPackageDriftCheckBaselinesBiasOutputReference.property.preTrainingConstraints">PreTrainingConstraints</a></code> | <code><a href="#@cdktn/provider-awscc.sagemakerModelPackage.SagemakerModelPackageModelMetricsBiasReportOutputReference">SagemakerModelPackageModelMetricsBiasReportOutputReference</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.sagemakerModelPackage.SagemakerModelPackageDriftCheckBaselinesBiasOutputReference.property.configFileInput">ConfigFileInput</a></code> | <code>interface{}</code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.sagemakerModelPackage.SagemakerModelPackageDriftCheckBaselinesBiasOutputReference.property.postTrainingConstraintsInput">PostTrainingConstraintsInput</a></code> | <code>interface{}</code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.sagemakerModelPackage.SagemakerModelPackageDriftCheckBaselinesBiasOutputReference.property.preTrainingConstraintsInput">PreTrainingConstraintsInput</a></code> | <code>interface{}</code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.sagemakerModelPackage.SagemakerModelPackageDriftCheckBaselinesBiasOutputReference.property.internalValue">InternalValue</a></code> | <code>interface{}</code> | *No description.* |

---

##### `CreationStack`<sup>Required</sup> <a name="CreationStack" id="@cdktn/provider-awscc.sagemakerModelPackage.SagemakerModelPackageDriftCheckBaselinesBiasOutputReference.property.creationStack"></a>

```go
func CreationStack() *[]*string
```

- *Type:* *[]*string

The creation stack of this resolvable which will be appended to errors thrown during resolution.

If this returns an empty array the stack will not be attached.

---

##### `Fqn`<sup>Required</sup> <a name="Fqn" id="@cdktn/provider-awscc.sagemakerModelPackage.SagemakerModelPackageDriftCheckBaselinesBiasOutputReference.property.fqn"></a>

```go
func Fqn() *string
```

- *Type:* *string

---

##### `ConfigFile`<sup>Required</sup> <a name="ConfigFile" id="@cdktn/provider-awscc.sagemakerModelPackage.SagemakerModelPackageDriftCheckBaselinesBiasOutputReference.property.configFile"></a>

```go
func ConfigFile() SagemakerModelPackageModelMetricsBiasReportOutputReference
```

- *Type:* <a href="#@cdktn/provider-awscc.sagemakerModelPackage.SagemakerModelPackageModelMetricsBiasReportOutputReference">SagemakerModelPackageModelMetricsBiasReportOutputReference</a>

---

##### `PostTrainingConstraints`<sup>Required</sup> <a name="PostTrainingConstraints" id="@cdktn/provider-awscc.sagemakerModelPackage.SagemakerModelPackageDriftCheckBaselinesBiasOutputReference.property.postTrainingConstraints"></a>

```go
func PostTrainingConstraints() SagemakerModelPackageModelMetricsBiasReportOutputReference
```

- *Type:* <a href="#@cdktn/provider-awscc.sagemakerModelPackage.SagemakerModelPackageModelMetricsBiasReportOutputReference">SagemakerModelPackageModelMetricsBiasReportOutputReference</a>

---

##### `PreTrainingConstraints`<sup>Required</sup> <a name="PreTrainingConstraints" id="@cdktn/provider-awscc.sagemakerModelPackage.SagemakerModelPackageDriftCheckBaselinesBiasOutputReference.property.preTrainingConstraints"></a>

```go
func PreTrainingConstraints() SagemakerModelPackageModelMetricsBiasReportOutputReference
```

- *Type:* <a href="#@cdktn/provider-awscc.sagemakerModelPackage.SagemakerModelPackageModelMetricsBiasReportOutputReference">SagemakerModelPackageModelMetricsBiasReportOutputReference</a>

---

##### `ConfigFileInput`<sup>Optional</sup> <a name="ConfigFileInput" id="@cdktn/provider-awscc.sagemakerModelPackage.SagemakerModelPackageDriftCheckBaselinesBiasOutputReference.property.configFileInput"></a>

```go
func ConfigFileInput() interface{}
```

- *Type:* interface{}

---

##### `PostTrainingConstraintsInput`<sup>Optional</sup> <a name="PostTrainingConstraintsInput" id="@cdktn/provider-awscc.sagemakerModelPackage.SagemakerModelPackageDriftCheckBaselinesBiasOutputReference.property.postTrainingConstraintsInput"></a>

```go
func PostTrainingConstraintsInput() interface{}
```

- *Type:* interface{}

---

##### `PreTrainingConstraintsInput`<sup>Optional</sup> <a name="PreTrainingConstraintsInput" id="@cdktn/provider-awscc.sagemakerModelPackage.SagemakerModelPackageDriftCheckBaselinesBiasOutputReference.property.preTrainingConstraintsInput"></a>

```go
func PreTrainingConstraintsInput() interface{}
```

- *Type:* interface{}

---

##### `InternalValue`<sup>Optional</sup> <a name="InternalValue" id="@cdktn/provider-awscc.sagemakerModelPackage.SagemakerModelPackageDriftCheckBaselinesBiasOutputReference.property.internalValue"></a>

```go
func InternalValue() interface{}
```

- *Type:* interface{}

---


### SagemakerModelPackageDriftCheckBaselinesExplainabilityOutputReference <a name="SagemakerModelPackageDriftCheckBaselinesExplainabilityOutputReference" id="@cdktn/provider-awscc.sagemakerModelPackage.SagemakerModelPackageDriftCheckBaselinesExplainabilityOutputReference"></a>

#### Initializers <a name="Initializers" id="@cdktn/provider-awscc.sagemakerModelPackage.SagemakerModelPackageDriftCheckBaselinesExplainabilityOutputReference.Initializer"></a>

```go
import "github.com/cdktn-io/cdktn-provider-awscc-go/sagemaker/v3/sagemakermodelpackage"

sagemakermodelpackage.NewSagemakerModelPackageDriftCheckBaselinesExplainabilityOutputReference(terraformResource IInterpolatingParent, terraformAttribute *string) SagemakerModelPackageDriftCheckBaselinesExplainabilityOutputReference
```

| **Name** | **Type** | **Description** |
| --- | --- | --- |
| <code><a href="#@cdktn/provider-awscc.sagemakerModelPackage.SagemakerModelPackageDriftCheckBaselinesExplainabilityOutputReference.Initializer.parameter.terraformResource">terraformResource</a></code> | <code>github.com/open-constructs/cdk-terrain-go/cdktn.IInterpolatingParent</code> | The parent resource. |
| <code><a href="#@cdktn/provider-awscc.sagemakerModelPackage.SagemakerModelPackageDriftCheckBaselinesExplainabilityOutputReference.Initializer.parameter.terraformAttribute">terraformAttribute</a></code> | <code>*string</code> | The attribute on the parent resource this class is referencing. |

---

##### `terraformResource`<sup>Required</sup> <a name="terraformResource" id="@cdktn/provider-awscc.sagemakerModelPackage.SagemakerModelPackageDriftCheckBaselinesExplainabilityOutputReference.Initializer.parameter.terraformResource"></a>

- *Type:* github.com/open-constructs/cdk-terrain-go/cdktn.IInterpolatingParent

The parent resource.

---

##### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-awscc.sagemakerModelPackage.SagemakerModelPackageDriftCheckBaselinesExplainabilityOutputReference.Initializer.parameter.terraformAttribute"></a>

- *Type:* *string

The attribute on the parent resource this class is referencing.

---

#### Methods <a name="Methods" id="Methods"></a>

| **Name** | **Description** |
| --- | --- |
| <code><a href="#@cdktn/provider-awscc.sagemakerModelPackage.SagemakerModelPackageDriftCheckBaselinesExplainabilityOutputReference.computeFqn">ComputeFqn</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.sagemakerModelPackage.SagemakerModelPackageDriftCheckBaselinesExplainabilityOutputReference.getAnyMapAttribute">GetAnyMapAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.sagemakerModelPackage.SagemakerModelPackageDriftCheckBaselinesExplainabilityOutputReference.getBooleanAttribute">GetBooleanAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.sagemakerModelPackage.SagemakerModelPackageDriftCheckBaselinesExplainabilityOutputReference.getBooleanMapAttribute">GetBooleanMapAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.sagemakerModelPackage.SagemakerModelPackageDriftCheckBaselinesExplainabilityOutputReference.getListAttribute">GetListAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.sagemakerModelPackage.SagemakerModelPackageDriftCheckBaselinesExplainabilityOutputReference.getNumberAttribute">GetNumberAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.sagemakerModelPackage.SagemakerModelPackageDriftCheckBaselinesExplainabilityOutputReference.getNumberListAttribute">GetNumberListAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.sagemakerModelPackage.SagemakerModelPackageDriftCheckBaselinesExplainabilityOutputReference.getNumberMapAttribute">GetNumberMapAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.sagemakerModelPackage.SagemakerModelPackageDriftCheckBaselinesExplainabilityOutputReference.getStringAttribute">GetStringAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.sagemakerModelPackage.SagemakerModelPackageDriftCheckBaselinesExplainabilityOutputReference.getStringMapAttribute">GetStringMapAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.sagemakerModelPackage.SagemakerModelPackageDriftCheckBaselinesExplainabilityOutputReference.interpolationForAttribute">InterpolationForAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.sagemakerModelPackage.SagemakerModelPackageDriftCheckBaselinesExplainabilityOutputReference.resolve">Resolve</a></code> | Produce the Token's value at resolution time. |
| <code><a href="#@cdktn/provider-awscc.sagemakerModelPackage.SagemakerModelPackageDriftCheckBaselinesExplainabilityOutputReference.toString">ToString</a></code> | Return a string representation of this resolvable object. |
| <code><a href="#@cdktn/provider-awscc.sagemakerModelPackage.SagemakerModelPackageDriftCheckBaselinesExplainabilityOutputReference.putConfigFile">PutConfigFile</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.sagemakerModelPackage.SagemakerModelPackageDriftCheckBaselinesExplainabilityOutputReference.putConstraints">PutConstraints</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.sagemakerModelPackage.SagemakerModelPackageDriftCheckBaselinesExplainabilityOutputReference.resetConfigFile">ResetConfigFile</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.sagemakerModelPackage.SagemakerModelPackageDriftCheckBaselinesExplainabilityOutputReference.resetConstraints">ResetConstraints</a></code> | *No description.* |

---

##### `ComputeFqn` <a name="ComputeFqn" id="@cdktn/provider-awscc.sagemakerModelPackage.SagemakerModelPackageDriftCheckBaselinesExplainabilityOutputReference.computeFqn"></a>

```go
func ComputeFqn() *string
```

##### `GetAnyMapAttribute` <a name="GetAnyMapAttribute" id="@cdktn/provider-awscc.sagemakerModelPackage.SagemakerModelPackageDriftCheckBaselinesExplainabilityOutputReference.getAnyMapAttribute"></a>

```go
func GetAnyMapAttribute(terraformAttribute *string) *map[string]interface{}
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-awscc.sagemakerModelPackage.SagemakerModelPackageDriftCheckBaselinesExplainabilityOutputReference.getAnyMapAttribute.parameter.terraformAttribute"></a>

- *Type:* *string

---

##### `GetBooleanAttribute` <a name="GetBooleanAttribute" id="@cdktn/provider-awscc.sagemakerModelPackage.SagemakerModelPackageDriftCheckBaselinesExplainabilityOutputReference.getBooleanAttribute"></a>

```go
func GetBooleanAttribute(terraformAttribute *string) IResolvable
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-awscc.sagemakerModelPackage.SagemakerModelPackageDriftCheckBaselinesExplainabilityOutputReference.getBooleanAttribute.parameter.terraformAttribute"></a>

- *Type:* *string

---

##### `GetBooleanMapAttribute` <a name="GetBooleanMapAttribute" id="@cdktn/provider-awscc.sagemakerModelPackage.SagemakerModelPackageDriftCheckBaselinesExplainabilityOutputReference.getBooleanMapAttribute"></a>

```go
func GetBooleanMapAttribute(terraformAttribute *string) *map[string]*bool
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-awscc.sagemakerModelPackage.SagemakerModelPackageDriftCheckBaselinesExplainabilityOutputReference.getBooleanMapAttribute.parameter.terraformAttribute"></a>

- *Type:* *string

---

##### `GetListAttribute` <a name="GetListAttribute" id="@cdktn/provider-awscc.sagemakerModelPackage.SagemakerModelPackageDriftCheckBaselinesExplainabilityOutputReference.getListAttribute"></a>

```go
func GetListAttribute(terraformAttribute *string) *[]*string
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-awscc.sagemakerModelPackage.SagemakerModelPackageDriftCheckBaselinesExplainabilityOutputReference.getListAttribute.parameter.terraformAttribute"></a>

- *Type:* *string

---

##### `GetNumberAttribute` <a name="GetNumberAttribute" id="@cdktn/provider-awscc.sagemakerModelPackage.SagemakerModelPackageDriftCheckBaselinesExplainabilityOutputReference.getNumberAttribute"></a>

```go
func GetNumberAttribute(terraformAttribute *string) *f64
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-awscc.sagemakerModelPackage.SagemakerModelPackageDriftCheckBaselinesExplainabilityOutputReference.getNumberAttribute.parameter.terraformAttribute"></a>

- *Type:* *string

---

##### `GetNumberListAttribute` <a name="GetNumberListAttribute" id="@cdktn/provider-awscc.sagemakerModelPackage.SagemakerModelPackageDriftCheckBaselinesExplainabilityOutputReference.getNumberListAttribute"></a>

```go
func GetNumberListAttribute(terraformAttribute *string) *[]*f64
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-awscc.sagemakerModelPackage.SagemakerModelPackageDriftCheckBaselinesExplainabilityOutputReference.getNumberListAttribute.parameter.terraformAttribute"></a>

- *Type:* *string

---

##### `GetNumberMapAttribute` <a name="GetNumberMapAttribute" id="@cdktn/provider-awscc.sagemakerModelPackage.SagemakerModelPackageDriftCheckBaselinesExplainabilityOutputReference.getNumberMapAttribute"></a>

```go
func GetNumberMapAttribute(terraformAttribute *string) *map[string]*f64
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-awscc.sagemakerModelPackage.SagemakerModelPackageDriftCheckBaselinesExplainabilityOutputReference.getNumberMapAttribute.parameter.terraformAttribute"></a>

- *Type:* *string

---

##### `GetStringAttribute` <a name="GetStringAttribute" id="@cdktn/provider-awscc.sagemakerModelPackage.SagemakerModelPackageDriftCheckBaselinesExplainabilityOutputReference.getStringAttribute"></a>

```go
func GetStringAttribute(terraformAttribute *string) *string
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-awscc.sagemakerModelPackage.SagemakerModelPackageDriftCheckBaselinesExplainabilityOutputReference.getStringAttribute.parameter.terraformAttribute"></a>

- *Type:* *string

---

##### `GetStringMapAttribute` <a name="GetStringMapAttribute" id="@cdktn/provider-awscc.sagemakerModelPackage.SagemakerModelPackageDriftCheckBaselinesExplainabilityOutputReference.getStringMapAttribute"></a>

```go
func GetStringMapAttribute(terraformAttribute *string) *map[string]*string
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-awscc.sagemakerModelPackage.SagemakerModelPackageDriftCheckBaselinesExplainabilityOutputReference.getStringMapAttribute.parameter.terraformAttribute"></a>

- *Type:* *string

---

##### `InterpolationForAttribute` <a name="InterpolationForAttribute" id="@cdktn/provider-awscc.sagemakerModelPackage.SagemakerModelPackageDriftCheckBaselinesExplainabilityOutputReference.interpolationForAttribute"></a>

```go
func InterpolationForAttribute(property *string) IResolvable
```

###### `property`<sup>Required</sup> <a name="property" id="@cdktn/provider-awscc.sagemakerModelPackage.SagemakerModelPackageDriftCheckBaselinesExplainabilityOutputReference.interpolationForAttribute.parameter.property"></a>

- *Type:* *string

---

##### `Resolve` <a name="Resolve" id="@cdktn/provider-awscc.sagemakerModelPackage.SagemakerModelPackageDriftCheckBaselinesExplainabilityOutputReference.resolve"></a>

```go
func Resolve(_context IResolveContext) interface{}
```

Produce the Token's value at resolution time.

###### `_context`<sup>Required</sup> <a name="_context" id="@cdktn/provider-awscc.sagemakerModelPackage.SagemakerModelPackageDriftCheckBaselinesExplainabilityOutputReference.resolve.parameter._context"></a>

- *Type:* github.com/open-constructs/cdk-terrain-go/cdktn.IResolveContext

---

##### `ToString` <a name="ToString" id="@cdktn/provider-awscc.sagemakerModelPackage.SagemakerModelPackageDriftCheckBaselinesExplainabilityOutputReference.toString"></a>

```go
func ToString() *string
```

Return a string representation of this resolvable object.

Returns a reversible string representation.

##### `PutConfigFile` <a name="PutConfigFile" id="@cdktn/provider-awscc.sagemakerModelPackage.SagemakerModelPackageDriftCheckBaselinesExplainabilityOutputReference.putConfigFile"></a>

```go
func PutConfigFile(value SagemakerModelPackageDriftCheckBaselinesExplainabilityConfigFile)
```

###### `value`<sup>Required</sup> <a name="value" id="@cdktn/provider-awscc.sagemakerModelPackage.SagemakerModelPackageDriftCheckBaselinesExplainabilityOutputReference.putConfigFile.parameter.value"></a>

- *Type:* <a href="#@cdktn/provider-awscc.sagemakerModelPackage.SagemakerModelPackageDriftCheckBaselinesExplainabilityConfigFile">SagemakerModelPackageDriftCheckBaselinesExplainabilityConfigFile</a>

---

##### `PutConstraints` <a name="PutConstraints" id="@cdktn/provider-awscc.sagemakerModelPackage.SagemakerModelPackageDriftCheckBaselinesExplainabilityOutputReference.putConstraints"></a>

```go
func PutConstraints(value SagemakerModelPackageDriftCheckBaselinesExplainabilityConstraints)
```

###### `value`<sup>Required</sup> <a name="value" id="@cdktn/provider-awscc.sagemakerModelPackage.SagemakerModelPackageDriftCheckBaselinesExplainabilityOutputReference.putConstraints.parameter.value"></a>

- *Type:* <a href="#@cdktn/provider-awscc.sagemakerModelPackage.SagemakerModelPackageDriftCheckBaselinesExplainabilityConstraints">SagemakerModelPackageDriftCheckBaselinesExplainabilityConstraints</a>

---

##### `ResetConfigFile` <a name="ResetConfigFile" id="@cdktn/provider-awscc.sagemakerModelPackage.SagemakerModelPackageDriftCheckBaselinesExplainabilityOutputReference.resetConfigFile"></a>

```go
func ResetConfigFile()
```

##### `ResetConstraints` <a name="ResetConstraints" id="@cdktn/provider-awscc.sagemakerModelPackage.SagemakerModelPackageDriftCheckBaselinesExplainabilityOutputReference.resetConstraints"></a>

```go
func ResetConstraints()
```


#### Properties <a name="Properties" id="Properties"></a>

| **Name** | **Type** | **Description** |
| --- | --- | --- |
| <code><a href="#@cdktn/provider-awscc.sagemakerModelPackage.SagemakerModelPackageDriftCheckBaselinesExplainabilityOutputReference.property.creationStack">CreationStack</a></code> | <code>*[]*string</code> | The creation stack of this resolvable which will be appended to errors thrown during resolution. |
| <code><a href="#@cdktn/provider-awscc.sagemakerModelPackage.SagemakerModelPackageDriftCheckBaselinesExplainabilityOutputReference.property.fqn">Fqn</a></code> | <code>*string</code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.sagemakerModelPackage.SagemakerModelPackageDriftCheckBaselinesExplainabilityOutputReference.property.configFile">ConfigFile</a></code> | <code><a href="#@cdktn/provider-awscc.sagemakerModelPackage.SagemakerModelPackageModelMetricsBiasReportOutputReference">SagemakerModelPackageModelMetricsBiasReportOutputReference</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.sagemakerModelPackage.SagemakerModelPackageDriftCheckBaselinesExplainabilityOutputReference.property.constraints">Constraints</a></code> | <code><a href="#@cdktn/provider-awscc.sagemakerModelPackage.SagemakerModelPackageModelMetricsBiasReportOutputReference">SagemakerModelPackageModelMetricsBiasReportOutputReference</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.sagemakerModelPackage.SagemakerModelPackageDriftCheckBaselinesExplainabilityOutputReference.property.configFileInput">ConfigFileInput</a></code> | <code>interface{}</code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.sagemakerModelPackage.SagemakerModelPackageDriftCheckBaselinesExplainabilityOutputReference.property.constraintsInput">ConstraintsInput</a></code> | <code>interface{}</code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.sagemakerModelPackage.SagemakerModelPackageDriftCheckBaselinesExplainabilityOutputReference.property.internalValue">InternalValue</a></code> | <code>interface{}</code> | *No description.* |

---

##### `CreationStack`<sup>Required</sup> <a name="CreationStack" id="@cdktn/provider-awscc.sagemakerModelPackage.SagemakerModelPackageDriftCheckBaselinesExplainabilityOutputReference.property.creationStack"></a>

```go
func CreationStack() *[]*string
```

- *Type:* *[]*string

The creation stack of this resolvable which will be appended to errors thrown during resolution.

If this returns an empty array the stack will not be attached.

---

##### `Fqn`<sup>Required</sup> <a name="Fqn" id="@cdktn/provider-awscc.sagemakerModelPackage.SagemakerModelPackageDriftCheckBaselinesExplainabilityOutputReference.property.fqn"></a>

```go
func Fqn() *string
```

- *Type:* *string

---

##### `ConfigFile`<sup>Required</sup> <a name="ConfigFile" id="@cdktn/provider-awscc.sagemakerModelPackage.SagemakerModelPackageDriftCheckBaselinesExplainabilityOutputReference.property.configFile"></a>

```go
func ConfigFile() SagemakerModelPackageModelMetricsBiasReportOutputReference
```

- *Type:* <a href="#@cdktn/provider-awscc.sagemakerModelPackage.SagemakerModelPackageModelMetricsBiasReportOutputReference">SagemakerModelPackageModelMetricsBiasReportOutputReference</a>

---

##### `Constraints`<sup>Required</sup> <a name="Constraints" id="@cdktn/provider-awscc.sagemakerModelPackage.SagemakerModelPackageDriftCheckBaselinesExplainabilityOutputReference.property.constraints"></a>

```go
func Constraints() SagemakerModelPackageModelMetricsBiasReportOutputReference
```

- *Type:* <a href="#@cdktn/provider-awscc.sagemakerModelPackage.SagemakerModelPackageModelMetricsBiasReportOutputReference">SagemakerModelPackageModelMetricsBiasReportOutputReference</a>

---

##### `ConfigFileInput`<sup>Optional</sup> <a name="ConfigFileInput" id="@cdktn/provider-awscc.sagemakerModelPackage.SagemakerModelPackageDriftCheckBaselinesExplainabilityOutputReference.property.configFileInput"></a>

```go
func ConfigFileInput() interface{}
```

- *Type:* interface{}

---

##### `ConstraintsInput`<sup>Optional</sup> <a name="ConstraintsInput" id="@cdktn/provider-awscc.sagemakerModelPackage.SagemakerModelPackageDriftCheckBaselinesExplainabilityOutputReference.property.constraintsInput"></a>

```go
func ConstraintsInput() interface{}
```

- *Type:* interface{}

---

##### `InternalValue`<sup>Optional</sup> <a name="InternalValue" id="@cdktn/provider-awscc.sagemakerModelPackage.SagemakerModelPackageDriftCheckBaselinesExplainabilityOutputReference.property.internalValue"></a>

```go
func InternalValue() interface{}
```

- *Type:* interface{}

---


### SagemakerModelPackageDriftCheckBaselinesOutputReference <a name="SagemakerModelPackageDriftCheckBaselinesOutputReference" id="@cdktn/provider-awscc.sagemakerModelPackage.SagemakerModelPackageDriftCheckBaselinesOutputReference"></a>

#### Initializers <a name="Initializers" id="@cdktn/provider-awscc.sagemakerModelPackage.SagemakerModelPackageDriftCheckBaselinesOutputReference.Initializer"></a>

```go
import "github.com/cdktn-io/cdktn-provider-awscc-go/sagemaker/v3/sagemakermodelpackage"

sagemakermodelpackage.NewSagemakerModelPackageDriftCheckBaselinesOutputReference(terraformResource IInterpolatingParent, terraformAttribute *string) SagemakerModelPackageDriftCheckBaselinesOutputReference
```

| **Name** | **Type** | **Description** |
| --- | --- | --- |
| <code><a href="#@cdktn/provider-awscc.sagemakerModelPackage.SagemakerModelPackageDriftCheckBaselinesOutputReference.Initializer.parameter.terraformResource">terraformResource</a></code> | <code>github.com/open-constructs/cdk-terrain-go/cdktn.IInterpolatingParent</code> | The parent resource. |
| <code><a href="#@cdktn/provider-awscc.sagemakerModelPackage.SagemakerModelPackageDriftCheckBaselinesOutputReference.Initializer.parameter.terraformAttribute">terraformAttribute</a></code> | <code>*string</code> | The attribute on the parent resource this class is referencing. |

---

##### `terraformResource`<sup>Required</sup> <a name="terraformResource" id="@cdktn/provider-awscc.sagemakerModelPackage.SagemakerModelPackageDriftCheckBaselinesOutputReference.Initializer.parameter.terraformResource"></a>

- *Type:* github.com/open-constructs/cdk-terrain-go/cdktn.IInterpolatingParent

The parent resource.

---

##### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-awscc.sagemakerModelPackage.SagemakerModelPackageDriftCheckBaselinesOutputReference.Initializer.parameter.terraformAttribute"></a>

- *Type:* *string

The attribute on the parent resource this class is referencing.

---

#### Methods <a name="Methods" id="Methods"></a>

| **Name** | **Description** |
| --- | --- |
| <code><a href="#@cdktn/provider-awscc.sagemakerModelPackage.SagemakerModelPackageDriftCheckBaselinesOutputReference.computeFqn">ComputeFqn</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.sagemakerModelPackage.SagemakerModelPackageDriftCheckBaselinesOutputReference.getAnyMapAttribute">GetAnyMapAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.sagemakerModelPackage.SagemakerModelPackageDriftCheckBaselinesOutputReference.getBooleanAttribute">GetBooleanAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.sagemakerModelPackage.SagemakerModelPackageDriftCheckBaselinesOutputReference.getBooleanMapAttribute">GetBooleanMapAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.sagemakerModelPackage.SagemakerModelPackageDriftCheckBaselinesOutputReference.getListAttribute">GetListAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.sagemakerModelPackage.SagemakerModelPackageDriftCheckBaselinesOutputReference.getNumberAttribute">GetNumberAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.sagemakerModelPackage.SagemakerModelPackageDriftCheckBaselinesOutputReference.getNumberListAttribute">GetNumberListAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.sagemakerModelPackage.SagemakerModelPackageDriftCheckBaselinesOutputReference.getNumberMapAttribute">GetNumberMapAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.sagemakerModelPackage.SagemakerModelPackageDriftCheckBaselinesOutputReference.getStringAttribute">GetStringAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.sagemakerModelPackage.SagemakerModelPackageDriftCheckBaselinesOutputReference.getStringMapAttribute">GetStringMapAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.sagemakerModelPackage.SagemakerModelPackageDriftCheckBaselinesOutputReference.interpolationForAttribute">InterpolationForAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.sagemakerModelPackage.SagemakerModelPackageDriftCheckBaselinesOutputReference.resolve">Resolve</a></code> | Produce the Token's value at resolution time. |
| <code><a href="#@cdktn/provider-awscc.sagemakerModelPackage.SagemakerModelPackageDriftCheckBaselinesOutputReference.toString">ToString</a></code> | Return a string representation of this resolvable object. |
| <code><a href="#@cdktn/provider-awscc.sagemakerModelPackage.SagemakerModelPackageDriftCheckBaselinesOutputReference.putBias">PutBias</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.sagemakerModelPackage.SagemakerModelPackageDriftCheckBaselinesOutputReference.putExplainability">PutExplainability</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.sagemakerModelPackage.SagemakerModelPackageDriftCheckBaselinesOutputReference.putModelDataQuality">PutModelDataQuality</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.sagemakerModelPackage.SagemakerModelPackageDriftCheckBaselinesOutputReference.putModelQuality">PutModelQuality</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.sagemakerModelPackage.SagemakerModelPackageDriftCheckBaselinesOutputReference.resetBias">ResetBias</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.sagemakerModelPackage.SagemakerModelPackageDriftCheckBaselinesOutputReference.resetExplainability">ResetExplainability</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.sagemakerModelPackage.SagemakerModelPackageDriftCheckBaselinesOutputReference.resetModelDataQuality">ResetModelDataQuality</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.sagemakerModelPackage.SagemakerModelPackageDriftCheckBaselinesOutputReference.resetModelQuality">ResetModelQuality</a></code> | *No description.* |

---

##### `ComputeFqn` <a name="ComputeFqn" id="@cdktn/provider-awscc.sagemakerModelPackage.SagemakerModelPackageDriftCheckBaselinesOutputReference.computeFqn"></a>

```go
func ComputeFqn() *string
```

##### `GetAnyMapAttribute` <a name="GetAnyMapAttribute" id="@cdktn/provider-awscc.sagemakerModelPackage.SagemakerModelPackageDriftCheckBaselinesOutputReference.getAnyMapAttribute"></a>

```go
func GetAnyMapAttribute(terraformAttribute *string) *map[string]interface{}
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-awscc.sagemakerModelPackage.SagemakerModelPackageDriftCheckBaselinesOutputReference.getAnyMapAttribute.parameter.terraformAttribute"></a>

- *Type:* *string

---

##### `GetBooleanAttribute` <a name="GetBooleanAttribute" id="@cdktn/provider-awscc.sagemakerModelPackage.SagemakerModelPackageDriftCheckBaselinesOutputReference.getBooleanAttribute"></a>

```go
func GetBooleanAttribute(terraformAttribute *string) IResolvable
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-awscc.sagemakerModelPackage.SagemakerModelPackageDriftCheckBaselinesOutputReference.getBooleanAttribute.parameter.terraformAttribute"></a>

- *Type:* *string

---

##### `GetBooleanMapAttribute` <a name="GetBooleanMapAttribute" id="@cdktn/provider-awscc.sagemakerModelPackage.SagemakerModelPackageDriftCheckBaselinesOutputReference.getBooleanMapAttribute"></a>

```go
func GetBooleanMapAttribute(terraformAttribute *string) *map[string]*bool
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-awscc.sagemakerModelPackage.SagemakerModelPackageDriftCheckBaselinesOutputReference.getBooleanMapAttribute.parameter.terraformAttribute"></a>

- *Type:* *string

---

##### `GetListAttribute` <a name="GetListAttribute" id="@cdktn/provider-awscc.sagemakerModelPackage.SagemakerModelPackageDriftCheckBaselinesOutputReference.getListAttribute"></a>

```go
func GetListAttribute(terraformAttribute *string) *[]*string
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-awscc.sagemakerModelPackage.SagemakerModelPackageDriftCheckBaselinesOutputReference.getListAttribute.parameter.terraformAttribute"></a>

- *Type:* *string

---

##### `GetNumberAttribute` <a name="GetNumberAttribute" id="@cdktn/provider-awscc.sagemakerModelPackage.SagemakerModelPackageDriftCheckBaselinesOutputReference.getNumberAttribute"></a>

```go
func GetNumberAttribute(terraformAttribute *string) *f64
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-awscc.sagemakerModelPackage.SagemakerModelPackageDriftCheckBaselinesOutputReference.getNumberAttribute.parameter.terraformAttribute"></a>

- *Type:* *string

---

##### `GetNumberListAttribute` <a name="GetNumberListAttribute" id="@cdktn/provider-awscc.sagemakerModelPackage.SagemakerModelPackageDriftCheckBaselinesOutputReference.getNumberListAttribute"></a>

```go
func GetNumberListAttribute(terraformAttribute *string) *[]*f64
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-awscc.sagemakerModelPackage.SagemakerModelPackageDriftCheckBaselinesOutputReference.getNumberListAttribute.parameter.terraformAttribute"></a>

- *Type:* *string

---

##### `GetNumberMapAttribute` <a name="GetNumberMapAttribute" id="@cdktn/provider-awscc.sagemakerModelPackage.SagemakerModelPackageDriftCheckBaselinesOutputReference.getNumberMapAttribute"></a>

```go
func GetNumberMapAttribute(terraformAttribute *string) *map[string]*f64
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-awscc.sagemakerModelPackage.SagemakerModelPackageDriftCheckBaselinesOutputReference.getNumberMapAttribute.parameter.terraformAttribute"></a>

- *Type:* *string

---

##### `GetStringAttribute` <a name="GetStringAttribute" id="@cdktn/provider-awscc.sagemakerModelPackage.SagemakerModelPackageDriftCheckBaselinesOutputReference.getStringAttribute"></a>

```go
func GetStringAttribute(terraformAttribute *string) *string
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-awscc.sagemakerModelPackage.SagemakerModelPackageDriftCheckBaselinesOutputReference.getStringAttribute.parameter.terraformAttribute"></a>

- *Type:* *string

---

##### `GetStringMapAttribute` <a name="GetStringMapAttribute" id="@cdktn/provider-awscc.sagemakerModelPackage.SagemakerModelPackageDriftCheckBaselinesOutputReference.getStringMapAttribute"></a>

```go
func GetStringMapAttribute(terraformAttribute *string) *map[string]*string
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-awscc.sagemakerModelPackage.SagemakerModelPackageDriftCheckBaselinesOutputReference.getStringMapAttribute.parameter.terraformAttribute"></a>

- *Type:* *string

---

##### `InterpolationForAttribute` <a name="InterpolationForAttribute" id="@cdktn/provider-awscc.sagemakerModelPackage.SagemakerModelPackageDriftCheckBaselinesOutputReference.interpolationForAttribute"></a>

```go
func InterpolationForAttribute(property *string) IResolvable
```

###### `property`<sup>Required</sup> <a name="property" id="@cdktn/provider-awscc.sagemakerModelPackage.SagemakerModelPackageDriftCheckBaselinesOutputReference.interpolationForAttribute.parameter.property"></a>

- *Type:* *string

---

##### `Resolve` <a name="Resolve" id="@cdktn/provider-awscc.sagemakerModelPackage.SagemakerModelPackageDriftCheckBaselinesOutputReference.resolve"></a>

```go
func Resolve(_context IResolveContext) interface{}
```

Produce the Token's value at resolution time.

###### `_context`<sup>Required</sup> <a name="_context" id="@cdktn/provider-awscc.sagemakerModelPackage.SagemakerModelPackageDriftCheckBaselinesOutputReference.resolve.parameter._context"></a>

- *Type:* github.com/open-constructs/cdk-terrain-go/cdktn.IResolveContext

---

##### `ToString` <a name="ToString" id="@cdktn/provider-awscc.sagemakerModelPackage.SagemakerModelPackageDriftCheckBaselinesOutputReference.toString"></a>

```go
func ToString() *string
```

Return a string representation of this resolvable object.

Returns a reversible string representation.

##### `PutBias` <a name="PutBias" id="@cdktn/provider-awscc.sagemakerModelPackage.SagemakerModelPackageDriftCheckBaselinesOutputReference.putBias"></a>

```go
func PutBias(value SagemakerModelPackageDriftCheckBaselinesBias)
```

###### `value`<sup>Required</sup> <a name="value" id="@cdktn/provider-awscc.sagemakerModelPackage.SagemakerModelPackageDriftCheckBaselinesOutputReference.putBias.parameter.value"></a>

- *Type:* <a href="#@cdktn/provider-awscc.sagemakerModelPackage.SagemakerModelPackageDriftCheckBaselinesBias">SagemakerModelPackageDriftCheckBaselinesBias</a>

---

##### `PutExplainability` <a name="PutExplainability" id="@cdktn/provider-awscc.sagemakerModelPackage.SagemakerModelPackageDriftCheckBaselinesOutputReference.putExplainability"></a>

```go
func PutExplainability(value SagemakerModelPackageDriftCheckBaselinesExplainability)
```

###### `value`<sup>Required</sup> <a name="value" id="@cdktn/provider-awscc.sagemakerModelPackage.SagemakerModelPackageDriftCheckBaselinesOutputReference.putExplainability.parameter.value"></a>

- *Type:* <a href="#@cdktn/provider-awscc.sagemakerModelPackage.SagemakerModelPackageDriftCheckBaselinesExplainability">SagemakerModelPackageDriftCheckBaselinesExplainability</a>

---

##### `PutModelDataQuality` <a name="PutModelDataQuality" id="@cdktn/provider-awscc.sagemakerModelPackage.SagemakerModelPackageDriftCheckBaselinesOutputReference.putModelDataQuality"></a>

```go
func PutModelDataQuality(value SagemakerModelPackageDriftCheckBaselinesModelDataQuality)
```

###### `value`<sup>Required</sup> <a name="value" id="@cdktn/provider-awscc.sagemakerModelPackage.SagemakerModelPackageDriftCheckBaselinesOutputReference.putModelDataQuality.parameter.value"></a>

- *Type:* <a href="#@cdktn/provider-awscc.sagemakerModelPackage.SagemakerModelPackageDriftCheckBaselinesModelDataQuality">SagemakerModelPackageDriftCheckBaselinesModelDataQuality</a>

---

##### `PutModelQuality` <a name="PutModelQuality" id="@cdktn/provider-awscc.sagemakerModelPackage.SagemakerModelPackageDriftCheckBaselinesOutputReference.putModelQuality"></a>

```go
func PutModelQuality(value SagemakerModelPackageDriftCheckBaselinesModelQuality)
```

###### `value`<sup>Required</sup> <a name="value" id="@cdktn/provider-awscc.sagemakerModelPackage.SagemakerModelPackageDriftCheckBaselinesOutputReference.putModelQuality.parameter.value"></a>

- *Type:* <a href="#@cdktn/provider-awscc.sagemakerModelPackage.SagemakerModelPackageDriftCheckBaselinesModelQuality">SagemakerModelPackageDriftCheckBaselinesModelQuality</a>

---

##### `ResetBias` <a name="ResetBias" id="@cdktn/provider-awscc.sagemakerModelPackage.SagemakerModelPackageDriftCheckBaselinesOutputReference.resetBias"></a>

```go
func ResetBias()
```

##### `ResetExplainability` <a name="ResetExplainability" id="@cdktn/provider-awscc.sagemakerModelPackage.SagemakerModelPackageDriftCheckBaselinesOutputReference.resetExplainability"></a>

```go
func ResetExplainability()
```

##### `ResetModelDataQuality` <a name="ResetModelDataQuality" id="@cdktn/provider-awscc.sagemakerModelPackage.SagemakerModelPackageDriftCheckBaselinesOutputReference.resetModelDataQuality"></a>

```go
func ResetModelDataQuality()
```

##### `ResetModelQuality` <a name="ResetModelQuality" id="@cdktn/provider-awscc.sagemakerModelPackage.SagemakerModelPackageDriftCheckBaselinesOutputReference.resetModelQuality"></a>

```go
func ResetModelQuality()
```


#### Properties <a name="Properties" id="Properties"></a>

| **Name** | **Type** | **Description** |
| --- | --- | --- |
| <code><a href="#@cdktn/provider-awscc.sagemakerModelPackage.SagemakerModelPackageDriftCheckBaselinesOutputReference.property.creationStack">CreationStack</a></code> | <code>*[]*string</code> | The creation stack of this resolvable which will be appended to errors thrown during resolution. |
| <code><a href="#@cdktn/provider-awscc.sagemakerModelPackage.SagemakerModelPackageDriftCheckBaselinesOutputReference.property.fqn">Fqn</a></code> | <code>*string</code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.sagemakerModelPackage.SagemakerModelPackageDriftCheckBaselinesOutputReference.property.bias">Bias</a></code> | <code><a href="#@cdktn/provider-awscc.sagemakerModelPackage.SagemakerModelPackageDriftCheckBaselinesBiasOutputReference">SagemakerModelPackageDriftCheckBaselinesBiasOutputReference</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.sagemakerModelPackage.SagemakerModelPackageDriftCheckBaselinesOutputReference.property.explainability">Explainability</a></code> | <code><a href="#@cdktn/provider-awscc.sagemakerModelPackage.SagemakerModelPackageDriftCheckBaselinesExplainabilityOutputReference">SagemakerModelPackageDriftCheckBaselinesExplainabilityOutputReference</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.sagemakerModelPackage.SagemakerModelPackageDriftCheckBaselinesOutputReference.property.modelDataQuality">ModelDataQuality</a></code> | <code><a href="#@cdktn/provider-awscc.sagemakerModelPackage.SagemakerModelPackageModelMetricsModelQualityOutputReference">SagemakerModelPackageModelMetricsModelQualityOutputReference</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.sagemakerModelPackage.SagemakerModelPackageDriftCheckBaselinesOutputReference.property.modelQuality">ModelQuality</a></code> | <code><a href="#@cdktn/provider-awscc.sagemakerModelPackage.SagemakerModelPackageModelMetricsModelQualityOutputReference">SagemakerModelPackageModelMetricsModelQualityOutputReference</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.sagemakerModelPackage.SagemakerModelPackageDriftCheckBaselinesOutputReference.property.biasInput">BiasInput</a></code> | <code>interface{}</code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.sagemakerModelPackage.SagemakerModelPackageDriftCheckBaselinesOutputReference.property.explainabilityInput">ExplainabilityInput</a></code> | <code>interface{}</code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.sagemakerModelPackage.SagemakerModelPackageDriftCheckBaselinesOutputReference.property.modelDataQualityInput">ModelDataQualityInput</a></code> | <code>interface{}</code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.sagemakerModelPackage.SagemakerModelPackageDriftCheckBaselinesOutputReference.property.modelQualityInput">ModelQualityInput</a></code> | <code>interface{}</code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.sagemakerModelPackage.SagemakerModelPackageDriftCheckBaselinesOutputReference.property.internalValue">InternalValue</a></code> | <code>interface{}</code> | *No description.* |

---

##### `CreationStack`<sup>Required</sup> <a name="CreationStack" id="@cdktn/provider-awscc.sagemakerModelPackage.SagemakerModelPackageDriftCheckBaselinesOutputReference.property.creationStack"></a>

```go
func CreationStack() *[]*string
```

- *Type:* *[]*string

The creation stack of this resolvable which will be appended to errors thrown during resolution.

If this returns an empty array the stack will not be attached.

---

##### `Fqn`<sup>Required</sup> <a name="Fqn" id="@cdktn/provider-awscc.sagemakerModelPackage.SagemakerModelPackageDriftCheckBaselinesOutputReference.property.fqn"></a>

```go
func Fqn() *string
```

- *Type:* *string

---

##### `Bias`<sup>Required</sup> <a name="Bias" id="@cdktn/provider-awscc.sagemakerModelPackage.SagemakerModelPackageDriftCheckBaselinesOutputReference.property.bias"></a>

```go
func Bias() SagemakerModelPackageDriftCheckBaselinesBiasOutputReference
```

- *Type:* <a href="#@cdktn/provider-awscc.sagemakerModelPackage.SagemakerModelPackageDriftCheckBaselinesBiasOutputReference">SagemakerModelPackageDriftCheckBaselinesBiasOutputReference</a>

---

##### `Explainability`<sup>Required</sup> <a name="Explainability" id="@cdktn/provider-awscc.sagemakerModelPackage.SagemakerModelPackageDriftCheckBaselinesOutputReference.property.explainability"></a>

```go
func Explainability() SagemakerModelPackageDriftCheckBaselinesExplainabilityOutputReference
```

- *Type:* <a href="#@cdktn/provider-awscc.sagemakerModelPackage.SagemakerModelPackageDriftCheckBaselinesExplainabilityOutputReference">SagemakerModelPackageDriftCheckBaselinesExplainabilityOutputReference</a>

---

##### `ModelDataQuality`<sup>Required</sup> <a name="ModelDataQuality" id="@cdktn/provider-awscc.sagemakerModelPackage.SagemakerModelPackageDriftCheckBaselinesOutputReference.property.modelDataQuality"></a>

```go
func ModelDataQuality() SagemakerModelPackageModelMetricsModelQualityOutputReference
```

- *Type:* <a href="#@cdktn/provider-awscc.sagemakerModelPackage.SagemakerModelPackageModelMetricsModelQualityOutputReference">SagemakerModelPackageModelMetricsModelQualityOutputReference</a>

---

##### `ModelQuality`<sup>Required</sup> <a name="ModelQuality" id="@cdktn/provider-awscc.sagemakerModelPackage.SagemakerModelPackageDriftCheckBaselinesOutputReference.property.modelQuality"></a>

```go
func ModelQuality() SagemakerModelPackageModelMetricsModelQualityOutputReference
```

- *Type:* <a href="#@cdktn/provider-awscc.sagemakerModelPackage.SagemakerModelPackageModelMetricsModelQualityOutputReference">SagemakerModelPackageModelMetricsModelQualityOutputReference</a>

---

##### `BiasInput`<sup>Optional</sup> <a name="BiasInput" id="@cdktn/provider-awscc.sagemakerModelPackage.SagemakerModelPackageDriftCheckBaselinesOutputReference.property.biasInput"></a>

```go
func BiasInput() interface{}
```

- *Type:* interface{}

---

##### `ExplainabilityInput`<sup>Optional</sup> <a name="ExplainabilityInput" id="@cdktn/provider-awscc.sagemakerModelPackage.SagemakerModelPackageDriftCheckBaselinesOutputReference.property.explainabilityInput"></a>

```go
func ExplainabilityInput() interface{}
```

- *Type:* interface{}

---

##### `ModelDataQualityInput`<sup>Optional</sup> <a name="ModelDataQualityInput" id="@cdktn/provider-awscc.sagemakerModelPackage.SagemakerModelPackageDriftCheckBaselinesOutputReference.property.modelDataQualityInput"></a>

```go
func ModelDataQualityInput() interface{}
```

- *Type:* interface{}

---

##### `ModelQualityInput`<sup>Optional</sup> <a name="ModelQualityInput" id="@cdktn/provider-awscc.sagemakerModelPackage.SagemakerModelPackageDriftCheckBaselinesOutputReference.property.modelQualityInput"></a>

```go
func ModelQualityInput() interface{}
```

- *Type:* interface{}

---

##### `InternalValue`<sup>Optional</sup> <a name="InternalValue" id="@cdktn/provider-awscc.sagemakerModelPackage.SagemakerModelPackageDriftCheckBaselinesOutputReference.property.internalValue"></a>

```go
func InternalValue() interface{}
```

- *Type:* interface{}

---


### SagemakerModelPackageInferenceSpecificationContainersList <a name="SagemakerModelPackageInferenceSpecificationContainersList" id="@cdktn/provider-awscc.sagemakerModelPackage.SagemakerModelPackageInferenceSpecificationContainersList"></a>

#### Initializers <a name="Initializers" id="@cdktn/provider-awscc.sagemakerModelPackage.SagemakerModelPackageInferenceSpecificationContainersList.Initializer"></a>

```go
import "github.com/cdktn-io/cdktn-provider-awscc-go/sagemaker/v3/sagemakermodelpackage"

sagemakermodelpackage.NewSagemakerModelPackageInferenceSpecificationContainersList(terraformResource IInterpolatingParent, terraformAttribute *string, wrapsSet *bool) SagemakerModelPackageInferenceSpecificationContainersList
```

| **Name** | **Type** | **Description** |
| --- | --- | --- |
| <code><a href="#@cdktn/provider-awscc.sagemakerModelPackage.SagemakerModelPackageInferenceSpecificationContainersList.Initializer.parameter.terraformResource">terraformResource</a></code> | <code>github.com/open-constructs/cdk-terrain-go/cdktn.IInterpolatingParent</code> | The parent resource. |
| <code><a href="#@cdktn/provider-awscc.sagemakerModelPackage.SagemakerModelPackageInferenceSpecificationContainersList.Initializer.parameter.terraformAttribute">terraformAttribute</a></code> | <code>*string</code> | The attribute on the parent resource this class is referencing. |
| <code><a href="#@cdktn/provider-awscc.sagemakerModelPackage.SagemakerModelPackageInferenceSpecificationContainersList.Initializer.parameter.wrapsSet">wrapsSet</a></code> | <code>*bool</code> | whether the list is wrapping a set (will add tolist() to be able to access an item via an index). |

---

##### `terraformResource`<sup>Required</sup> <a name="terraformResource" id="@cdktn/provider-awscc.sagemakerModelPackage.SagemakerModelPackageInferenceSpecificationContainersList.Initializer.parameter.terraformResource"></a>

- *Type:* github.com/open-constructs/cdk-terrain-go/cdktn.IInterpolatingParent

The parent resource.

---

##### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-awscc.sagemakerModelPackage.SagemakerModelPackageInferenceSpecificationContainersList.Initializer.parameter.terraformAttribute"></a>

- *Type:* *string

The attribute on the parent resource this class is referencing.

---

##### `wrapsSet`<sup>Required</sup> <a name="wrapsSet" id="@cdktn/provider-awscc.sagemakerModelPackage.SagemakerModelPackageInferenceSpecificationContainersList.Initializer.parameter.wrapsSet"></a>

- *Type:* *bool

whether the list is wrapping a set (will add tolist() to be able to access an item via an index).

---

#### Methods <a name="Methods" id="Methods"></a>

| **Name** | **Description** |
| --- | --- |
| <code><a href="#@cdktn/provider-awscc.sagemakerModelPackage.SagemakerModelPackageInferenceSpecificationContainersList.allWithMapKey">AllWithMapKey</a></code> | Creating an iterator for this complex list. |
| <code><a href="#@cdktn/provider-awscc.sagemakerModelPackage.SagemakerModelPackageInferenceSpecificationContainersList.computeFqn">ComputeFqn</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.sagemakerModelPackage.SagemakerModelPackageInferenceSpecificationContainersList.resolve">Resolve</a></code> | Produce the Token's value at resolution time. |
| <code><a href="#@cdktn/provider-awscc.sagemakerModelPackage.SagemakerModelPackageInferenceSpecificationContainersList.toString">ToString</a></code> | Return a string representation of this resolvable object. |
| <code><a href="#@cdktn/provider-awscc.sagemakerModelPackage.SagemakerModelPackageInferenceSpecificationContainersList.get">Get</a></code> | *No description.* |

---

##### `AllWithMapKey` <a name="AllWithMapKey" id="@cdktn/provider-awscc.sagemakerModelPackage.SagemakerModelPackageInferenceSpecificationContainersList.allWithMapKey"></a>

```go
func AllWithMapKey(mapKeyAttributeName *string) DynamicListTerraformIterator
```

Creating an iterator for this complex list.

The list will be converted into a map with the mapKeyAttributeName as the key.

###### `mapKeyAttributeName`<sup>Required</sup> <a name="mapKeyAttributeName" id="@cdktn/provider-awscc.sagemakerModelPackage.SagemakerModelPackageInferenceSpecificationContainersList.allWithMapKey.parameter.mapKeyAttributeName"></a>

- *Type:* *string

---

##### `ComputeFqn` <a name="ComputeFqn" id="@cdktn/provider-awscc.sagemakerModelPackage.SagemakerModelPackageInferenceSpecificationContainersList.computeFqn"></a>

```go
func ComputeFqn() *string
```

##### `Resolve` <a name="Resolve" id="@cdktn/provider-awscc.sagemakerModelPackage.SagemakerModelPackageInferenceSpecificationContainersList.resolve"></a>

```go
func Resolve(_context IResolveContext) interface{}
```

Produce the Token's value at resolution time.

###### `_context`<sup>Required</sup> <a name="_context" id="@cdktn/provider-awscc.sagemakerModelPackage.SagemakerModelPackageInferenceSpecificationContainersList.resolve.parameter._context"></a>

- *Type:* github.com/open-constructs/cdk-terrain-go/cdktn.IResolveContext

---

##### `ToString` <a name="ToString" id="@cdktn/provider-awscc.sagemakerModelPackage.SagemakerModelPackageInferenceSpecificationContainersList.toString"></a>

```go
func ToString() *string
```

Return a string representation of this resolvable object.

Returns a reversible string representation.

##### `Get` <a name="Get" id="@cdktn/provider-awscc.sagemakerModelPackage.SagemakerModelPackageInferenceSpecificationContainersList.get"></a>

```go
func Get(index *f64) SagemakerModelPackageInferenceSpecificationContainersOutputReference
```

###### `index`<sup>Required</sup> <a name="index" id="@cdktn/provider-awscc.sagemakerModelPackage.SagemakerModelPackageInferenceSpecificationContainersList.get.parameter.index"></a>

- *Type:* *f64

the index of the item to return.

---


#### Properties <a name="Properties" id="Properties"></a>

| **Name** | **Type** | **Description** |
| --- | --- | --- |
| <code><a href="#@cdktn/provider-awscc.sagemakerModelPackage.SagemakerModelPackageInferenceSpecificationContainersList.property.creationStack">CreationStack</a></code> | <code>*[]*string</code> | The creation stack of this resolvable which will be appended to errors thrown during resolution. |
| <code><a href="#@cdktn/provider-awscc.sagemakerModelPackage.SagemakerModelPackageInferenceSpecificationContainersList.property.fqn">Fqn</a></code> | <code>*string</code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.sagemakerModelPackage.SagemakerModelPackageInferenceSpecificationContainersList.property.internalValue">InternalValue</a></code> | <code>interface{}</code> | *No description.* |

---

##### `CreationStack`<sup>Required</sup> <a name="CreationStack" id="@cdktn/provider-awscc.sagemakerModelPackage.SagemakerModelPackageInferenceSpecificationContainersList.property.creationStack"></a>

```go
func CreationStack() *[]*string
```

- *Type:* *[]*string

The creation stack of this resolvable which will be appended to errors thrown during resolution.

If this returns an empty array the stack will not be attached.

---

##### `Fqn`<sup>Required</sup> <a name="Fqn" id="@cdktn/provider-awscc.sagemakerModelPackage.SagemakerModelPackageInferenceSpecificationContainersList.property.fqn"></a>

```go
func Fqn() *string
```

- *Type:* *string

---

##### `InternalValue`<sup>Optional</sup> <a name="InternalValue" id="@cdktn/provider-awscc.sagemakerModelPackage.SagemakerModelPackageInferenceSpecificationContainersList.property.internalValue"></a>

```go
func InternalValue() interface{}
```

- *Type:* interface{}

---


### SagemakerModelPackageInferenceSpecificationContainersModelDataSourceOutputReference <a name="SagemakerModelPackageInferenceSpecificationContainersModelDataSourceOutputReference" id="@cdktn/provider-awscc.sagemakerModelPackage.SagemakerModelPackageInferenceSpecificationContainersModelDataSourceOutputReference"></a>

#### Initializers <a name="Initializers" id="@cdktn/provider-awscc.sagemakerModelPackage.SagemakerModelPackageInferenceSpecificationContainersModelDataSourceOutputReference.Initializer"></a>

```go
import "github.com/cdktn-io/cdktn-provider-awscc-go/sagemaker/v3/sagemakermodelpackage"

sagemakermodelpackage.NewSagemakerModelPackageInferenceSpecificationContainersModelDataSourceOutputReference(terraformResource IInterpolatingParent, terraformAttribute *string) SagemakerModelPackageInferenceSpecificationContainersModelDataSourceOutputReference
```

| **Name** | **Type** | **Description** |
| --- | --- | --- |
| <code><a href="#@cdktn/provider-awscc.sagemakerModelPackage.SagemakerModelPackageInferenceSpecificationContainersModelDataSourceOutputReference.Initializer.parameter.terraformResource">terraformResource</a></code> | <code>github.com/open-constructs/cdk-terrain-go/cdktn.IInterpolatingParent</code> | The parent resource. |
| <code><a href="#@cdktn/provider-awscc.sagemakerModelPackage.SagemakerModelPackageInferenceSpecificationContainersModelDataSourceOutputReference.Initializer.parameter.terraformAttribute">terraformAttribute</a></code> | <code>*string</code> | The attribute on the parent resource this class is referencing. |

---

##### `terraformResource`<sup>Required</sup> <a name="terraformResource" id="@cdktn/provider-awscc.sagemakerModelPackage.SagemakerModelPackageInferenceSpecificationContainersModelDataSourceOutputReference.Initializer.parameter.terraformResource"></a>

- *Type:* github.com/open-constructs/cdk-terrain-go/cdktn.IInterpolatingParent

The parent resource.

---

##### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-awscc.sagemakerModelPackage.SagemakerModelPackageInferenceSpecificationContainersModelDataSourceOutputReference.Initializer.parameter.terraformAttribute"></a>

- *Type:* *string

The attribute on the parent resource this class is referencing.

---

#### Methods <a name="Methods" id="Methods"></a>

| **Name** | **Description** |
| --- | --- |
| <code><a href="#@cdktn/provider-awscc.sagemakerModelPackage.SagemakerModelPackageInferenceSpecificationContainersModelDataSourceOutputReference.computeFqn">ComputeFqn</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.sagemakerModelPackage.SagemakerModelPackageInferenceSpecificationContainersModelDataSourceOutputReference.getAnyMapAttribute">GetAnyMapAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.sagemakerModelPackage.SagemakerModelPackageInferenceSpecificationContainersModelDataSourceOutputReference.getBooleanAttribute">GetBooleanAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.sagemakerModelPackage.SagemakerModelPackageInferenceSpecificationContainersModelDataSourceOutputReference.getBooleanMapAttribute">GetBooleanMapAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.sagemakerModelPackage.SagemakerModelPackageInferenceSpecificationContainersModelDataSourceOutputReference.getListAttribute">GetListAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.sagemakerModelPackage.SagemakerModelPackageInferenceSpecificationContainersModelDataSourceOutputReference.getNumberAttribute">GetNumberAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.sagemakerModelPackage.SagemakerModelPackageInferenceSpecificationContainersModelDataSourceOutputReference.getNumberListAttribute">GetNumberListAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.sagemakerModelPackage.SagemakerModelPackageInferenceSpecificationContainersModelDataSourceOutputReference.getNumberMapAttribute">GetNumberMapAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.sagemakerModelPackage.SagemakerModelPackageInferenceSpecificationContainersModelDataSourceOutputReference.getStringAttribute">GetStringAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.sagemakerModelPackage.SagemakerModelPackageInferenceSpecificationContainersModelDataSourceOutputReference.getStringMapAttribute">GetStringMapAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.sagemakerModelPackage.SagemakerModelPackageInferenceSpecificationContainersModelDataSourceOutputReference.interpolationForAttribute">InterpolationForAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.sagemakerModelPackage.SagemakerModelPackageInferenceSpecificationContainersModelDataSourceOutputReference.resolve">Resolve</a></code> | Produce the Token's value at resolution time. |
| <code><a href="#@cdktn/provider-awscc.sagemakerModelPackage.SagemakerModelPackageInferenceSpecificationContainersModelDataSourceOutputReference.toString">ToString</a></code> | Return a string representation of this resolvable object. |
| <code><a href="#@cdktn/provider-awscc.sagemakerModelPackage.SagemakerModelPackageInferenceSpecificationContainersModelDataSourceOutputReference.putS3DataSource">PutS3DataSource</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.sagemakerModelPackage.SagemakerModelPackageInferenceSpecificationContainersModelDataSourceOutputReference.resetS3DataSource">ResetS3DataSource</a></code> | *No description.* |

---

##### `ComputeFqn` <a name="ComputeFqn" id="@cdktn/provider-awscc.sagemakerModelPackage.SagemakerModelPackageInferenceSpecificationContainersModelDataSourceOutputReference.computeFqn"></a>

```go
func ComputeFqn() *string
```

##### `GetAnyMapAttribute` <a name="GetAnyMapAttribute" id="@cdktn/provider-awscc.sagemakerModelPackage.SagemakerModelPackageInferenceSpecificationContainersModelDataSourceOutputReference.getAnyMapAttribute"></a>

```go
func GetAnyMapAttribute(terraformAttribute *string) *map[string]interface{}
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-awscc.sagemakerModelPackage.SagemakerModelPackageInferenceSpecificationContainersModelDataSourceOutputReference.getAnyMapAttribute.parameter.terraformAttribute"></a>

- *Type:* *string

---

##### `GetBooleanAttribute` <a name="GetBooleanAttribute" id="@cdktn/provider-awscc.sagemakerModelPackage.SagemakerModelPackageInferenceSpecificationContainersModelDataSourceOutputReference.getBooleanAttribute"></a>

```go
func GetBooleanAttribute(terraformAttribute *string) IResolvable
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-awscc.sagemakerModelPackage.SagemakerModelPackageInferenceSpecificationContainersModelDataSourceOutputReference.getBooleanAttribute.parameter.terraformAttribute"></a>

- *Type:* *string

---

##### `GetBooleanMapAttribute` <a name="GetBooleanMapAttribute" id="@cdktn/provider-awscc.sagemakerModelPackage.SagemakerModelPackageInferenceSpecificationContainersModelDataSourceOutputReference.getBooleanMapAttribute"></a>

```go
func GetBooleanMapAttribute(terraformAttribute *string) *map[string]*bool
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-awscc.sagemakerModelPackage.SagemakerModelPackageInferenceSpecificationContainersModelDataSourceOutputReference.getBooleanMapAttribute.parameter.terraformAttribute"></a>

- *Type:* *string

---

##### `GetListAttribute` <a name="GetListAttribute" id="@cdktn/provider-awscc.sagemakerModelPackage.SagemakerModelPackageInferenceSpecificationContainersModelDataSourceOutputReference.getListAttribute"></a>

```go
func GetListAttribute(terraformAttribute *string) *[]*string
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-awscc.sagemakerModelPackage.SagemakerModelPackageInferenceSpecificationContainersModelDataSourceOutputReference.getListAttribute.parameter.terraformAttribute"></a>

- *Type:* *string

---

##### `GetNumberAttribute` <a name="GetNumberAttribute" id="@cdktn/provider-awscc.sagemakerModelPackage.SagemakerModelPackageInferenceSpecificationContainersModelDataSourceOutputReference.getNumberAttribute"></a>

```go
func GetNumberAttribute(terraformAttribute *string) *f64
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-awscc.sagemakerModelPackage.SagemakerModelPackageInferenceSpecificationContainersModelDataSourceOutputReference.getNumberAttribute.parameter.terraformAttribute"></a>

- *Type:* *string

---

##### `GetNumberListAttribute` <a name="GetNumberListAttribute" id="@cdktn/provider-awscc.sagemakerModelPackage.SagemakerModelPackageInferenceSpecificationContainersModelDataSourceOutputReference.getNumberListAttribute"></a>

```go
func GetNumberListAttribute(terraformAttribute *string) *[]*f64
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-awscc.sagemakerModelPackage.SagemakerModelPackageInferenceSpecificationContainersModelDataSourceOutputReference.getNumberListAttribute.parameter.terraformAttribute"></a>

- *Type:* *string

---

##### `GetNumberMapAttribute` <a name="GetNumberMapAttribute" id="@cdktn/provider-awscc.sagemakerModelPackage.SagemakerModelPackageInferenceSpecificationContainersModelDataSourceOutputReference.getNumberMapAttribute"></a>

```go
func GetNumberMapAttribute(terraformAttribute *string) *map[string]*f64
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-awscc.sagemakerModelPackage.SagemakerModelPackageInferenceSpecificationContainersModelDataSourceOutputReference.getNumberMapAttribute.parameter.terraformAttribute"></a>

- *Type:* *string

---

##### `GetStringAttribute` <a name="GetStringAttribute" id="@cdktn/provider-awscc.sagemakerModelPackage.SagemakerModelPackageInferenceSpecificationContainersModelDataSourceOutputReference.getStringAttribute"></a>

```go
func GetStringAttribute(terraformAttribute *string) *string
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-awscc.sagemakerModelPackage.SagemakerModelPackageInferenceSpecificationContainersModelDataSourceOutputReference.getStringAttribute.parameter.terraformAttribute"></a>

- *Type:* *string

---

##### `GetStringMapAttribute` <a name="GetStringMapAttribute" id="@cdktn/provider-awscc.sagemakerModelPackage.SagemakerModelPackageInferenceSpecificationContainersModelDataSourceOutputReference.getStringMapAttribute"></a>

```go
func GetStringMapAttribute(terraformAttribute *string) *map[string]*string
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-awscc.sagemakerModelPackage.SagemakerModelPackageInferenceSpecificationContainersModelDataSourceOutputReference.getStringMapAttribute.parameter.terraformAttribute"></a>

- *Type:* *string

---

##### `InterpolationForAttribute` <a name="InterpolationForAttribute" id="@cdktn/provider-awscc.sagemakerModelPackage.SagemakerModelPackageInferenceSpecificationContainersModelDataSourceOutputReference.interpolationForAttribute"></a>

```go
func InterpolationForAttribute(property *string) IResolvable
```

###### `property`<sup>Required</sup> <a name="property" id="@cdktn/provider-awscc.sagemakerModelPackage.SagemakerModelPackageInferenceSpecificationContainersModelDataSourceOutputReference.interpolationForAttribute.parameter.property"></a>

- *Type:* *string

---

##### `Resolve` <a name="Resolve" id="@cdktn/provider-awscc.sagemakerModelPackage.SagemakerModelPackageInferenceSpecificationContainersModelDataSourceOutputReference.resolve"></a>

```go
func Resolve(_context IResolveContext) interface{}
```

Produce the Token's value at resolution time.

###### `_context`<sup>Required</sup> <a name="_context" id="@cdktn/provider-awscc.sagemakerModelPackage.SagemakerModelPackageInferenceSpecificationContainersModelDataSourceOutputReference.resolve.parameter._context"></a>

- *Type:* github.com/open-constructs/cdk-terrain-go/cdktn.IResolveContext

---

##### `ToString` <a name="ToString" id="@cdktn/provider-awscc.sagemakerModelPackage.SagemakerModelPackageInferenceSpecificationContainersModelDataSourceOutputReference.toString"></a>

```go
func ToString() *string
```

Return a string representation of this resolvable object.

Returns a reversible string representation.

##### `PutS3DataSource` <a name="PutS3DataSource" id="@cdktn/provider-awscc.sagemakerModelPackage.SagemakerModelPackageInferenceSpecificationContainersModelDataSourceOutputReference.putS3DataSource"></a>

```go
func PutS3DataSource(value SagemakerModelPackageInferenceSpecificationContainersModelDataSourceS3DataSource)
```

###### `value`<sup>Required</sup> <a name="value" id="@cdktn/provider-awscc.sagemakerModelPackage.SagemakerModelPackageInferenceSpecificationContainersModelDataSourceOutputReference.putS3DataSource.parameter.value"></a>

- *Type:* <a href="#@cdktn/provider-awscc.sagemakerModelPackage.SagemakerModelPackageInferenceSpecificationContainersModelDataSourceS3DataSource">SagemakerModelPackageInferenceSpecificationContainersModelDataSourceS3DataSource</a>

---

##### `ResetS3DataSource` <a name="ResetS3DataSource" id="@cdktn/provider-awscc.sagemakerModelPackage.SagemakerModelPackageInferenceSpecificationContainersModelDataSourceOutputReference.resetS3DataSource"></a>

```go
func ResetS3DataSource()
```


#### Properties <a name="Properties" id="Properties"></a>

| **Name** | **Type** | **Description** |
| --- | --- | --- |
| <code><a href="#@cdktn/provider-awscc.sagemakerModelPackage.SagemakerModelPackageInferenceSpecificationContainersModelDataSourceOutputReference.property.creationStack">CreationStack</a></code> | <code>*[]*string</code> | The creation stack of this resolvable which will be appended to errors thrown during resolution. |
| <code><a href="#@cdktn/provider-awscc.sagemakerModelPackage.SagemakerModelPackageInferenceSpecificationContainersModelDataSourceOutputReference.property.fqn">Fqn</a></code> | <code>*string</code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.sagemakerModelPackage.SagemakerModelPackageInferenceSpecificationContainersModelDataSourceOutputReference.property.s3DataSource">S3DataSource</a></code> | <code><a href="#@cdktn/provider-awscc.sagemakerModelPackage.SagemakerModelPackageInferenceSpecificationContainersModelDataSourceS3DataSourceOutputReference">SagemakerModelPackageInferenceSpecificationContainersModelDataSourceS3DataSourceOutputReference</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.sagemakerModelPackage.SagemakerModelPackageInferenceSpecificationContainersModelDataSourceOutputReference.property.s3DataSourceInput">S3DataSourceInput</a></code> | <code>interface{}</code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.sagemakerModelPackage.SagemakerModelPackageInferenceSpecificationContainersModelDataSourceOutputReference.property.internalValue">InternalValue</a></code> | <code>interface{}</code> | *No description.* |

---

##### `CreationStack`<sup>Required</sup> <a name="CreationStack" id="@cdktn/provider-awscc.sagemakerModelPackage.SagemakerModelPackageInferenceSpecificationContainersModelDataSourceOutputReference.property.creationStack"></a>

```go
func CreationStack() *[]*string
```

- *Type:* *[]*string

The creation stack of this resolvable which will be appended to errors thrown during resolution.

If this returns an empty array the stack will not be attached.

---

##### `Fqn`<sup>Required</sup> <a name="Fqn" id="@cdktn/provider-awscc.sagemakerModelPackage.SagemakerModelPackageInferenceSpecificationContainersModelDataSourceOutputReference.property.fqn"></a>

```go
func Fqn() *string
```

- *Type:* *string

---

##### `S3DataSource`<sup>Required</sup> <a name="S3DataSource" id="@cdktn/provider-awscc.sagemakerModelPackage.SagemakerModelPackageInferenceSpecificationContainersModelDataSourceOutputReference.property.s3DataSource"></a>

```go
func S3DataSource() SagemakerModelPackageInferenceSpecificationContainersModelDataSourceS3DataSourceOutputReference
```

- *Type:* <a href="#@cdktn/provider-awscc.sagemakerModelPackage.SagemakerModelPackageInferenceSpecificationContainersModelDataSourceS3DataSourceOutputReference">SagemakerModelPackageInferenceSpecificationContainersModelDataSourceS3DataSourceOutputReference</a>

---

##### `S3DataSourceInput`<sup>Optional</sup> <a name="S3DataSourceInput" id="@cdktn/provider-awscc.sagemakerModelPackage.SagemakerModelPackageInferenceSpecificationContainersModelDataSourceOutputReference.property.s3DataSourceInput"></a>

```go
func S3DataSourceInput() interface{}
```

- *Type:* interface{}

---

##### `InternalValue`<sup>Optional</sup> <a name="InternalValue" id="@cdktn/provider-awscc.sagemakerModelPackage.SagemakerModelPackageInferenceSpecificationContainersModelDataSourceOutputReference.property.internalValue"></a>

```go
func InternalValue() interface{}
```

- *Type:* interface{}

---


### SagemakerModelPackageInferenceSpecificationContainersModelDataSourceS3DataSourceModelAccessConfigOutputReference <a name="SagemakerModelPackageInferenceSpecificationContainersModelDataSourceS3DataSourceModelAccessConfigOutputReference" id="@cdktn/provider-awscc.sagemakerModelPackage.SagemakerModelPackageInferenceSpecificationContainersModelDataSourceS3DataSourceModelAccessConfigOutputReference"></a>

#### Initializers <a name="Initializers" id="@cdktn/provider-awscc.sagemakerModelPackage.SagemakerModelPackageInferenceSpecificationContainersModelDataSourceS3DataSourceModelAccessConfigOutputReference.Initializer"></a>

```go
import "github.com/cdktn-io/cdktn-provider-awscc-go/sagemaker/v3/sagemakermodelpackage"

sagemakermodelpackage.NewSagemakerModelPackageInferenceSpecificationContainersModelDataSourceS3DataSourceModelAccessConfigOutputReference(terraformResource IInterpolatingParent, terraformAttribute *string) SagemakerModelPackageInferenceSpecificationContainersModelDataSourceS3DataSourceModelAccessConfigOutputReference
```

| **Name** | **Type** | **Description** |
| --- | --- | --- |
| <code><a href="#@cdktn/provider-awscc.sagemakerModelPackage.SagemakerModelPackageInferenceSpecificationContainersModelDataSourceS3DataSourceModelAccessConfigOutputReference.Initializer.parameter.terraformResource">terraformResource</a></code> | <code>github.com/open-constructs/cdk-terrain-go/cdktn.IInterpolatingParent</code> | The parent resource. |
| <code><a href="#@cdktn/provider-awscc.sagemakerModelPackage.SagemakerModelPackageInferenceSpecificationContainersModelDataSourceS3DataSourceModelAccessConfigOutputReference.Initializer.parameter.terraformAttribute">terraformAttribute</a></code> | <code>*string</code> | The attribute on the parent resource this class is referencing. |

---

##### `terraformResource`<sup>Required</sup> <a name="terraformResource" id="@cdktn/provider-awscc.sagemakerModelPackage.SagemakerModelPackageInferenceSpecificationContainersModelDataSourceS3DataSourceModelAccessConfigOutputReference.Initializer.parameter.terraformResource"></a>

- *Type:* github.com/open-constructs/cdk-terrain-go/cdktn.IInterpolatingParent

The parent resource.

---

##### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-awscc.sagemakerModelPackage.SagemakerModelPackageInferenceSpecificationContainersModelDataSourceS3DataSourceModelAccessConfigOutputReference.Initializer.parameter.terraformAttribute"></a>

- *Type:* *string

The attribute on the parent resource this class is referencing.

---

#### Methods <a name="Methods" id="Methods"></a>

| **Name** | **Description** |
| --- | --- |
| <code><a href="#@cdktn/provider-awscc.sagemakerModelPackage.SagemakerModelPackageInferenceSpecificationContainersModelDataSourceS3DataSourceModelAccessConfigOutputReference.computeFqn">ComputeFqn</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.sagemakerModelPackage.SagemakerModelPackageInferenceSpecificationContainersModelDataSourceS3DataSourceModelAccessConfigOutputReference.getAnyMapAttribute">GetAnyMapAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.sagemakerModelPackage.SagemakerModelPackageInferenceSpecificationContainersModelDataSourceS3DataSourceModelAccessConfigOutputReference.getBooleanAttribute">GetBooleanAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.sagemakerModelPackage.SagemakerModelPackageInferenceSpecificationContainersModelDataSourceS3DataSourceModelAccessConfigOutputReference.getBooleanMapAttribute">GetBooleanMapAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.sagemakerModelPackage.SagemakerModelPackageInferenceSpecificationContainersModelDataSourceS3DataSourceModelAccessConfigOutputReference.getListAttribute">GetListAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.sagemakerModelPackage.SagemakerModelPackageInferenceSpecificationContainersModelDataSourceS3DataSourceModelAccessConfigOutputReference.getNumberAttribute">GetNumberAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.sagemakerModelPackage.SagemakerModelPackageInferenceSpecificationContainersModelDataSourceS3DataSourceModelAccessConfigOutputReference.getNumberListAttribute">GetNumberListAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.sagemakerModelPackage.SagemakerModelPackageInferenceSpecificationContainersModelDataSourceS3DataSourceModelAccessConfigOutputReference.getNumberMapAttribute">GetNumberMapAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.sagemakerModelPackage.SagemakerModelPackageInferenceSpecificationContainersModelDataSourceS3DataSourceModelAccessConfigOutputReference.getStringAttribute">GetStringAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.sagemakerModelPackage.SagemakerModelPackageInferenceSpecificationContainersModelDataSourceS3DataSourceModelAccessConfigOutputReference.getStringMapAttribute">GetStringMapAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.sagemakerModelPackage.SagemakerModelPackageInferenceSpecificationContainersModelDataSourceS3DataSourceModelAccessConfigOutputReference.interpolationForAttribute">InterpolationForAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.sagemakerModelPackage.SagemakerModelPackageInferenceSpecificationContainersModelDataSourceS3DataSourceModelAccessConfigOutputReference.resolve">Resolve</a></code> | Produce the Token's value at resolution time. |
| <code><a href="#@cdktn/provider-awscc.sagemakerModelPackage.SagemakerModelPackageInferenceSpecificationContainersModelDataSourceS3DataSourceModelAccessConfigOutputReference.toString">ToString</a></code> | Return a string representation of this resolvable object. |
| <code><a href="#@cdktn/provider-awscc.sagemakerModelPackage.SagemakerModelPackageInferenceSpecificationContainersModelDataSourceS3DataSourceModelAccessConfigOutputReference.resetAcceptEula">ResetAcceptEula</a></code> | *No description.* |

---

##### `ComputeFqn` <a name="ComputeFqn" id="@cdktn/provider-awscc.sagemakerModelPackage.SagemakerModelPackageInferenceSpecificationContainersModelDataSourceS3DataSourceModelAccessConfigOutputReference.computeFqn"></a>

```go
func ComputeFqn() *string
```

##### `GetAnyMapAttribute` <a name="GetAnyMapAttribute" id="@cdktn/provider-awscc.sagemakerModelPackage.SagemakerModelPackageInferenceSpecificationContainersModelDataSourceS3DataSourceModelAccessConfigOutputReference.getAnyMapAttribute"></a>

```go
func GetAnyMapAttribute(terraformAttribute *string) *map[string]interface{}
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-awscc.sagemakerModelPackage.SagemakerModelPackageInferenceSpecificationContainersModelDataSourceS3DataSourceModelAccessConfigOutputReference.getAnyMapAttribute.parameter.terraformAttribute"></a>

- *Type:* *string

---

##### `GetBooleanAttribute` <a name="GetBooleanAttribute" id="@cdktn/provider-awscc.sagemakerModelPackage.SagemakerModelPackageInferenceSpecificationContainersModelDataSourceS3DataSourceModelAccessConfigOutputReference.getBooleanAttribute"></a>

```go
func GetBooleanAttribute(terraformAttribute *string) IResolvable
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-awscc.sagemakerModelPackage.SagemakerModelPackageInferenceSpecificationContainersModelDataSourceS3DataSourceModelAccessConfigOutputReference.getBooleanAttribute.parameter.terraformAttribute"></a>

- *Type:* *string

---

##### `GetBooleanMapAttribute` <a name="GetBooleanMapAttribute" id="@cdktn/provider-awscc.sagemakerModelPackage.SagemakerModelPackageInferenceSpecificationContainersModelDataSourceS3DataSourceModelAccessConfigOutputReference.getBooleanMapAttribute"></a>

```go
func GetBooleanMapAttribute(terraformAttribute *string) *map[string]*bool
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-awscc.sagemakerModelPackage.SagemakerModelPackageInferenceSpecificationContainersModelDataSourceS3DataSourceModelAccessConfigOutputReference.getBooleanMapAttribute.parameter.terraformAttribute"></a>

- *Type:* *string

---

##### `GetListAttribute` <a name="GetListAttribute" id="@cdktn/provider-awscc.sagemakerModelPackage.SagemakerModelPackageInferenceSpecificationContainersModelDataSourceS3DataSourceModelAccessConfigOutputReference.getListAttribute"></a>

```go
func GetListAttribute(terraformAttribute *string) *[]*string
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-awscc.sagemakerModelPackage.SagemakerModelPackageInferenceSpecificationContainersModelDataSourceS3DataSourceModelAccessConfigOutputReference.getListAttribute.parameter.terraformAttribute"></a>

- *Type:* *string

---

##### `GetNumberAttribute` <a name="GetNumberAttribute" id="@cdktn/provider-awscc.sagemakerModelPackage.SagemakerModelPackageInferenceSpecificationContainersModelDataSourceS3DataSourceModelAccessConfigOutputReference.getNumberAttribute"></a>

```go
func GetNumberAttribute(terraformAttribute *string) *f64
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-awscc.sagemakerModelPackage.SagemakerModelPackageInferenceSpecificationContainersModelDataSourceS3DataSourceModelAccessConfigOutputReference.getNumberAttribute.parameter.terraformAttribute"></a>

- *Type:* *string

---

##### `GetNumberListAttribute` <a name="GetNumberListAttribute" id="@cdktn/provider-awscc.sagemakerModelPackage.SagemakerModelPackageInferenceSpecificationContainersModelDataSourceS3DataSourceModelAccessConfigOutputReference.getNumberListAttribute"></a>

```go
func GetNumberListAttribute(terraformAttribute *string) *[]*f64
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-awscc.sagemakerModelPackage.SagemakerModelPackageInferenceSpecificationContainersModelDataSourceS3DataSourceModelAccessConfigOutputReference.getNumberListAttribute.parameter.terraformAttribute"></a>

- *Type:* *string

---

##### `GetNumberMapAttribute` <a name="GetNumberMapAttribute" id="@cdktn/provider-awscc.sagemakerModelPackage.SagemakerModelPackageInferenceSpecificationContainersModelDataSourceS3DataSourceModelAccessConfigOutputReference.getNumberMapAttribute"></a>

```go
func GetNumberMapAttribute(terraformAttribute *string) *map[string]*f64
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-awscc.sagemakerModelPackage.SagemakerModelPackageInferenceSpecificationContainersModelDataSourceS3DataSourceModelAccessConfigOutputReference.getNumberMapAttribute.parameter.terraformAttribute"></a>

- *Type:* *string

---

##### `GetStringAttribute` <a name="GetStringAttribute" id="@cdktn/provider-awscc.sagemakerModelPackage.SagemakerModelPackageInferenceSpecificationContainersModelDataSourceS3DataSourceModelAccessConfigOutputReference.getStringAttribute"></a>

```go
func GetStringAttribute(terraformAttribute *string) *string
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-awscc.sagemakerModelPackage.SagemakerModelPackageInferenceSpecificationContainersModelDataSourceS3DataSourceModelAccessConfigOutputReference.getStringAttribute.parameter.terraformAttribute"></a>

- *Type:* *string

---

##### `GetStringMapAttribute` <a name="GetStringMapAttribute" id="@cdktn/provider-awscc.sagemakerModelPackage.SagemakerModelPackageInferenceSpecificationContainersModelDataSourceS3DataSourceModelAccessConfigOutputReference.getStringMapAttribute"></a>

```go
func GetStringMapAttribute(terraformAttribute *string) *map[string]*string
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-awscc.sagemakerModelPackage.SagemakerModelPackageInferenceSpecificationContainersModelDataSourceS3DataSourceModelAccessConfigOutputReference.getStringMapAttribute.parameter.terraformAttribute"></a>

- *Type:* *string

---

##### `InterpolationForAttribute` <a name="InterpolationForAttribute" id="@cdktn/provider-awscc.sagemakerModelPackage.SagemakerModelPackageInferenceSpecificationContainersModelDataSourceS3DataSourceModelAccessConfigOutputReference.interpolationForAttribute"></a>

```go
func InterpolationForAttribute(property *string) IResolvable
```

###### `property`<sup>Required</sup> <a name="property" id="@cdktn/provider-awscc.sagemakerModelPackage.SagemakerModelPackageInferenceSpecificationContainersModelDataSourceS3DataSourceModelAccessConfigOutputReference.interpolationForAttribute.parameter.property"></a>

- *Type:* *string

---

##### `Resolve` <a name="Resolve" id="@cdktn/provider-awscc.sagemakerModelPackage.SagemakerModelPackageInferenceSpecificationContainersModelDataSourceS3DataSourceModelAccessConfigOutputReference.resolve"></a>

```go
func Resolve(_context IResolveContext) interface{}
```

Produce the Token's value at resolution time.

###### `_context`<sup>Required</sup> <a name="_context" id="@cdktn/provider-awscc.sagemakerModelPackage.SagemakerModelPackageInferenceSpecificationContainersModelDataSourceS3DataSourceModelAccessConfigOutputReference.resolve.parameter._context"></a>

- *Type:* github.com/open-constructs/cdk-terrain-go/cdktn.IResolveContext

---

##### `ToString` <a name="ToString" id="@cdktn/provider-awscc.sagemakerModelPackage.SagemakerModelPackageInferenceSpecificationContainersModelDataSourceS3DataSourceModelAccessConfigOutputReference.toString"></a>

```go
func ToString() *string
```

Return a string representation of this resolvable object.

Returns a reversible string representation.

##### `ResetAcceptEula` <a name="ResetAcceptEula" id="@cdktn/provider-awscc.sagemakerModelPackage.SagemakerModelPackageInferenceSpecificationContainersModelDataSourceS3DataSourceModelAccessConfigOutputReference.resetAcceptEula"></a>

```go
func ResetAcceptEula()
```


#### Properties <a name="Properties" id="Properties"></a>

| **Name** | **Type** | **Description** |
| --- | --- | --- |
| <code><a href="#@cdktn/provider-awscc.sagemakerModelPackage.SagemakerModelPackageInferenceSpecificationContainersModelDataSourceS3DataSourceModelAccessConfigOutputReference.property.creationStack">CreationStack</a></code> | <code>*[]*string</code> | The creation stack of this resolvable which will be appended to errors thrown during resolution. |
| <code><a href="#@cdktn/provider-awscc.sagemakerModelPackage.SagemakerModelPackageInferenceSpecificationContainersModelDataSourceS3DataSourceModelAccessConfigOutputReference.property.fqn">Fqn</a></code> | <code>*string</code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.sagemakerModelPackage.SagemakerModelPackageInferenceSpecificationContainersModelDataSourceS3DataSourceModelAccessConfigOutputReference.property.acceptEulaInput">AcceptEulaInput</a></code> | <code>interface{}</code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.sagemakerModelPackage.SagemakerModelPackageInferenceSpecificationContainersModelDataSourceS3DataSourceModelAccessConfigOutputReference.property.acceptEula">AcceptEula</a></code> | <code>interface{}</code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.sagemakerModelPackage.SagemakerModelPackageInferenceSpecificationContainersModelDataSourceS3DataSourceModelAccessConfigOutputReference.property.internalValue">InternalValue</a></code> | <code>interface{}</code> | *No description.* |

---

##### `CreationStack`<sup>Required</sup> <a name="CreationStack" id="@cdktn/provider-awscc.sagemakerModelPackage.SagemakerModelPackageInferenceSpecificationContainersModelDataSourceS3DataSourceModelAccessConfigOutputReference.property.creationStack"></a>

```go
func CreationStack() *[]*string
```

- *Type:* *[]*string

The creation stack of this resolvable which will be appended to errors thrown during resolution.

If this returns an empty array the stack will not be attached.

---

##### `Fqn`<sup>Required</sup> <a name="Fqn" id="@cdktn/provider-awscc.sagemakerModelPackage.SagemakerModelPackageInferenceSpecificationContainersModelDataSourceS3DataSourceModelAccessConfigOutputReference.property.fqn"></a>

```go
func Fqn() *string
```

- *Type:* *string

---

##### `AcceptEulaInput`<sup>Optional</sup> <a name="AcceptEulaInput" id="@cdktn/provider-awscc.sagemakerModelPackage.SagemakerModelPackageInferenceSpecificationContainersModelDataSourceS3DataSourceModelAccessConfigOutputReference.property.acceptEulaInput"></a>

```go
func AcceptEulaInput() interface{}
```

- *Type:* interface{}

---

##### `AcceptEula`<sup>Required</sup> <a name="AcceptEula" id="@cdktn/provider-awscc.sagemakerModelPackage.SagemakerModelPackageInferenceSpecificationContainersModelDataSourceS3DataSourceModelAccessConfigOutputReference.property.acceptEula"></a>

```go
func AcceptEula() interface{}
```

- *Type:* interface{}

---

##### `InternalValue`<sup>Optional</sup> <a name="InternalValue" id="@cdktn/provider-awscc.sagemakerModelPackage.SagemakerModelPackageInferenceSpecificationContainersModelDataSourceS3DataSourceModelAccessConfigOutputReference.property.internalValue"></a>

```go
func InternalValue() interface{}
```

- *Type:* interface{}

---


### SagemakerModelPackageInferenceSpecificationContainersModelDataSourceS3DataSourceOutputReference <a name="SagemakerModelPackageInferenceSpecificationContainersModelDataSourceS3DataSourceOutputReference" id="@cdktn/provider-awscc.sagemakerModelPackage.SagemakerModelPackageInferenceSpecificationContainersModelDataSourceS3DataSourceOutputReference"></a>

#### Initializers <a name="Initializers" id="@cdktn/provider-awscc.sagemakerModelPackage.SagemakerModelPackageInferenceSpecificationContainersModelDataSourceS3DataSourceOutputReference.Initializer"></a>

```go
import "github.com/cdktn-io/cdktn-provider-awscc-go/sagemaker/v3/sagemakermodelpackage"

sagemakermodelpackage.NewSagemakerModelPackageInferenceSpecificationContainersModelDataSourceS3DataSourceOutputReference(terraformResource IInterpolatingParent, terraformAttribute *string) SagemakerModelPackageInferenceSpecificationContainersModelDataSourceS3DataSourceOutputReference
```

| **Name** | **Type** | **Description** |
| --- | --- | --- |
| <code><a href="#@cdktn/provider-awscc.sagemakerModelPackage.SagemakerModelPackageInferenceSpecificationContainersModelDataSourceS3DataSourceOutputReference.Initializer.parameter.terraformResource">terraformResource</a></code> | <code>github.com/open-constructs/cdk-terrain-go/cdktn.IInterpolatingParent</code> | The parent resource. |
| <code><a href="#@cdktn/provider-awscc.sagemakerModelPackage.SagemakerModelPackageInferenceSpecificationContainersModelDataSourceS3DataSourceOutputReference.Initializer.parameter.terraformAttribute">terraformAttribute</a></code> | <code>*string</code> | The attribute on the parent resource this class is referencing. |

---

##### `terraformResource`<sup>Required</sup> <a name="terraformResource" id="@cdktn/provider-awscc.sagemakerModelPackage.SagemakerModelPackageInferenceSpecificationContainersModelDataSourceS3DataSourceOutputReference.Initializer.parameter.terraformResource"></a>

- *Type:* github.com/open-constructs/cdk-terrain-go/cdktn.IInterpolatingParent

The parent resource.

---

##### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-awscc.sagemakerModelPackage.SagemakerModelPackageInferenceSpecificationContainersModelDataSourceS3DataSourceOutputReference.Initializer.parameter.terraformAttribute"></a>

- *Type:* *string

The attribute on the parent resource this class is referencing.

---

#### Methods <a name="Methods" id="Methods"></a>

| **Name** | **Description** |
| --- | --- |
| <code><a href="#@cdktn/provider-awscc.sagemakerModelPackage.SagemakerModelPackageInferenceSpecificationContainersModelDataSourceS3DataSourceOutputReference.computeFqn">ComputeFqn</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.sagemakerModelPackage.SagemakerModelPackageInferenceSpecificationContainersModelDataSourceS3DataSourceOutputReference.getAnyMapAttribute">GetAnyMapAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.sagemakerModelPackage.SagemakerModelPackageInferenceSpecificationContainersModelDataSourceS3DataSourceOutputReference.getBooleanAttribute">GetBooleanAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.sagemakerModelPackage.SagemakerModelPackageInferenceSpecificationContainersModelDataSourceS3DataSourceOutputReference.getBooleanMapAttribute">GetBooleanMapAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.sagemakerModelPackage.SagemakerModelPackageInferenceSpecificationContainersModelDataSourceS3DataSourceOutputReference.getListAttribute">GetListAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.sagemakerModelPackage.SagemakerModelPackageInferenceSpecificationContainersModelDataSourceS3DataSourceOutputReference.getNumberAttribute">GetNumberAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.sagemakerModelPackage.SagemakerModelPackageInferenceSpecificationContainersModelDataSourceS3DataSourceOutputReference.getNumberListAttribute">GetNumberListAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.sagemakerModelPackage.SagemakerModelPackageInferenceSpecificationContainersModelDataSourceS3DataSourceOutputReference.getNumberMapAttribute">GetNumberMapAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.sagemakerModelPackage.SagemakerModelPackageInferenceSpecificationContainersModelDataSourceS3DataSourceOutputReference.getStringAttribute">GetStringAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.sagemakerModelPackage.SagemakerModelPackageInferenceSpecificationContainersModelDataSourceS3DataSourceOutputReference.getStringMapAttribute">GetStringMapAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.sagemakerModelPackage.SagemakerModelPackageInferenceSpecificationContainersModelDataSourceS3DataSourceOutputReference.interpolationForAttribute">InterpolationForAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.sagemakerModelPackage.SagemakerModelPackageInferenceSpecificationContainersModelDataSourceS3DataSourceOutputReference.resolve">Resolve</a></code> | Produce the Token's value at resolution time. |
| <code><a href="#@cdktn/provider-awscc.sagemakerModelPackage.SagemakerModelPackageInferenceSpecificationContainersModelDataSourceS3DataSourceOutputReference.toString">ToString</a></code> | Return a string representation of this resolvable object. |
| <code><a href="#@cdktn/provider-awscc.sagemakerModelPackage.SagemakerModelPackageInferenceSpecificationContainersModelDataSourceS3DataSourceOutputReference.putModelAccessConfig">PutModelAccessConfig</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.sagemakerModelPackage.SagemakerModelPackageInferenceSpecificationContainersModelDataSourceS3DataSourceOutputReference.resetCompressionType">ResetCompressionType</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.sagemakerModelPackage.SagemakerModelPackageInferenceSpecificationContainersModelDataSourceS3DataSourceOutputReference.resetModelAccessConfig">ResetModelAccessConfig</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.sagemakerModelPackage.SagemakerModelPackageInferenceSpecificationContainersModelDataSourceS3DataSourceOutputReference.resetS3DataType">ResetS3DataType</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.sagemakerModelPackage.SagemakerModelPackageInferenceSpecificationContainersModelDataSourceS3DataSourceOutputReference.resetS3Uri">ResetS3Uri</a></code> | *No description.* |

---

##### `ComputeFqn` <a name="ComputeFqn" id="@cdktn/provider-awscc.sagemakerModelPackage.SagemakerModelPackageInferenceSpecificationContainersModelDataSourceS3DataSourceOutputReference.computeFqn"></a>

```go
func ComputeFqn() *string
```

##### `GetAnyMapAttribute` <a name="GetAnyMapAttribute" id="@cdktn/provider-awscc.sagemakerModelPackage.SagemakerModelPackageInferenceSpecificationContainersModelDataSourceS3DataSourceOutputReference.getAnyMapAttribute"></a>

```go
func GetAnyMapAttribute(terraformAttribute *string) *map[string]interface{}
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-awscc.sagemakerModelPackage.SagemakerModelPackageInferenceSpecificationContainersModelDataSourceS3DataSourceOutputReference.getAnyMapAttribute.parameter.terraformAttribute"></a>

- *Type:* *string

---

##### `GetBooleanAttribute` <a name="GetBooleanAttribute" id="@cdktn/provider-awscc.sagemakerModelPackage.SagemakerModelPackageInferenceSpecificationContainersModelDataSourceS3DataSourceOutputReference.getBooleanAttribute"></a>

```go
func GetBooleanAttribute(terraformAttribute *string) IResolvable
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-awscc.sagemakerModelPackage.SagemakerModelPackageInferenceSpecificationContainersModelDataSourceS3DataSourceOutputReference.getBooleanAttribute.parameter.terraformAttribute"></a>

- *Type:* *string

---

##### `GetBooleanMapAttribute` <a name="GetBooleanMapAttribute" id="@cdktn/provider-awscc.sagemakerModelPackage.SagemakerModelPackageInferenceSpecificationContainersModelDataSourceS3DataSourceOutputReference.getBooleanMapAttribute"></a>

```go
func GetBooleanMapAttribute(terraformAttribute *string) *map[string]*bool
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-awscc.sagemakerModelPackage.SagemakerModelPackageInferenceSpecificationContainersModelDataSourceS3DataSourceOutputReference.getBooleanMapAttribute.parameter.terraformAttribute"></a>

- *Type:* *string

---

##### `GetListAttribute` <a name="GetListAttribute" id="@cdktn/provider-awscc.sagemakerModelPackage.SagemakerModelPackageInferenceSpecificationContainersModelDataSourceS3DataSourceOutputReference.getListAttribute"></a>

```go
func GetListAttribute(terraformAttribute *string) *[]*string
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-awscc.sagemakerModelPackage.SagemakerModelPackageInferenceSpecificationContainersModelDataSourceS3DataSourceOutputReference.getListAttribute.parameter.terraformAttribute"></a>

- *Type:* *string

---

##### `GetNumberAttribute` <a name="GetNumberAttribute" id="@cdktn/provider-awscc.sagemakerModelPackage.SagemakerModelPackageInferenceSpecificationContainersModelDataSourceS3DataSourceOutputReference.getNumberAttribute"></a>

```go
func GetNumberAttribute(terraformAttribute *string) *f64
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-awscc.sagemakerModelPackage.SagemakerModelPackageInferenceSpecificationContainersModelDataSourceS3DataSourceOutputReference.getNumberAttribute.parameter.terraformAttribute"></a>

- *Type:* *string

---

##### `GetNumberListAttribute` <a name="GetNumberListAttribute" id="@cdktn/provider-awscc.sagemakerModelPackage.SagemakerModelPackageInferenceSpecificationContainersModelDataSourceS3DataSourceOutputReference.getNumberListAttribute"></a>

```go
func GetNumberListAttribute(terraformAttribute *string) *[]*f64
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-awscc.sagemakerModelPackage.SagemakerModelPackageInferenceSpecificationContainersModelDataSourceS3DataSourceOutputReference.getNumberListAttribute.parameter.terraformAttribute"></a>

- *Type:* *string

---

##### `GetNumberMapAttribute` <a name="GetNumberMapAttribute" id="@cdktn/provider-awscc.sagemakerModelPackage.SagemakerModelPackageInferenceSpecificationContainersModelDataSourceS3DataSourceOutputReference.getNumberMapAttribute"></a>

```go
func GetNumberMapAttribute(terraformAttribute *string) *map[string]*f64
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-awscc.sagemakerModelPackage.SagemakerModelPackageInferenceSpecificationContainersModelDataSourceS3DataSourceOutputReference.getNumberMapAttribute.parameter.terraformAttribute"></a>

- *Type:* *string

---

##### `GetStringAttribute` <a name="GetStringAttribute" id="@cdktn/provider-awscc.sagemakerModelPackage.SagemakerModelPackageInferenceSpecificationContainersModelDataSourceS3DataSourceOutputReference.getStringAttribute"></a>

```go
func GetStringAttribute(terraformAttribute *string) *string
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-awscc.sagemakerModelPackage.SagemakerModelPackageInferenceSpecificationContainersModelDataSourceS3DataSourceOutputReference.getStringAttribute.parameter.terraformAttribute"></a>

- *Type:* *string

---

##### `GetStringMapAttribute` <a name="GetStringMapAttribute" id="@cdktn/provider-awscc.sagemakerModelPackage.SagemakerModelPackageInferenceSpecificationContainersModelDataSourceS3DataSourceOutputReference.getStringMapAttribute"></a>

```go
func GetStringMapAttribute(terraformAttribute *string) *map[string]*string
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-awscc.sagemakerModelPackage.SagemakerModelPackageInferenceSpecificationContainersModelDataSourceS3DataSourceOutputReference.getStringMapAttribute.parameter.terraformAttribute"></a>

- *Type:* *string

---

##### `InterpolationForAttribute` <a name="InterpolationForAttribute" id="@cdktn/provider-awscc.sagemakerModelPackage.SagemakerModelPackageInferenceSpecificationContainersModelDataSourceS3DataSourceOutputReference.interpolationForAttribute"></a>

```go
func InterpolationForAttribute(property *string) IResolvable
```

###### `property`<sup>Required</sup> <a name="property" id="@cdktn/provider-awscc.sagemakerModelPackage.SagemakerModelPackageInferenceSpecificationContainersModelDataSourceS3DataSourceOutputReference.interpolationForAttribute.parameter.property"></a>

- *Type:* *string

---

##### `Resolve` <a name="Resolve" id="@cdktn/provider-awscc.sagemakerModelPackage.SagemakerModelPackageInferenceSpecificationContainersModelDataSourceS3DataSourceOutputReference.resolve"></a>

```go
func Resolve(_context IResolveContext) interface{}
```

Produce the Token's value at resolution time.

###### `_context`<sup>Required</sup> <a name="_context" id="@cdktn/provider-awscc.sagemakerModelPackage.SagemakerModelPackageInferenceSpecificationContainersModelDataSourceS3DataSourceOutputReference.resolve.parameter._context"></a>

- *Type:* github.com/open-constructs/cdk-terrain-go/cdktn.IResolveContext

---

##### `ToString` <a name="ToString" id="@cdktn/provider-awscc.sagemakerModelPackage.SagemakerModelPackageInferenceSpecificationContainersModelDataSourceS3DataSourceOutputReference.toString"></a>

```go
func ToString() *string
```

Return a string representation of this resolvable object.

Returns a reversible string representation.

##### `PutModelAccessConfig` <a name="PutModelAccessConfig" id="@cdktn/provider-awscc.sagemakerModelPackage.SagemakerModelPackageInferenceSpecificationContainersModelDataSourceS3DataSourceOutputReference.putModelAccessConfig"></a>

```go
func PutModelAccessConfig(value SagemakerModelPackageInferenceSpecificationContainersModelDataSourceS3DataSourceModelAccessConfig)
```

###### `value`<sup>Required</sup> <a name="value" id="@cdktn/provider-awscc.sagemakerModelPackage.SagemakerModelPackageInferenceSpecificationContainersModelDataSourceS3DataSourceOutputReference.putModelAccessConfig.parameter.value"></a>

- *Type:* <a href="#@cdktn/provider-awscc.sagemakerModelPackage.SagemakerModelPackageInferenceSpecificationContainersModelDataSourceS3DataSourceModelAccessConfig">SagemakerModelPackageInferenceSpecificationContainersModelDataSourceS3DataSourceModelAccessConfig</a>

---

##### `ResetCompressionType` <a name="ResetCompressionType" id="@cdktn/provider-awscc.sagemakerModelPackage.SagemakerModelPackageInferenceSpecificationContainersModelDataSourceS3DataSourceOutputReference.resetCompressionType"></a>

```go
func ResetCompressionType()
```

##### `ResetModelAccessConfig` <a name="ResetModelAccessConfig" id="@cdktn/provider-awscc.sagemakerModelPackage.SagemakerModelPackageInferenceSpecificationContainersModelDataSourceS3DataSourceOutputReference.resetModelAccessConfig"></a>

```go
func ResetModelAccessConfig()
```

##### `ResetS3DataType` <a name="ResetS3DataType" id="@cdktn/provider-awscc.sagemakerModelPackage.SagemakerModelPackageInferenceSpecificationContainersModelDataSourceS3DataSourceOutputReference.resetS3DataType"></a>

```go
func ResetS3DataType()
```

##### `ResetS3Uri` <a name="ResetS3Uri" id="@cdktn/provider-awscc.sagemakerModelPackage.SagemakerModelPackageInferenceSpecificationContainersModelDataSourceS3DataSourceOutputReference.resetS3Uri"></a>

```go
func ResetS3Uri()
```


#### Properties <a name="Properties" id="Properties"></a>

| **Name** | **Type** | **Description** |
| --- | --- | --- |
| <code><a href="#@cdktn/provider-awscc.sagemakerModelPackage.SagemakerModelPackageInferenceSpecificationContainersModelDataSourceS3DataSourceOutputReference.property.creationStack">CreationStack</a></code> | <code>*[]*string</code> | The creation stack of this resolvable which will be appended to errors thrown during resolution. |
| <code><a href="#@cdktn/provider-awscc.sagemakerModelPackage.SagemakerModelPackageInferenceSpecificationContainersModelDataSourceS3DataSourceOutputReference.property.fqn">Fqn</a></code> | <code>*string</code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.sagemakerModelPackage.SagemakerModelPackageInferenceSpecificationContainersModelDataSourceS3DataSourceOutputReference.property.modelAccessConfig">ModelAccessConfig</a></code> | <code><a href="#@cdktn/provider-awscc.sagemakerModelPackage.SagemakerModelPackageInferenceSpecificationContainersModelDataSourceS3DataSourceModelAccessConfigOutputReference">SagemakerModelPackageInferenceSpecificationContainersModelDataSourceS3DataSourceModelAccessConfigOutputReference</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.sagemakerModelPackage.SagemakerModelPackageInferenceSpecificationContainersModelDataSourceS3DataSourceOutputReference.property.compressionTypeInput">CompressionTypeInput</a></code> | <code>*string</code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.sagemakerModelPackage.SagemakerModelPackageInferenceSpecificationContainersModelDataSourceS3DataSourceOutputReference.property.modelAccessConfigInput">ModelAccessConfigInput</a></code> | <code>interface{}</code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.sagemakerModelPackage.SagemakerModelPackageInferenceSpecificationContainersModelDataSourceS3DataSourceOutputReference.property.s3DataTypeInput">S3DataTypeInput</a></code> | <code>*string</code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.sagemakerModelPackage.SagemakerModelPackageInferenceSpecificationContainersModelDataSourceS3DataSourceOutputReference.property.s3UriInput">S3UriInput</a></code> | <code>*string</code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.sagemakerModelPackage.SagemakerModelPackageInferenceSpecificationContainersModelDataSourceS3DataSourceOutputReference.property.compressionType">CompressionType</a></code> | <code>*string</code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.sagemakerModelPackage.SagemakerModelPackageInferenceSpecificationContainersModelDataSourceS3DataSourceOutputReference.property.s3DataType">S3DataType</a></code> | <code>*string</code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.sagemakerModelPackage.SagemakerModelPackageInferenceSpecificationContainersModelDataSourceS3DataSourceOutputReference.property.s3Uri">S3Uri</a></code> | <code>*string</code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.sagemakerModelPackage.SagemakerModelPackageInferenceSpecificationContainersModelDataSourceS3DataSourceOutputReference.property.internalValue">InternalValue</a></code> | <code>interface{}</code> | *No description.* |

---

##### `CreationStack`<sup>Required</sup> <a name="CreationStack" id="@cdktn/provider-awscc.sagemakerModelPackage.SagemakerModelPackageInferenceSpecificationContainersModelDataSourceS3DataSourceOutputReference.property.creationStack"></a>

```go
func CreationStack() *[]*string
```

- *Type:* *[]*string

The creation stack of this resolvable which will be appended to errors thrown during resolution.

If this returns an empty array the stack will not be attached.

---

##### `Fqn`<sup>Required</sup> <a name="Fqn" id="@cdktn/provider-awscc.sagemakerModelPackage.SagemakerModelPackageInferenceSpecificationContainersModelDataSourceS3DataSourceOutputReference.property.fqn"></a>

```go
func Fqn() *string
```

- *Type:* *string

---

##### `ModelAccessConfig`<sup>Required</sup> <a name="ModelAccessConfig" id="@cdktn/provider-awscc.sagemakerModelPackage.SagemakerModelPackageInferenceSpecificationContainersModelDataSourceS3DataSourceOutputReference.property.modelAccessConfig"></a>

```go
func ModelAccessConfig() SagemakerModelPackageInferenceSpecificationContainersModelDataSourceS3DataSourceModelAccessConfigOutputReference
```

- *Type:* <a href="#@cdktn/provider-awscc.sagemakerModelPackage.SagemakerModelPackageInferenceSpecificationContainersModelDataSourceS3DataSourceModelAccessConfigOutputReference">SagemakerModelPackageInferenceSpecificationContainersModelDataSourceS3DataSourceModelAccessConfigOutputReference</a>

---

##### `CompressionTypeInput`<sup>Optional</sup> <a name="CompressionTypeInput" id="@cdktn/provider-awscc.sagemakerModelPackage.SagemakerModelPackageInferenceSpecificationContainersModelDataSourceS3DataSourceOutputReference.property.compressionTypeInput"></a>

```go
func CompressionTypeInput() *string
```

- *Type:* *string

---

##### `ModelAccessConfigInput`<sup>Optional</sup> <a name="ModelAccessConfigInput" id="@cdktn/provider-awscc.sagemakerModelPackage.SagemakerModelPackageInferenceSpecificationContainersModelDataSourceS3DataSourceOutputReference.property.modelAccessConfigInput"></a>

```go
func ModelAccessConfigInput() interface{}
```

- *Type:* interface{}

---

##### `S3DataTypeInput`<sup>Optional</sup> <a name="S3DataTypeInput" id="@cdktn/provider-awscc.sagemakerModelPackage.SagemakerModelPackageInferenceSpecificationContainersModelDataSourceS3DataSourceOutputReference.property.s3DataTypeInput"></a>

```go
func S3DataTypeInput() *string
```

- *Type:* *string

---

##### `S3UriInput`<sup>Optional</sup> <a name="S3UriInput" id="@cdktn/provider-awscc.sagemakerModelPackage.SagemakerModelPackageInferenceSpecificationContainersModelDataSourceS3DataSourceOutputReference.property.s3UriInput"></a>

```go
func S3UriInput() *string
```

- *Type:* *string

---

##### `CompressionType`<sup>Required</sup> <a name="CompressionType" id="@cdktn/provider-awscc.sagemakerModelPackage.SagemakerModelPackageInferenceSpecificationContainersModelDataSourceS3DataSourceOutputReference.property.compressionType"></a>

```go
func CompressionType() *string
```

- *Type:* *string

---

##### `S3DataType`<sup>Required</sup> <a name="S3DataType" id="@cdktn/provider-awscc.sagemakerModelPackage.SagemakerModelPackageInferenceSpecificationContainersModelDataSourceS3DataSourceOutputReference.property.s3DataType"></a>

```go
func S3DataType() *string
```

- *Type:* *string

---

##### `S3Uri`<sup>Required</sup> <a name="S3Uri" id="@cdktn/provider-awscc.sagemakerModelPackage.SagemakerModelPackageInferenceSpecificationContainersModelDataSourceS3DataSourceOutputReference.property.s3Uri"></a>

```go
func S3Uri() *string
```

- *Type:* *string

---

##### `InternalValue`<sup>Optional</sup> <a name="InternalValue" id="@cdktn/provider-awscc.sagemakerModelPackage.SagemakerModelPackageInferenceSpecificationContainersModelDataSourceS3DataSourceOutputReference.property.internalValue"></a>

```go
func InternalValue() interface{}
```

- *Type:* interface{}

---


### SagemakerModelPackageInferenceSpecificationContainersModelInputOutputReference <a name="SagemakerModelPackageInferenceSpecificationContainersModelInputOutputReference" id="@cdktn/provider-awscc.sagemakerModelPackage.SagemakerModelPackageInferenceSpecificationContainersModelInputOutputReference"></a>

#### Initializers <a name="Initializers" id="@cdktn/provider-awscc.sagemakerModelPackage.SagemakerModelPackageInferenceSpecificationContainersModelInputOutputReference.Initializer"></a>

```go
import "github.com/cdktn-io/cdktn-provider-awscc-go/sagemaker/v3/sagemakermodelpackage"

sagemakermodelpackage.NewSagemakerModelPackageInferenceSpecificationContainersModelInputOutputReference(terraformResource IInterpolatingParent, terraformAttribute *string) SagemakerModelPackageInferenceSpecificationContainersModelInputOutputReference
```

| **Name** | **Type** | **Description** |
| --- | --- | --- |
| <code><a href="#@cdktn/provider-awscc.sagemakerModelPackage.SagemakerModelPackageInferenceSpecificationContainersModelInputOutputReference.Initializer.parameter.terraformResource">terraformResource</a></code> | <code>github.com/open-constructs/cdk-terrain-go/cdktn.IInterpolatingParent</code> | The parent resource. |
| <code><a href="#@cdktn/provider-awscc.sagemakerModelPackage.SagemakerModelPackageInferenceSpecificationContainersModelInputOutputReference.Initializer.parameter.terraformAttribute">terraformAttribute</a></code> | <code>*string</code> | The attribute on the parent resource this class is referencing. |

---

##### `terraformResource`<sup>Required</sup> <a name="terraformResource" id="@cdktn/provider-awscc.sagemakerModelPackage.SagemakerModelPackageInferenceSpecificationContainersModelInputOutputReference.Initializer.parameter.terraformResource"></a>

- *Type:* github.com/open-constructs/cdk-terrain-go/cdktn.IInterpolatingParent

The parent resource.

---

##### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-awscc.sagemakerModelPackage.SagemakerModelPackageInferenceSpecificationContainersModelInputOutputReference.Initializer.parameter.terraformAttribute"></a>

- *Type:* *string

The attribute on the parent resource this class is referencing.

---

#### Methods <a name="Methods" id="Methods"></a>

| **Name** | **Description** |
| --- | --- |
| <code><a href="#@cdktn/provider-awscc.sagemakerModelPackage.SagemakerModelPackageInferenceSpecificationContainersModelInputOutputReference.computeFqn">ComputeFqn</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.sagemakerModelPackage.SagemakerModelPackageInferenceSpecificationContainersModelInputOutputReference.getAnyMapAttribute">GetAnyMapAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.sagemakerModelPackage.SagemakerModelPackageInferenceSpecificationContainersModelInputOutputReference.getBooleanAttribute">GetBooleanAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.sagemakerModelPackage.SagemakerModelPackageInferenceSpecificationContainersModelInputOutputReference.getBooleanMapAttribute">GetBooleanMapAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.sagemakerModelPackage.SagemakerModelPackageInferenceSpecificationContainersModelInputOutputReference.getListAttribute">GetListAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.sagemakerModelPackage.SagemakerModelPackageInferenceSpecificationContainersModelInputOutputReference.getNumberAttribute">GetNumberAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.sagemakerModelPackage.SagemakerModelPackageInferenceSpecificationContainersModelInputOutputReference.getNumberListAttribute">GetNumberListAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.sagemakerModelPackage.SagemakerModelPackageInferenceSpecificationContainersModelInputOutputReference.getNumberMapAttribute">GetNumberMapAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.sagemakerModelPackage.SagemakerModelPackageInferenceSpecificationContainersModelInputOutputReference.getStringAttribute">GetStringAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.sagemakerModelPackage.SagemakerModelPackageInferenceSpecificationContainersModelInputOutputReference.getStringMapAttribute">GetStringMapAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.sagemakerModelPackage.SagemakerModelPackageInferenceSpecificationContainersModelInputOutputReference.interpolationForAttribute">InterpolationForAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.sagemakerModelPackage.SagemakerModelPackageInferenceSpecificationContainersModelInputOutputReference.resolve">Resolve</a></code> | Produce the Token's value at resolution time. |
| <code><a href="#@cdktn/provider-awscc.sagemakerModelPackage.SagemakerModelPackageInferenceSpecificationContainersModelInputOutputReference.toString">ToString</a></code> | Return a string representation of this resolvable object. |
| <code><a href="#@cdktn/provider-awscc.sagemakerModelPackage.SagemakerModelPackageInferenceSpecificationContainersModelInputOutputReference.resetDataInputConfig">ResetDataInputConfig</a></code> | *No description.* |

---

##### `ComputeFqn` <a name="ComputeFqn" id="@cdktn/provider-awscc.sagemakerModelPackage.SagemakerModelPackageInferenceSpecificationContainersModelInputOutputReference.computeFqn"></a>

```go
func ComputeFqn() *string
```

##### `GetAnyMapAttribute` <a name="GetAnyMapAttribute" id="@cdktn/provider-awscc.sagemakerModelPackage.SagemakerModelPackageInferenceSpecificationContainersModelInputOutputReference.getAnyMapAttribute"></a>

```go
func GetAnyMapAttribute(terraformAttribute *string) *map[string]interface{}
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-awscc.sagemakerModelPackage.SagemakerModelPackageInferenceSpecificationContainersModelInputOutputReference.getAnyMapAttribute.parameter.terraformAttribute"></a>

- *Type:* *string

---

##### `GetBooleanAttribute` <a name="GetBooleanAttribute" id="@cdktn/provider-awscc.sagemakerModelPackage.SagemakerModelPackageInferenceSpecificationContainersModelInputOutputReference.getBooleanAttribute"></a>

```go
func GetBooleanAttribute(terraformAttribute *string) IResolvable
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-awscc.sagemakerModelPackage.SagemakerModelPackageInferenceSpecificationContainersModelInputOutputReference.getBooleanAttribute.parameter.terraformAttribute"></a>

- *Type:* *string

---

##### `GetBooleanMapAttribute` <a name="GetBooleanMapAttribute" id="@cdktn/provider-awscc.sagemakerModelPackage.SagemakerModelPackageInferenceSpecificationContainersModelInputOutputReference.getBooleanMapAttribute"></a>

```go
func GetBooleanMapAttribute(terraformAttribute *string) *map[string]*bool
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-awscc.sagemakerModelPackage.SagemakerModelPackageInferenceSpecificationContainersModelInputOutputReference.getBooleanMapAttribute.parameter.terraformAttribute"></a>

- *Type:* *string

---

##### `GetListAttribute` <a name="GetListAttribute" id="@cdktn/provider-awscc.sagemakerModelPackage.SagemakerModelPackageInferenceSpecificationContainersModelInputOutputReference.getListAttribute"></a>

```go
func GetListAttribute(terraformAttribute *string) *[]*string
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-awscc.sagemakerModelPackage.SagemakerModelPackageInferenceSpecificationContainersModelInputOutputReference.getListAttribute.parameter.terraformAttribute"></a>

- *Type:* *string

---

##### `GetNumberAttribute` <a name="GetNumberAttribute" id="@cdktn/provider-awscc.sagemakerModelPackage.SagemakerModelPackageInferenceSpecificationContainersModelInputOutputReference.getNumberAttribute"></a>

```go
func GetNumberAttribute(terraformAttribute *string) *f64
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-awscc.sagemakerModelPackage.SagemakerModelPackageInferenceSpecificationContainersModelInputOutputReference.getNumberAttribute.parameter.terraformAttribute"></a>

- *Type:* *string

---

##### `GetNumberListAttribute` <a name="GetNumberListAttribute" id="@cdktn/provider-awscc.sagemakerModelPackage.SagemakerModelPackageInferenceSpecificationContainersModelInputOutputReference.getNumberListAttribute"></a>

```go
func GetNumberListAttribute(terraformAttribute *string) *[]*f64
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-awscc.sagemakerModelPackage.SagemakerModelPackageInferenceSpecificationContainersModelInputOutputReference.getNumberListAttribute.parameter.terraformAttribute"></a>

- *Type:* *string

---

##### `GetNumberMapAttribute` <a name="GetNumberMapAttribute" id="@cdktn/provider-awscc.sagemakerModelPackage.SagemakerModelPackageInferenceSpecificationContainersModelInputOutputReference.getNumberMapAttribute"></a>

```go
func GetNumberMapAttribute(terraformAttribute *string) *map[string]*f64
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-awscc.sagemakerModelPackage.SagemakerModelPackageInferenceSpecificationContainersModelInputOutputReference.getNumberMapAttribute.parameter.terraformAttribute"></a>

- *Type:* *string

---

##### `GetStringAttribute` <a name="GetStringAttribute" id="@cdktn/provider-awscc.sagemakerModelPackage.SagemakerModelPackageInferenceSpecificationContainersModelInputOutputReference.getStringAttribute"></a>

```go
func GetStringAttribute(terraformAttribute *string) *string
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-awscc.sagemakerModelPackage.SagemakerModelPackageInferenceSpecificationContainersModelInputOutputReference.getStringAttribute.parameter.terraformAttribute"></a>

- *Type:* *string

---

##### `GetStringMapAttribute` <a name="GetStringMapAttribute" id="@cdktn/provider-awscc.sagemakerModelPackage.SagemakerModelPackageInferenceSpecificationContainersModelInputOutputReference.getStringMapAttribute"></a>

```go
func GetStringMapAttribute(terraformAttribute *string) *map[string]*string
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-awscc.sagemakerModelPackage.SagemakerModelPackageInferenceSpecificationContainersModelInputOutputReference.getStringMapAttribute.parameter.terraformAttribute"></a>

- *Type:* *string

---

##### `InterpolationForAttribute` <a name="InterpolationForAttribute" id="@cdktn/provider-awscc.sagemakerModelPackage.SagemakerModelPackageInferenceSpecificationContainersModelInputOutputReference.interpolationForAttribute"></a>

```go
func InterpolationForAttribute(property *string) IResolvable
```

###### `property`<sup>Required</sup> <a name="property" id="@cdktn/provider-awscc.sagemakerModelPackage.SagemakerModelPackageInferenceSpecificationContainersModelInputOutputReference.interpolationForAttribute.parameter.property"></a>

- *Type:* *string

---

##### `Resolve` <a name="Resolve" id="@cdktn/provider-awscc.sagemakerModelPackage.SagemakerModelPackageInferenceSpecificationContainersModelInputOutputReference.resolve"></a>

```go
func Resolve(_context IResolveContext) interface{}
```

Produce the Token's value at resolution time.

###### `_context`<sup>Required</sup> <a name="_context" id="@cdktn/provider-awscc.sagemakerModelPackage.SagemakerModelPackageInferenceSpecificationContainersModelInputOutputReference.resolve.parameter._context"></a>

- *Type:* github.com/open-constructs/cdk-terrain-go/cdktn.IResolveContext

---

##### `ToString` <a name="ToString" id="@cdktn/provider-awscc.sagemakerModelPackage.SagemakerModelPackageInferenceSpecificationContainersModelInputOutputReference.toString"></a>

```go
func ToString() *string
```

Return a string representation of this resolvable object.

Returns a reversible string representation.

##### `ResetDataInputConfig` <a name="ResetDataInputConfig" id="@cdktn/provider-awscc.sagemakerModelPackage.SagemakerModelPackageInferenceSpecificationContainersModelInputOutputReference.resetDataInputConfig"></a>

```go
func ResetDataInputConfig()
```


#### Properties <a name="Properties" id="Properties"></a>

| **Name** | **Type** | **Description** |
| --- | --- | --- |
| <code><a href="#@cdktn/provider-awscc.sagemakerModelPackage.SagemakerModelPackageInferenceSpecificationContainersModelInputOutputReference.property.creationStack">CreationStack</a></code> | <code>*[]*string</code> | The creation stack of this resolvable which will be appended to errors thrown during resolution. |
| <code><a href="#@cdktn/provider-awscc.sagemakerModelPackage.SagemakerModelPackageInferenceSpecificationContainersModelInputOutputReference.property.fqn">Fqn</a></code> | <code>*string</code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.sagemakerModelPackage.SagemakerModelPackageInferenceSpecificationContainersModelInputOutputReference.property.dataInputConfigInput">DataInputConfigInput</a></code> | <code>*string</code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.sagemakerModelPackage.SagemakerModelPackageInferenceSpecificationContainersModelInputOutputReference.property.dataInputConfig">DataInputConfig</a></code> | <code>*string</code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.sagemakerModelPackage.SagemakerModelPackageInferenceSpecificationContainersModelInputOutputReference.property.internalValue">InternalValue</a></code> | <code>interface{}</code> | *No description.* |

---

##### `CreationStack`<sup>Required</sup> <a name="CreationStack" id="@cdktn/provider-awscc.sagemakerModelPackage.SagemakerModelPackageInferenceSpecificationContainersModelInputOutputReference.property.creationStack"></a>

```go
func CreationStack() *[]*string
```

- *Type:* *[]*string

The creation stack of this resolvable which will be appended to errors thrown during resolution.

If this returns an empty array the stack will not be attached.

---

##### `Fqn`<sup>Required</sup> <a name="Fqn" id="@cdktn/provider-awscc.sagemakerModelPackage.SagemakerModelPackageInferenceSpecificationContainersModelInputOutputReference.property.fqn"></a>

```go
func Fqn() *string
```

- *Type:* *string

---

##### `DataInputConfigInput`<sup>Optional</sup> <a name="DataInputConfigInput" id="@cdktn/provider-awscc.sagemakerModelPackage.SagemakerModelPackageInferenceSpecificationContainersModelInputOutputReference.property.dataInputConfigInput"></a>

```go
func DataInputConfigInput() *string
```

- *Type:* *string

---

##### `DataInputConfig`<sup>Required</sup> <a name="DataInputConfig" id="@cdktn/provider-awscc.sagemakerModelPackage.SagemakerModelPackageInferenceSpecificationContainersModelInputOutputReference.property.dataInputConfig"></a>

```go
func DataInputConfig() *string
```

- *Type:* *string

---

##### `InternalValue`<sup>Optional</sup> <a name="InternalValue" id="@cdktn/provider-awscc.sagemakerModelPackage.SagemakerModelPackageInferenceSpecificationContainersModelInputOutputReference.property.internalValue"></a>

```go
func InternalValue() interface{}
```

- *Type:* interface{}

---


### SagemakerModelPackageInferenceSpecificationContainersOutputReference <a name="SagemakerModelPackageInferenceSpecificationContainersOutputReference" id="@cdktn/provider-awscc.sagemakerModelPackage.SagemakerModelPackageInferenceSpecificationContainersOutputReference"></a>

#### Initializers <a name="Initializers" id="@cdktn/provider-awscc.sagemakerModelPackage.SagemakerModelPackageInferenceSpecificationContainersOutputReference.Initializer"></a>

```go
import "github.com/cdktn-io/cdktn-provider-awscc-go/sagemaker/v3/sagemakermodelpackage"

sagemakermodelpackage.NewSagemakerModelPackageInferenceSpecificationContainersOutputReference(terraformResource IInterpolatingParent, terraformAttribute *string, complexObjectIndex *f64, complexObjectIsFromSet *bool) SagemakerModelPackageInferenceSpecificationContainersOutputReference
```

| **Name** | **Type** | **Description** |
| --- | --- | --- |
| <code><a href="#@cdktn/provider-awscc.sagemakerModelPackage.SagemakerModelPackageInferenceSpecificationContainersOutputReference.Initializer.parameter.terraformResource">terraformResource</a></code> | <code>github.com/open-constructs/cdk-terrain-go/cdktn.IInterpolatingParent</code> | The parent resource. |
| <code><a href="#@cdktn/provider-awscc.sagemakerModelPackage.SagemakerModelPackageInferenceSpecificationContainersOutputReference.Initializer.parameter.terraformAttribute">terraformAttribute</a></code> | <code>*string</code> | The attribute on the parent resource this class is referencing. |
| <code><a href="#@cdktn/provider-awscc.sagemakerModelPackage.SagemakerModelPackageInferenceSpecificationContainersOutputReference.Initializer.parameter.complexObjectIndex">complexObjectIndex</a></code> | <code>*f64</code> | the index of this item in the list. |
| <code><a href="#@cdktn/provider-awscc.sagemakerModelPackage.SagemakerModelPackageInferenceSpecificationContainersOutputReference.Initializer.parameter.complexObjectIsFromSet">complexObjectIsFromSet</a></code> | <code>*bool</code> | whether the list is wrapping a set (will add tolist() to be able to access an item via an index). |

---

##### `terraformResource`<sup>Required</sup> <a name="terraformResource" id="@cdktn/provider-awscc.sagemakerModelPackage.SagemakerModelPackageInferenceSpecificationContainersOutputReference.Initializer.parameter.terraformResource"></a>

- *Type:* github.com/open-constructs/cdk-terrain-go/cdktn.IInterpolatingParent

The parent resource.

---

##### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-awscc.sagemakerModelPackage.SagemakerModelPackageInferenceSpecificationContainersOutputReference.Initializer.parameter.terraformAttribute"></a>

- *Type:* *string

The attribute on the parent resource this class is referencing.

---

##### `complexObjectIndex`<sup>Required</sup> <a name="complexObjectIndex" id="@cdktn/provider-awscc.sagemakerModelPackage.SagemakerModelPackageInferenceSpecificationContainersOutputReference.Initializer.parameter.complexObjectIndex"></a>

- *Type:* *f64

the index of this item in the list.

---

##### `complexObjectIsFromSet`<sup>Required</sup> <a name="complexObjectIsFromSet" id="@cdktn/provider-awscc.sagemakerModelPackage.SagemakerModelPackageInferenceSpecificationContainersOutputReference.Initializer.parameter.complexObjectIsFromSet"></a>

- *Type:* *bool

whether the list is wrapping a set (will add tolist() to be able to access an item via an index).

---

#### Methods <a name="Methods" id="Methods"></a>

| **Name** | **Description** |
| --- | --- |
| <code><a href="#@cdktn/provider-awscc.sagemakerModelPackage.SagemakerModelPackageInferenceSpecificationContainersOutputReference.computeFqn">ComputeFqn</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.sagemakerModelPackage.SagemakerModelPackageInferenceSpecificationContainersOutputReference.getAnyMapAttribute">GetAnyMapAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.sagemakerModelPackage.SagemakerModelPackageInferenceSpecificationContainersOutputReference.getBooleanAttribute">GetBooleanAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.sagemakerModelPackage.SagemakerModelPackageInferenceSpecificationContainersOutputReference.getBooleanMapAttribute">GetBooleanMapAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.sagemakerModelPackage.SagemakerModelPackageInferenceSpecificationContainersOutputReference.getListAttribute">GetListAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.sagemakerModelPackage.SagemakerModelPackageInferenceSpecificationContainersOutputReference.getNumberAttribute">GetNumberAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.sagemakerModelPackage.SagemakerModelPackageInferenceSpecificationContainersOutputReference.getNumberListAttribute">GetNumberListAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.sagemakerModelPackage.SagemakerModelPackageInferenceSpecificationContainersOutputReference.getNumberMapAttribute">GetNumberMapAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.sagemakerModelPackage.SagemakerModelPackageInferenceSpecificationContainersOutputReference.getStringAttribute">GetStringAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.sagemakerModelPackage.SagemakerModelPackageInferenceSpecificationContainersOutputReference.getStringMapAttribute">GetStringMapAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.sagemakerModelPackage.SagemakerModelPackageInferenceSpecificationContainersOutputReference.interpolationForAttribute">InterpolationForAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.sagemakerModelPackage.SagemakerModelPackageInferenceSpecificationContainersOutputReference.resolve">Resolve</a></code> | Produce the Token's value at resolution time. |
| <code><a href="#@cdktn/provider-awscc.sagemakerModelPackage.SagemakerModelPackageInferenceSpecificationContainersOutputReference.toString">ToString</a></code> | Return a string representation of this resolvable object. |
| <code><a href="#@cdktn/provider-awscc.sagemakerModelPackage.SagemakerModelPackageInferenceSpecificationContainersOutputReference.putModelDataSource">PutModelDataSource</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.sagemakerModelPackage.SagemakerModelPackageInferenceSpecificationContainersOutputReference.putModelInput">PutModelInput</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.sagemakerModelPackage.SagemakerModelPackageInferenceSpecificationContainersOutputReference.resetContainerHostname">ResetContainerHostname</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.sagemakerModelPackage.SagemakerModelPackageInferenceSpecificationContainersOutputReference.resetEnvironment">ResetEnvironment</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.sagemakerModelPackage.SagemakerModelPackageInferenceSpecificationContainersOutputReference.resetFramework">ResetFramework</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.sagemakerModelPackage.SagemakerModelPackageInferenceSpecificationContainersOutputReference.resetFrameworkVersion">ResetFrameworkVersion</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.sagemakerModelPackage.SagemakerModelPackageInferenceSpecificationContainersOutputReference.resetImage">ResetImage</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.sagemakerModelPackage.SagemakerModelPackageInferenceSpecificationContainersOutputReference.resetImageDigest">ResetImageDigest</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.sagemakerModelPackage.SagemakerModelPackageInferenceSpecificationContainersOutputReference.resetModelDataSource">ResetModelDataSource</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.sagemakerModelPackage.SagemakerModelPackageInferenceSpecificationContainersOutputReference.resetModelDataUrl">ResetModelDataUrl</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.sagemakerModelPackage.SagemakerModelPackageInferenceSpecificationContainersOutputReference.resetModelInput">ResetModelInput</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.sagemakerModelPackage.SagemakerModelPackageInferenceSpecificationContainersOutputReference.resetNearestModelName">ResetNearestModelName</a></code> | *No description.* |

---

##### `ComputeFqn` <a name="ComputeFqn" id="@cdktn/provider-awscc.sagemakerModelPackage.SagemakerModelPackageInferenceSpecificationContainersOutputReference.computeFqn"></a>

```go
func ComputeFqn() *string
```

##### `GetAnyMapAttribute` <a name="GetAnyMapAttribute" id="@cdktn/provider-awscc.sagemakerModelPackage.SagemakerModelPackageInferenceSpecificationContainersOutputReference.getAnyMapAttribute"></a>

```go
func GetAnyMapAttribute(terraformAttribute *string) *map[string]interface{}
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-awscc.sagemakerModelPackage.SagemakerModelPackageInferenceSpecificationContainersOutputReference.getAnyMapAttribute.parameter.terraformAttribute"></a>

- *Type:* *string

---

##### `GetBooleanAttribute` <a name="GetBooleanAttribute" id="@cdktn/provider-awscc.sagemakerModelPackage.SagemakerModelPackageInferenceSpecificationContainersOutputReference.getBooleanAttribute"></a>

```go
func GetBooleanAttribute(terraformAttribute *string) IResolvable
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-awscc.sagemakerModelPackage.SagemakerModelPackageInferenceSpecificationContainersOutputReference.getBooleanAttribute.parameter.terraformAttribute"></a>

- *Type:* *string

---

##### `GetBooleanMapAttribute` <a name="GetBooleanMapAttribute" id="@cdktn/provider-awscc.sagemakerModelPackage.SagemakerModelPackageInferenceSpecificationContainersOutputReference.getBooleanMapAttribute"></a>

```go
func GetBooleanMapAttribute(terraformAttribute *string) *map[string]*bool
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-awscc.sagemakerModelPackage.SagemakerModelPackageInferenceSpecificationContainersOutputReference.getBooleanMapAttribute.parameter.terraformAttribute"></a>

- *Type:* *string

---

##### `GetListAttribute` <a name="GetListAttribute" id="@cdktn/provider-awscc.sagemakerModelPackage.SagemakerModelPackageInferenceSpecificationContainersOutputReference.getListAttribute"></a>

```go
func GetListAttribute(terraformAttribute *string) *[]*string
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-awscc.sagemakerModelPackage.SagemakerModelPackageInferenceSpecificationContainersOutputReference.getListAttribute.parameter.terraformAttribute"></a>

- *Type:* *string

---

##### `GetNumberAttribute` <a name="GetNumberAttribute" id="@cdktn/provider-awscc.sagemakerModelPackage.SagemakerModelPackageInferenceSpecificationContainersOutputReference.getNumberAttribute"></a>

```go
func GetNumberAttribute(terraformAttribute *string) *f64
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-awscc.sagemakerModelPackage.SagemakerModelPackageInferenceSpecificationContainersOutputReference.getNumberAttribute.parameter.terraformAttribute"></a>

- *Type:* *string

---

##### `GetNumberListAttribute` <a name="GetNumberListAttribute" id="@cdktn/provider-awscc.sagemakerModelPackage.SagemakerModelPackageInferenceSpecificationContainersOutputReference.getNumberListAttribute"></a>

```go
func GetNumberListAttribute(terraformAttribute *string) *[]*f64
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-awscc.sagemakerModelPackage.SagemakerModelPackageInferenceSpecificationContainersOutputReference.getNumberListAttribute.parameter.terraformAttribute"></a>

- *Type:* *string

---

##### `GetNumberMapAttribute` <a name="GetNumberMapAttribute" id="@cdktn/provider-awscc.sagemakerModelPackage.SagemakerModelPackageInferenceSpecificationContainersOutputReference.getNumberMapAttribute"></a>

```go
func GetNumberMapAttribute(terraformAttribute *string) *map[string]*f64
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-awscc.sagemakerModelPackage.SagemakerModelPackageInferenceSpecificationContainersOutputReference.getNumberMapAttribute.parameter.terraformAttribute"></a>

- *Type:* *string

---

##### `GetStringAttribute` <a name="GetStringAttribute" id="@cdktn/provider-awscc.sagemakerModelPackage.SagemakerModelPackageInferenceSpecificationContainersOutputReference.getStringAttribute"></a>

```go
func GetStringAttribute(terraformAttribute *string) *string
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-awscc.sagemakerModelPackage.SagemakerModelPackageInferenceSpecificationContainersOutputReference.getStringAttribute.parameter.terraformAttribute"></a>

- *Type:* *string

---

##### `GetStringMapAttribute` <a name="GetStringMapAttribute" id="@cdktn/provider-awscc.sagemakerModelPackage.SagemakerModelPackageInferenceSpecificationContainersOutputReference.getStringMapAttribute"></a>

```go
func GetStringMapAttribute(terraformAttribute *string) *map[string]*string
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-awscc.sagemakerModelPackage.SagemakerModelPackageInferenceSpecificationContainersOutputReference.getStringMapAttribute.parameter.terraformAttribute"></a>

- *Type:* *string

---

##### `InterpolationForAttribute` <a name="InterpolationForAttribute" id="@cdktn/provider-awscc.sagemakerModelPackage.SagemakerModelPackageInferenceSpecificationContainersOutputReference.interpolationForAttribute"></a>

```go
func InterpolationForAttribute(property *string) IResolvable
```

###### `property`<sup>Required</sup> <a name="property" id="@cdktn/provider-awscc.sagemakerModelPackage.SagemakerModelPackageInferenceSpecificationContainersOutputReference.interpolationForAttribute.parameter.property"></a>

- *Type:* *string

---

##### `Resolve` <a name="Resolve" id="@cdktn/provider-awscc.sagemakerModelPackage.SagemakerModelPackageInferenceSpecificationContainersOutputReference.resolve"></a>

```go
func Resolve(_context IResolveContext) interface{}
```

Produce the Token's value at resolution time.

###### `_context`<sup>Required</sup> <a name="_context" id="@cdktn/provider-awscc.sagemakerModelPackage.SagemakerModelPackageInferenceSpecificationContainersOutputReference.resolve.parameter._context"></a>

- *Type:* github.com/open-constructs/cdk-terrain-go/cdktn.IResolveContext

---

##### `ToString` <a name="ToString" id="@cdktn/provider-awscc.sagemakerModelPackage.SagemakerModelPackageInferenceSpecificationContainersOutputReference.toString"></a>

```go
func ToString() *string
```

Return a string representation of this resolvable object.

Returns a reversible string representation.

##### `PutModelDataSource` <a name="PutModelDataSource" id="@cdktn/provider-awscc.sagemakerModelPackage.SagemakerModelPackageInferenceSpecificationContainersOutputReference.putModelDataSource"></a>

```go
func PutModelDataSource(value SagemakerModelPackageInferenceSpecificationContainersModelDataSource)
```

###### `value`<sup>Required</sup> <a name="value" id="@cdktn/provider-awscc.sagemakerModelPackage.SagemakerModelPackageInferenceSpecificationContainersOutputReference.putModelDataSource.parameter.value"></a>

- *Type:* <a href="#@cdktn/provider-awscc.sagemakerModelPackage.SagemakerModelPackageInferenceSpecificationContainersModelDataSource">SagemakerModelPackageInferenceSpecificationContainersModelDataSource</a>

---

##### `PutModelInput` <a name="PutModelInput" id="@cdktn/provider-awscc.sagemakerModelPackage.SagemakerModelPackageInferenceSpecificationContainersOutputReference.putModelInput"></a>

```go
func PutModelInput(value SagemakerModelPackageInferenceSpecificationContainersModelInput)
```

###### `value`<sup>Required</sup> <a name="value" id="@cdktn/provider-awscc.sagemakerModelPackage.SagemakerModelPackageInferenceSpecificationContainersOutputReference.putModelInput.parameter.value"></a>

- *Type:* <a href="#@cdktn/provider-awscc.sagemakerModelPackage.SagemakerModelPackageInferenceSpecificationContainersModelInput">SagemakerModelPackageInferenceSpecificationContainersModelInput</a>

---

##### `ResetContainerHostname` <a name="ResetContainerHostname" id="@cdktn/provider-awscc.sagemakerModelPackage.SagemakerModelPackageInferenceSpecificationContainersOutputReference.resetContainerHostname"></a>

```go
func ResetContainerHostname()
```

##### `ResetEnvironment` <a name="ResetEnvironment" id="@cdktn/provider-awscc.sagemakerModelPackage.SagemakerModelPackageInferenceSpecificationContainersOutputReference.resetEnvironment"></a>

```go
func ResetEnvironment()
```

##### `ResetFramework` <a name="ResetFramework" id="@cdktn/provider-awscc.sagemakerModelPackage.SagemakerModelPackageInferenceSpecificationContainersOutputReference.resetFramework"></a>

```go
func ResetFramework()
```

##### `ResetFrameworkVersion` <a name="ResetFrameworkVersion" id="@cdktn/provider-awscc.sagemakerModelPackage.SagemakerModelPackageInferenceSpecificationContainersOutputReference.resetFrameworkVersion"></a>

```go
func ResetFrameworkVersion()
```

##### `ResetImage` <a name="ResetImage" id="@cdktn/provider-awscc.sagemakerModelPackage.SagemakerModelPackageInferenceSpecificationContainersOutputReference.resetImage"></a>

```go
func ResetImage()
```

##### `ResetImageDigest` <a name="ResetImageDigest" id="@cdktn/provider-awscc.sagemakerModelPackage.SagemakerModelPackageInferenceSpecificationContainersOutputReference.resetImageDigest"></a>

```go
func ResetImageDigest()
```

##### `ResetModelDataSource` <a name="ResetModelDataSource" id="@cdktn/provider-awscc.sagemakerModelPackage.SagemakerModelPackageInferenceSpecificationContainersOutputReference.resetModelDataSource"></a>

```go
func ResetModelDataSource()
```

##### `ResetModelDataUrl` <a name="ResetModelDataUrl" id="@cdktn/provider-awscc.sagemakerModelPackage.SagemakerModelPackageInferenceSpecificationContainersOutputReference.resetModelDataUrl"></a>

```go
func ResetModelDataUrl()
```

##### `ResetModelInput` <a name="ResetModelInput" id="@cdktn/provider-awscc.sagemakerModelPackage.SagemakerModelPackageInferenceSpecificationContainersOutputReference.resetModelInput"></a>

```go
func ResetModelInput()
```

##### `ResetNearestModelName` <a name="ResetNearestModelName" id="@cdktn/provider-awscc.sagemakerModelPackage.SagemakerModelPackageInferenceSpecificationContainersOutputReference.resetNearestModelName"></a>

```go
func ResetNearestModelName()
```


#### Properties <a name="Properties" id="Properties"></a>

| **Name** | **Type** | **Description** |
| --- | --- | --- |
| <code><a href="#@cdktn/provider-awscc.sagemakerModelPackage.SagemakerModelPackageInferenceSpecificationContainersOutputReference.property.creationStack">CreationStack</a></code> | <code>*[]*string</code> | The creation stack of this resolvable which will be appended to errors thrown during resolution. |
| <code><a href="#@cdktn/provider-awscc.sagemakerModelPackage.SagemakerModelPackageInferenceSpecificationContainersOutputReference.property.fqn">Fqn</a></code> | <code>*string</code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.sagemakerModelPackage.SagemakerModelPackageInferenceSpecificationContainersOutputReference.property.modelDataSource">ModelDataSource</a></code> | <code><a href="#@cdktn/provider-awscc.sagemakerModelPackage.SagemakerModelPackageInferenceSpecificationContainersModelDataSourceOutputReference">SagemakerModelPackageInferenceSpecificationContainersModelDataSourceOutputReference</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.sagemakerModelPackage.SagemakerModelPackageInferenceSpecificationContainersOutputReference.property.modelInput">ModelInput</a></code> | <code><a href="#@cdktn/provider-awscc.sagemakerModelPackage.SagemakerModelPackageInferenceSpecificationContainersModelInputOutputReference">SagemakerModelPackageInferenceSpecificationContainersModelInputOutputReference</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.sagemakerModelPackage.SagemakerModelPackageInferenceSpecificationContainersOutputReference.property.containerHostnameInput">ContainerHostnameInput</a></code> | <code>*string</code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.sagemakerModelPackage.SagemakerModelPackageInferenceSpecificationContainersOutputReference.property.environmentInput">EnvironmentInput</a></code> | <code>*map[string]*string</code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.sagemakerModelPackage.SagemakerModelPackageInferenceSpecificationContainersOutputReference.property.frameworkInput">FrameworkInput</a></code> | <code>*string</code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.sagemakerModelPackage.SagemakerModelPackageInferenceSpecificationContainersOutputReference.property.frameworkVersionInput">FrameworkVersionInput</a></code> | <code>*string</code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.sagemakerModelPackage.SagemakerModelPackageInferenceSpecificationContainersOutputReference.property.imageDigestInput">ImageDigestInput</a></code> | <code>*string</code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.sagemakerModelPackage.SagemakerModelPackageInferenceSpecificationContainersOutputReference.property.imageInput">ImageInput</a></code> | <code>*string</code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.sagemakerModelPackage.SagemakerModelPackageInferenceSpecificationContainersOutputReference.property.modelDataSourceInput">ModelDataSourceInput</a></code> | <code>interface{}</code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.sagemakerModelPackage.SagemakerModelPackageInferenceSpecificationContainersOutputReference.property.modelDataUrlInput">ModelDataUrlInput</a></code> | <code>*string</code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.sagemakerModelPackage.SagemakerModelPackageInferenceSpecificationContainersOutputReference.property.modelInputInput">ModelInputInput</a></code> | <code>interface{}</code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.sagemakerModelPackage.SagemakerModelPackageInferenceSpecificationContainersOutputReference.property.nearestModelNameInput">NearestModelNameInput</a></code> | <code>*string</code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.sagemakerModelPackage.SagemakerModelPackageInferenceSpecificationContainersOutputReference.property.containerHostname">ContainerHostname</a></code> | <code>*string</code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.sagemakerModelPackage.SagemakerModelPackageInferenceSpecificationContainersOutputReference.property.environment">Environment</a></code> | <code>*map[string]*string</code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.sagemakerModelPackage.SagemakerModelPackageInferenceSpecificationContainersOutputReference.property.framework">Framework</a></code> | <code>*string</code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.sagemakerModelPackage.SagemakerModelPackageInferenceSpecificationContainersOutputReference.property.frameworkVersion">FrameworkVersion</a></code> | <code>*string</code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.sagemakerModelPackage.SagemakerModelPackageInferenceSpecificationContainersOutputReference.property.image">Image</a></code> | <code>*string</code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.sagemakerModelPackage.SagemakerModelPackageInferenceSpecificationContainersOutputReference.property.imageDigest">ImageDigest</a></code> | <code>*string</code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.sagemakerModelPackage.SagemakerModelPackageInferenceSpecificationContainersOutputReference.property.modelDataUrl">ModelDataUrl</a></code> | <code>*string</code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.sagemakerModelPackage.SagemakerModelPackageInferenceSpecificationContainersOutputReference.property.nearestModelName">NearestModelName</a></code> | <code>*string</code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.sagemakerModelPackage.SagemakerModelPackageInferenceSpecificationContainersOutputReference.property.internalValue">InternalValue</a></code> | <code>interface{}</code> | *No description.* |

---

##### `CreationStack`<sup>Required</sup> <a name="CreationStack" id="@cdktn/provider-awscc.sagemakerModelPackage.SagemakerModelPackageInferenceSpecificationContainersOutputReference.property.creationStack"></a>

```go
func CreationStack() *[]*string
```

- *Type:* *[]*string

The creation stack of this resolvable which will be appended to errors thrown during resolution.

If this returns an empty array the stack will not be attached.

---

##### `Fqn`<sup>Required</sup> <a name="Fqn" id="@cdktn/provider-awscc.sagemakerModelPackage.SagemakerModelPackageInferenceSpecificationContainersOutputReference.property.fqn"></a>

```go
func Fqn() *string
```

- *Type:* *string

---

##### `ModelDataSource`<sup>Required</sup> <a name="ModelDataSource" id="@cdktn/provider-awscc.sagemakerModelPackage.SagemakerModelPackageInferenceSpecificationContainersOutputReference.property.modelDataSource"></a>

```go
func ModelDataSource() SagemakerModelPackageInferenceSpecificationContainersModelDataSourceOutputReference
```

- *Type:* <a href="#@cdktn/provider-awscc.sagemakerModelPackage.SagemakerModelPackageInferenceSpecificationContainersModelDataSourceOutputReference">SagemakerModelPackageInferenceSpecificationContainersModelDataSourceOutputReference</a>

---

##### `ModelInput`<sup>Required</sup> <a name="ModelInput" id="@cdktn/provider-awscc.sagemakerModelPackage.SagemakerModelPackageInferenceSpecificationContainersOutputReference.property.modelInput"></a>

```go
func ModelInput() SagemakerModelPackageInferenceSpecificationContainersModelInputOutputReference
```

- *Type:* <a href="#@cdktn/provider-awscc.sagemakerModelPackage.SagemakerModelPackageInferenceSpecificationContainersModelInputOutputReference">SagemakerModelPackageInferenceSpecificationContainersModelInputOutputReference</a>

---

##### `ContainerHostnameInput`<sup>Optional</sup> <a name="ContainerHostnameInput" id="@cdktn/provider-awscc.sagemakerModelPackage.SagemakerModelPackageInferenceSpecificationContainersOutputReference.property.containerHostnameInput"></a>

```go
func ContainerHostnameInput() *string
```

- *Type:* *string

---

##### `EnvironmentInput`<sup>Optional</sup> <a name="EnvironmentInput" id="@cdktn/provider-awscc.sagemakerModelPackage.SagemakerModelPackageInferenceSpecificationContainersOutputReference.property.environmentInput"></a>

```go
func EnvironmentInput() *map[string]*string
```

- *Type:* *map[string]*string

---

##### `FrameworkInput`<sup>Optional</sup> <a name="FrameworkInput" id="@cdktn/provider-awscc.sagemakerModelPackage.SagemakerModelPackageInferenceSpecificationContainersOutputReference.property.frameworkInput"></a>

```go
func FrameworkInput() *string
```

- *Type:* *string

---

##### `FrameworkVersionInput`<sup>Optional</sup> <a name="FrameworkVersionInput" id="@cdktn/provider-awscc.sagemakerModelPackage.SagemakerModelPackageInferenceSpecificationContainersOutputReference.property.frameworkVersionInput"></a>

```go
func FrameworkVersionInput() *string
```

- *Type:* *string

---

##### `ImageDigestInput`<sup>Optional</sup> <a name="ImageDigestInput" id="@cdktn/provider-awscc.sagemakerModelPackage.SagemakerModelPackageInferenceSpecificationContainersOutputReference.property.imageDigestInput"></a>

```go
func ImageDigestInput() *string
```

- *Type:* *string

---

##### `ImageInput`<sup>Optional</sup> <a name="ImageInput" id="@cdktn/provider-awscc.sagemakerModelPackage.SagemakerModelPackageInferenceSpecificationContainersOutputReference.property.imageInput"></a>

```go
func ImageInput() *string
```

- *Type:* *string

---

##### `ModelDataSourceInput`<sup>Optional</sup> <a name="ModelDataSourceInput" id="@cdktn/provider-awscc.sagemakerModelPackage.SagemakerModelPackageInferenceSpecificationContainersOutputReference.property.modelDataSourceInput"></a>

```go
func ModelDataSourceInput() interface{}
```

- *Type:* interface{}

---

##### `ModelDataUrlInput`<sup>Optional</sup> <a name="ModelDataUrlInput" id="@cdktn/provider-awscc.sagemakerModelPackage.SagemakerModelPackageInferenceSpecificationContainersOutputReference.property.modelDataUrlInput"></a>

```go
func ModelDataUrlInput() *string
```

- *Type:* *string

---

##### `ModelInputInput`<sup>Optional</sup> <a name="ModelInputInput" id="@cdktn/provider-awscc.sagemakerModelPackage.SagemakerModelPackageInferenceSpecificationContainersOutputReference.property.modelInputInput"></a>

```go
func ModelInputInput() interface{}
```

- *Type:* interface{}

---

##### `NearestModelNameInput`<sup>Optional</sup> <a name="NearestModelNameInput" id="@cdktn/provider-awscc.sagemakerModelPackage.SagemakerModelPackageInferenceSpecificationContainersOutputReference.property.nearestModelNameInput"></a>

```go
func NearestModelNameInput() *string
```

- *Type:* *string

---

##### `ContainerHostname`<sup>Required</sup> <a name="ContainerHostname" id="@cdktn/provider-awscc.sagemakerModelPackage.SagemakerModelPackageInferenceSpecificationContainersOutputReference.property.containerHostname"></a>

```go
func ContainerHostname() *string
```

- *Type:* *string

---

##### `Environment`<sup>Required</sup> <a name="Environment" id="@cdktn/provider-awscc.sagemakerModelPackage.SagemakerModelPackageInferenceSpecificationContainersOutputReference.property.environment"></a>

```go
func Environment() *map[string]*string
```

- *Type:* *map[string]*string

---

##### `Framework`<sup>Required</sup> <a name="Framework" id="@cdktn/provider-awscc.sagemakerModelPackage.SagemakerModelPackageInferenceSpecificationContainersOutputReference.property.framework"></a>

```go
func Framework() *string
```

- *Type:* *string

---

##### `FrameworkVersion`<sup>Required</sup> <a name="FrameworkVersion" id="@cdktn/provider-awscc.sagemakerModelPackage.SagemakerModelPackageInferenceSpecificationContainersOutputReference.property.frameworkVersion"></a>

```go
func FrameworkVersion() *string
```

- *Type:* *string

---

##### `Image`<sup>Required</sup> <a name="Image" id="@cdktn/provider-awscc.sagemakerModelPackage.SagemakerModelPackageInferenceSpecificationContainersOutputReference.property.image"></a>

```go
func Image() *string
```

- *Type:* *string

---

##### `ImageDigest`<sup>Required</sup> <a name="ImageDigest" id="@cdktn/provider-awscc.sagemakerModelPackage.SagemakerModelPackageInferenceSpecificationContainersOutputReference.property.imageDigest"></a>

```go
func ImageDigest() *string
```

- *Type:* *string

---

##### `ModelDataUrl`<sup>Required</sup> <a name="ModelDataUrl" id="@cdktn/provider-awscc.sagemakerModelPackage.SagemakerModelPackageInferenceSpecificationContainersOutputReference.property.modelDataUrl"></a>

```go
func ModelDataUrl() *string
```

- *Type:* *string

---

##### `NearestModelName`<sup>Required</sup> <a name="NearestModelName" id="@cdktn/provider-awscc.sagemakerModelPackage.SagemakerModelPackageInferenceSpecificationContainersOutputReference.property.nearestModelName"></a>

```go
func NearestModelName() *string
```

- *Type:* *string

---

##### `InternalValue`<sup>Optional</sup> <a name="InternalValue" id="@cdktn/provider-awscc.sagemakerModelPackage.SagemakerModelPackageInferenceSpecificationContainersOutputReference.property.internalValue"></a>

```go
func InternalValue() interface{}
```

- *Type:* interface{}

---


### SagemakerModelPackageInferenceSpecificationOutputReference <a name="SagemakerModelPackageInferenceSpecificationOutputReference" id="@cdktn/provider-awscc.sagemakerModelPackage.SagemakerModelPackageInferenceSpecificationOutputReference"></a>

#### Initializers <a name="Initializers" id="@cdktn/provider-awscc.sagemakerModelPackage.SagemakerModelPackageInferenceSpecificationOutputReference.Initializer"></a>

```go
import "github.com/cdktn-io/cdktn-provider-awscc-go/sagemaker/v3/sagemakermodelpackage"

sagemakermodelpackage.NewSagemakerModelPackageInferenceSpecificationOutputReference(terraformResource IInterpolatingParent, terraformAttribute *string) SagemakerModelPackageInferenceSpecificationOutputReference
```

| **Name** | **Type** | **Description** |
| --- | --- | --- |
| <code><a href="#@cdktn/provider-awscc.sagemakerModelPackage.SagemakerModelPackageInferenceSpecificationOutputReference.Initializer.parameter.terraformResource">terraformResource</a></code> | <code>github.com/open-constructs/cdk-terrain-go/cdktn.IInterpolatingParent</code> | The parent resource. |
| <code><a href="#@cdktn/provider-awscc.sagemakerModelPackage.SagemakerModelPackageInferenceSpecificationOutputReference.Initializer.parameter.terraformAttribute">terraformAttribute</a></code> | <code>*string</code> | The attribute on the parent resource this class is referencing. |

---

##### `terraformResource`<sup>Required</sup> <a name="terraformResource" id="@cdktn/provider-awscc.sagemakerModelPackage.SagemakerModelPackageInferenceSpecificationOutputReference.Initializer.parameter.terraformResource"></a>

- *Type:* github.com/open-constructs/cdk-terrain-go/cdktn.IInterpolatingParent

The parent resource.

---

##### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-awscc.sagemakerModelPackage.SagemakerModelPackageInferenceSpecificationOutputReference.Initializer.parameter.terraformAttribute"></a>

- *Type:* *string

The attribute on the parent resource this class is referencing.

---

#### Methods <a name="Methods" id="Methods"></a>

| **Name** | **Description** |
| --- | --- |
| <code><a href="#@cdktn/provider-awscc.sagemakerModelPackage.SagemakerModelPackageInferenceSpecificationOutputReference.computeFqn">ComputeFqn</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.sagemakerModelPackage.SagemakerModelPackageInferenceSpecificationOutputReference.getAnyMapAttribute">GetAnyMapAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.sagemakerModelPackage.SagemakerModelPackageInferenceSpecificationOutputReference.getBooleanAttribute">GetBooleanAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.sagemakerModelPackage.SagemakerModelPackageInferenceSpecificationOutputReference.getBooleanMapAttribute">GetBooleanMapAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.sagemakerModelPackage.SagemakerModelPackageInferenceSpecificationOutputReference.getListAttribute">GetListAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.sagemakerModelPackage.SagemakerModelPackageInferenceSpecificationOutputReference.getNumberAttribute">GetNumberAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.sagemakerModelPackage.SagemakerModelPackageInferenceSpecificationOutputReference.getNumberListAttribute">GetNumberListAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.sagemakerModelPackage.SagemakerModelPackageInferenceSpecificationOutputReference.getNumberMapAttribute">GetNumberMapAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.sagemakerModelPackage.SagemakerModelPackageInferenceSpecificationOutputReference.getStringAttribute">GetStringAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.sagemakerModelPackage.SagemakerModelPackageInferenceSpecificationOutputReference.getStringMapAttribute">GetStringMapAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.sagemakerModelPackage.SagemakerModelPackageInferenceSpecificationOutputReference.interpolationForAttribute">InterpolationForAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.sagemakerModelPackage.SagemakerModelPackageInferenceSpecificationOutputReference.resolve">Resolve</a></code> | Produce the Token's value at resolution time. |
| <code><a href="#@cdktn/provider-awscc.sagemakerModelPackage.SagemakerModelPackageInferenceSpecificationOutputReference.toString">ToString</a></code> | Return a string representation of this resolvable object. |
| <code><a href="#@cdktn/provider-awscc.sagemakerModelPackage.SagemakerModelPackageInferenceSpecificationOutputReference.putContainers">PutContainers</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.sagemakerModelPackage.SagemakerModelPackageInferenceSpecificationOutputReference.resetContainers">ResetContainers</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.sagemakerModelPackage.SagemakerModelPackageInferenceSpecificationOutputReference.resetSupportedContentTypes">ResetSupportedContentTypes</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.sagemakerModelPackage.SagemakerModelPackageInferenceSpecificationOutputReference.resetSupportedRealtimeInferenceInstanceTypes">ResetSupportedRealtimeInferenceInstanceTypes</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.sagemakerModelPackage.SagemakerModelPackageInferenceSpecificationOutputReference.resetSupportedResponseMimeTypes">ResetSupportedResponseMimeTypes</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.sagemakerModelPackage.SagemakerModelPackageInferenceSpecificationOutputReference.resetSupportedTransformInstanceTypes">ResetSupportedTransformInstanceTypes</a></code> | *No description.* |

---

##### `ComputeFqn` <a name="ComputeFqn" id="@cdktn/provider-awscc.sagemakerModelPackage.SagemakerModelPackageInferenceSpecificationOutputReference.computeFqn"></a>

```go
func ComputeFqn() *string
```

##### `GetAnyMapAttribute` <a name="GetAnyMapAttribute" id="@cdktn/provider-awscc.sagemakerModelPackage.SagemakerModelPackageInferenceSpecificationOutputReference.getAnyMapAttribute"></a>

```go
func GetAnyMapAttribute(terraformAttribute *string) *map[string]interface{}
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-awscc.sagemakerModelPackage.SagemakerModelPackageInferenceSpecificationOutputReference.getAnyMapAttribute.parameter.terraformAttribute"></a>

- *Type:* *string

---

##### `GetBooleanAttribute` <a name="GetBooleanAttribute" id="@cdktn/provider-awscc.sagemakerModelPackage.SagemakerModelPackageInferenceSpecificationOutputReference.getBooleanAttribute"></a>

```go
func GetBooleanAttribute(terraformAttribute *string) IResolvable
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-awscc.sagemakerModelPackage.SagemakerModelPackageInferenceSpecificationOutputReference.getBooleanAttribute.parameter.terraformAttribute"></a>

- *Type:* *string

---

##### `GetBooleanMapAttribute` <a name="GetBooleanMapAttribute" id="@cdktn/provider-awscc.sagemakerModelPackage.SagemakerModelPackageInferenceSpecificationOutputReference.getBooleanMapAttribute"></a>

```go
func GetBooleanMapAttribute(terraformAttribute *string) *map[string]*bool
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-awscc.sagemakerModelPackage.SagemakerModelPackageInferenceSpecificationOutputReference.getBooleanMapAttribute.parameter.terraformAttribute"></a>

- *Type:* *string

---

##### `GetListAttribute` <a name="GetListAttribute" id="@cdktn/provider-awscc.sagemakerModelPackage.SagemakerModelPackageInferenceSpecificationOutputReference.getListAttribute"></a>

```go
func GetListAttribute(terraformAttribute *string) *[]*string
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-awscc.sagemakerModelPackage.SagemakerModelPackageInferenceSpecificationOutputReference.getListAttribute.parameter.terraformAttribute"></a>

- *Type:* *string

---

##### `GetNumberAttribute` <a name="GetNumberAttribute" id="@cdktn/provider-awscc.sagemakerModelPackage.SagemakerModelPackageInferenceSpecificationOutputReference.getNumberAttribute"></a>

```go
func GetNumberAttribute(terraformAttribute *string) *f64
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-awscc.sagemakerModelPackage.SagemakerModelPackageInferenceSpecificationOutputReference.getNumberAttribute.parameter.terraformAttribute"></a>

- *Type:* *string

---

##### `GetNumberListAttribute` <a name="GetNumberListAttribute" id="@cdktn/provider-awscc.sagemakerModelPackage.SagemakerModelPackageInferenceSpecificationOutputReference.getNumberListAttribute"></a>

```go
func GetNumberListAttribute(terraformAttribute *string) *[]*f64
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-awscc.sagemakerModelPackage.SagemakerModelPackageInferenceSpecificationOutputReference.getNumberListAttribute.parameter.terraformAttribute"></a>

- *Type:* *string

---

##### `GetNumberMapAttribute` <a name="GetNumberMapAttribute" id="@cdktn/provider-awscc.sagemakerModelPackage.SagemakerModelPackageInferenceSpecificationOutputReference.getNumberMapAttribute"></a>

```go
func GetNumberMapAttribute(terraformAttribute *string) *map[string]*f64
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-awscc.sagemakerModelPackage.SagemakerModelPackageInferenceSpecificationOutputReference.getNumberMapAttribute.parameter.terraformAttribute"></a>

- *Type:* *string

---

##### `GetStringAttribute` <a name="GetStringAttribute" id="@cdktn/provider-awscc.sagemakerModelPackage.SagemakerModelPackageInferenceSpecificationOutputReference.getStringAttribute"></a>

```go
func GetStringAttribute(terraformAttribute *string) *string
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-awscc.sagemakerModelPackage.SagemakerModelPackageInferenceSpecificationOutputReference.getStringAttribute.parameter.terraformAttribute"></a>

- *Type:* *string

---

##### `GetStringMapAttribute` <a name="GetStringMapAttribute" id="@cdktn/provider-awscc.sagemakerModelPackage.SagemakerModelPackageInferenceSpecificationOutputReference.getStringMapAttribute"></a>

```go
func GetStringMapAttribute(terraformAttribute *string) *map[string]*string
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-awscc.sagemakerModelPackage.SagemakerModelPackageInferenceSpecificationOutputReference.getStringMapAttribute.parameter.terraformAttribute"></a>

- *Type:* *string

---

##### `InterpolationForAttribute` <a name="InterpolationForAttribute" id="@cdktn/provider-awscc.sagemakerModelPackage.SagemakerModelPackageInferenceSpecificationOutputReference.interpolationForAttribute"></a>

```go
func InterpolationForAttribute(property *string) IResolvable
```

###### `property`<sup>Required</sup> <a name="property" id="@cdktn/provider-awscc.sagemakerModelPackage.SagemakerModelPackageInferenceSpecificationOutputReference.interpolationForAttribute.parameter.property"></a>

- *Type:* *string

---

##### `Resolve` <a name="Resolve" id="@cdktn/provider-awscc.sagemakerModelPackage.SagemakerModelPackageInferenceSpecificationOutputReference.resolve"></a>

```go
func Resolve(_context IResolveContext) interface{}
```

Produce the Token's value at resolution time.

###### `_context`<sup>Required</sup> <a name="_context" id="@cdktn/provider-awscc.sagemakerModelPackage.SagemakerModelPackageInferenceSpecificationOutputReference.resolve.parameter._context"></a>

- *Type:* github.com/open-constructs/cdk-terrain-go/cdktn.IResolveContext

---

##### `ToString` <a name="ToString" id="@cdktn/provider-awscc.sagemakerModelPackage.SagemakerModelPackageInferenceSpecificationOutputReference.toString"></a>

```go
func ToString() *string
```

Return a string representation of this resolvable object.

Returns a reversible string representation.

##### `PutContainers` <a name="PutContainers" id="@cdktn/provider-awscc.sagemakerModelPackage.SagemakerModelPackageInferenceSpecificationOutputReference.putContainers"></a>

```go
func PutContainers(value interface{})
```

###### `value`<sup>Required</sup> <a name="value" id="@cdktn/provider-awscc.sagemakerModelPackage.SagemakerModelPackageInferenceSpecificationOutputReference.putContainers.parameter.value"></a>

- *Type:* interface{}

---

##### `ResetContainers` <a name="ResetContainers" id="@cdktn/provider-awscc.sagemakerModelPackage.SagemakerModelPackageInferenceSpecificationOutputReference.resetContainers"></a>

```go
func ResetContainers()
```

##### `ResetSupportedContentTypes` <a name="ResetSupportedContentTypes" id="@cdktn/provider-awscc.sagemakerModelPackage.SagemakerModelPackageInferenceSpecificationOutputReference.resetSupportedContentTypes"></a>

```go
func ResetSupportedContentTypes()
```

##### `ResetSupportedRealtimeInferenceInstanceTypes` <a name="ResetSupportedRealtimeInferenceInstanceTypes" id="@cdktn/provider-awscc.sagemakerModelPackage.SagemakerModelPackageInferenceSpecificationOutputReference.resetSupportedRealtimeInferenceInstanceTypes"></a>

```go
func ResetSupportedRealtimeInferenceInstanceTypes()
```

##### `ResetSupportedResponseMimeTypes` <a name="ResetSupportedResponseMimeTypes" id="@cdktn/provider-awscc.sagemakerModelPackage.SagemakerModelPackageInferenceSpecificationOutputReference.resetSupportedResponseMimeTypes"></a>

```go
func ResetSupportedResponseMimeTypes()
```

##### `ResetSupportedTransformInstanceTypes` <a name="ResetSupportedTransformInstanceTypes" id="@cdktn/provider-awscc.sagemakerModelPackage.SagemakerModelPackageInferenceSpecificationOutputReference.resetSupportedTransformInstanceTypes"></a>

```go
func ResetSupportedTransformInstanceTypes()
```


#### Properties <a name="Properties" id="Properties"></a>

| **Name** | **Type** | **Description** |
| --- | --- | --- |
| <code><a href="#@cdktn/provider-awscc.sagemakerModelPackage.SagemakerModelPackageInferenceSpecificationOutputReference.property.creationStack">CreationStack</a></code> | <code>*[]*string</code> | The creation stack of this resolvable which will be appended to errors thrown during resolution. |
| <code><a href="#@cdktn/provider-awscc.sagemakerModelPackage.SagemakerModelPackageInferenceSpecificationOutputReference.property.fqn">Fqn</a></code> | <code>*string</code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.sagemakerModelPackage.SagemakerModelPackageInferenceSpecificationOutputReference.property.containers">Containers</a></code> | <code><a href="#@cdktn/provider-awscc.sagemakerModelPackage.SagemakerModelPackageInferenceSpecificationContainersList">SagemakerModelPackageInferenceSpecificationContainersList</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.sagemakerModelPackage.SagemakerModelPackageInferenceSpecificationOutputReference.property.containersInput">ContainersInput</a></code> | <code>interface{}</code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.sagemakerModelPackage.SagemakerModelPackageInferenceSpecificationOutputReference.property.supportedContentTypesInput">SupportedContentTypesInput</a></code> | <code>*[]*string</code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.sagemakerModelPackage.SagemakerModelPackageInferenceSpecificationOutputReference.property.supportedRealtimeInferenceInstanceTypesInput">SupportedRealtimeInferenceInstanceTypesInput</a></code> | <code>*[]*string</code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.sagemakerModelPackage.SagemakerModelPackageInferenceSpecificationOutputReference.property.supportedResponseMimeTypesInput">SupportedResponseMimeTypesInput</a></code> | <code>*[]*string</code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.sagemakerModelPackage.SagemakerModelPackageInferenceSpecificationOutputReference.property.supportedTransformInstanceTypesInput">SupportedTransformInstanceTypesInput</a></code> | <code>*[]*string</code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.sagemakerModelPackage.SagemakerModelPackageInferenceSpecificationOutputReference.property.supportedContentTypes">SupportedContentTypes</a></code> | <code>*[]*string</code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.sagemakerModelPackage.SagemakerModelPackageInferenceSpecificationOutputReference.property.supportedRealtimeInferenceInstanceTypes">SupportedRealtimeInferenceInstanceTypes</a></code> | <code>*[]*string</code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.sagemakerModelPackage.SagemakerModelPackageInferenceSpecificationOutputReference.property.supportedResponseMimeTypes">SupportedResponseMimeTypes</a></code> | <code>*[]*string</code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.sagemakerModelPackage.SagemakerModelPackageInferenceSpecificationOutputReference.property.supportedTransformInstanceTypes">SupportedTransformInstanceTypes</a></code> | <code>*[]*string</code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.sagemakerModelPackage.SagemakerModelPackageInferenceSpecificationOutputReference.property.internalValue">InternalValue</a></code> | <code>interface{}</code> | *No description.* |

---

##### `CreationStack`<sup>Required</sup> <a name="CreationStack" id="@cdktn/provider-awscc.sagemakerModelPackage.SagemakerModelPackageInferenceSpecificationOutputReference.property.creationStack"></a>

```go
func CreationStack() *[]*string
```

- *Type:* *[]*string

The creation stack of this resolvable which will be appended to errors thrown during resolution.

If this returns an empty array the stack will not be attached.

---

##### `Fqn`<sup>Required</sup> <a name="Fqn" id="@cdktn/provider-awscc.sagemakerModelPackage.SagemakerModelPackageInferenceSpecificationOutputReference.property.fqn"></a>

```go
func Fqn() *string
```

- *Type:* *string

---

##### `Containers`<sup>Required</sup> <a name="Containers" id="@cdktn/provider-awscc.sagemakerModelPackage.SagemakerModelPackageInferenceSpecificationOutputReference.property.containers"></a>

```go
func Containers() SagemakerModelPackageInferenceSpecificationContainersList
```

- *Type:* <a href="#@cdktn/provider-awscc.sagemakerModelPackage.SagemakerModelPackageInferenceSpecificationContainersList">SagemakerModelPackageInferenceSpecificationContainersList</a>

---

##### `ContainersInput`<sup>Optional</sup> <a name="ContainersInput" id="@cdktn/provider-awscc.sagemakerModelPackage.SagemakerModelPackageInferenceSpecificationOutputReference.property.containersInput"></a>

```go
func ContainersInput() interface{}
```

- *Type:* interface{}

---

##### `SupportedContentTypesInput`<sup>Optional</sup> <a name="SupportedContentTypesInput" id="@cdktn/provider-awscc.sagemakerModelPackage.SagemakerModelPackageInferenceSpecificationOutputReference.property.supportedContentTypesInput"></a>

```go
func SupportedContentTypesInput() *[]*string
```

- *Type:* *[]*string

---

##### `SupportedRealtimeInferenceInstanceTypesInput`<sup>Optional</sup> <a name="SupportedRealtimeInferenceInstanceTypesInput" id="@cdktn/provider-awscc.sagemakerModelPackage.SagemakerModelPackageInferenceSpecificationOutputReference.property.supportedRealtimeInferenceInstanceTypesInput"></a>

```go
func SupportedRealtimeInferenceInstanceTypesInput() *[]*string
```

- *Type:* *[]*string

---

##### `SupportedResponseMimeTypesInput`<sup>Optional</sup> <a name="SupportedResponseMimeTypesInput" id="@cdktn/provider-awscc.sagemakerModelPackage.SagemakerModelPackageInferenceSpecificationOutputReference.property.supportedResponseMimeTypesInput"></a>

```go
func SupportedResponseMimeTypesInput() *[]*string
```

- *Type:* *[]*string

---

##### `SupportedTransformInstanceTypesInput`<sup>Optional</sup> <a name="SupportedTransformInstanceTypesInput" id="@cdktn/provider-awscc.sagemakerModelPackage.SagemakerModelPackageInferenceSpecificationOutputReference.property.supportedTransformInstanceTypesInput"></a>

```go
func SupportedTransformInstanceTypesInput() *[]*string
```

- *Type:* *[]*string

---

##### `SupportedContentTypes`<sup>Required</sup> <a name="SupportedContentTypes" id="@cdktn/provider-awscc.sagemakerModelPackage.SagemakerModelPackageInferenceSpecificationOutputReference.property.supportedContentTypes"></a>

```go
func SupportedContentTypes() *[]*string
```

- *Type:* *[]*string

---

##### `SupportedRealtimeInferenceInstanceTypes`<sup>Required</sup> <a name="SupportedRealtimeInferenceInstanceTypes" id="@cdktn/provider-awscc.sagemakerModelPackage.SagemakerModelPackageInferenceSpecificationOutputReference.property.supportedRealtimeInferenceInstanceTypes"></a>

```go
func SupportedRealtimeInferenceInstanceTypes() *[]*string
```

- *Type:* *[]*string

---

##### `SupportedResponseMimeTypes`<sup>Required</sup> <a name="SupportedResponseMimeTypes" id="@cdktn/provider-awscc.sagemakerModelPackage.SagemakerModelPackageInferenceSpecificationOutputReference.property.supportedResponseMimeTypes"></a>

```go
func SupportedResponseMimeTypes() *[]*string
```

- *Type:* *[]*string

---

##### `SupportedTransformInstanceTypes`<sup>Required</sup> <a name="SupportedTransformInstanceTypes" id="@cdktn/provider-awscc.sagemakerModelPackage.SagemakerModelPackageInferenceSpecificationOutputReference.property.supportedTransformInstanceTypes"></a>

```go
func SupportedTransformInstanceTypes() *[]*string
```

- *Type:* *[]*string

---

##### `InternalValue`<sup>Optional</sup> <a name="InternalValue" id="@cdktn/provider-awscc.sagemakerModelPackage.SagemakerModelPackageInferenceSpecificationOutputReference.property.internalValue"></a>

```go
func InternalValue() interface{}
```

- *Type:* interface{}

---


### SagemakerModelPackageMetadataPropertiesOutputReference <a name="SagemakerModelPackageMetadataPropertiesOutputReference" id="@cdktn/provider-awscc.sagemakerModelPackage.SagemakerModelPackageMetadataPropertiesOutputReference"></a>

#### Initializers <a name="Initializers" id="@cdktn/provider-awscc.sagemakerModelPackage.SagemakerModelPackageMetadataPropertiesOutputReference.Initializer"></a>

```go
import "github.com/cdktn-io/cdktn-provider-awscc-go/sagemaker/v3/sagemakermodelpackage"

sagemakermodelpackage.NewSagemakerModelPackageMetadataPropertiesOutputReference(terraformResource IInterpolatingParent, terraformAttribute *string) SagemakerModelPackageMetadataPropertiesOutputReference
```

| **Name** | **Type** | **Description** |
| --- | --- | --- |
| <code><a href="#@cdktn/provider-awscc.sagemakerModelPackage.SagemakerModelPackageMetadataPropertiesOutputReference.Initializer.parameter.terraformResource">terraformResource</a></code> | <code>github.com/open-constructs/cdk-terrain-go/cdktn.IInterpolatingParent</code> | The parent resource. |
| <code><a href="#@cdktn/provider-awscc.sagemakerModelPackage.SagemakerModelPackageMetadataPropertiesOutputReference.Initializer.parameter.terraformAttribute">terraformAttribute</a></code> | <code>*string</code> | The attribute on the parent resource this class is referencing. |

---

##### `terraformResource`<sup>Required</sup> <a name="terraformResource" id="@cdktn/provider-awscc.sagemakerModelPackage.SagemakerModelPackageMetadataPropertiesOutputReference.Initializer.parameter.terraformResource"></a>

- *Type:* github.com/open-constructs/cdk-terrain-go/cdktn.IInterpolatingParent

The parent resource.

---

##### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-awscc.sagemakerModelPackage.SagemakerModelPackageMetadataPropertiesOutputReference.Initializer.parameter.terraformAttribute"></a>

- *Type:* *string

The attribute on the parent resource this class is referencing.

---

#### Methods <a name="Methods" id="Methods"></a>

| **Name** | **Description** |
| --- | --- |
| <code><a href="#@cdktn/provider-awscc.sagemakerModelPackage.SagemakerModelPackageMetadataPropertiesOutputReference.computeFqn">ComputeFqn</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.sagemakerModelPackage.SagemakerModelPackageMetadataPropertiesOutputReference.getAnyMapAttribute">GetAnyMapAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.sagemakerModelPackage.SagemakerModelPackageMetadataPropertiesOutputReference.getBooleanAttribute">GetBooleanAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.sagemakerModelPackage.SagemakerModelPackageMetadataPropertiesOutputReference.getBooleanMapAttribute">GetBooleanMapAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.sagemakerModelPackage.SagemakerModelPackageMetadataPropertiesOutputReference.getListAttribute">GetListAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.sagemakerModelPackage.SagemakerModelPackageMetadataPropertiesOutputReference.getNumberAttribute">GetNumberAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.sagemakerModelPackage.SagemakerModelPackageMetadataPropertiesOutputReference.getNumberListAttribute">GetNumberListAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.sagemakerModelPackage.SagemakerModelPackageMetadataPropertiesOutputReference.getNumberMapAttribute">GetNumberMapAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.sagemakerModelPackage.SagemakerModelPackageMetadataPropertiesOutputReference.getStringAttribute">GetStringAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.sagemakerModelPackage.SagemakerModelPackageMetadataPropertiesOutputReference.getStringMapAttribute">GetStringMapAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.sagemakerModelPackage.SagemakerModelPackageMetadataPropertiesOutputReference.interpolationForAttribute">InterpolationForAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.sagemakerModelPackage.SagemakerModelPackageMetadataPropertiesOutputReference.resolve">Resolve</a></code> | Produce the Token's value at resolution time. |
| <code><a href="#@cdktn/provider-awscc.sagemakerModelPackage.SagemakerModelPackageMetadataPropertiesOutputReference.toString">ToString</a></code> | Return a string representation of this resolvable object. |
| <code><a href="#@cdktn/provider-awscc.sagemakerModelPackage.SagemakerModelPackageMetadataPropertiesOutputReference.resetCommitId">ResetCommitId</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.sagemakerModelPackage.SagemakerModelPackageMetadataPropertiesOutputReference.resetGeneratedBy">ResetGeneratedBy</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.sagemakerModelPackage.SagemakerModelPackageMetadataPropertiesOutputReference.resetProjectId">ResetProjectId</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.sagemakerModelPackage.SagemakerModelPackageMetadataPropertiesOutputReference.resetRepository">ResetRepository</a></code> | *No description.* |

---

##### `ComputeFqn` <a name="ComputeFqn" id="@cdktn/provider-awscc.sagemakerModelPackage.SagemakerModelPackageMetadataPropertiesOutputReference.computeFqn"></a>

```go
func ComputeFqn() *string
```

##### `GetAnyMapAttribute` <a name="GetAnyMapAttribute" id="@cdktn/provider-awscc.sagemakerModelPackage.SagemakerModelPackageMetadataPropertiesOutputReference.getAnyMapAttribute"></a>

```go
func GetAnyMapAttribute(terraformAttribute *string) *map[string]interface{}
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-awscc.sagemakerModelPackage.SagemakerModelPackageMetadataPropertiesOutputReference.getAnyMapAttribute.parameter.terraformAttribute"></a>

- *Type:* *string

---

##### `GetBooleanAttribute` <a name="GetBooleanAttribute" id="@cdktn/provider-awscc.sagemakerModelPackage.SagemakerModelPackageMetadataPropertiesOutputReference.getBooleanAttribute"></a>

```go
func GetBooleanAttribute(terraformAttribute *string) IResolvable
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-awscc.sagemakerModelPackage.SagemakerModelPackageMetadataPropertiesOutputReference.getBooleanAttribute.parameter.terraformAttribute"></a>

- *Type:* *string

---

##### `GetBooleanMapAttribute` <a name="GetBooleanMapAttribute" id="@cdktn/provider-awscc.sagemakerModelPackage.SagemakerModelPackageMetadataPropertiesOutputReference.getBooleanMapAttribute"></a>

```go
func GetBooleanMapAttribute(terraformAttribute *string) *map[string]*bool
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-awscc.sagemakerModelPackage.SagemakerModelPackageMetadataPropertiesOutputReference.getBooleanMapAttribute.parameter.terraformAttribute"></a>

- *Type:* *string

---

##### `GetListAttribute` <a name="GetListAttribute" id="@cdktn/provider-awscc.sagemakerModelPackage.SagemakerModelPackageMetadataPropertiesOutputReference.getListAttribute"></a>

```go
func GetListAttribute(terraformAttribute *string) *[]*string
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-awscc.sagemakerModelPackage.SagemakerModelPackageMetadataPropertiesOutputReference.getListAttribute.parameter.terraformAttribute"></a>

- *Type:* *string

---

##### `GetNumberAttribute` <a name="GetNumberAttribute" id="@cdktn/provider-awscc.sagemakerModelPackage.SagemakerModelPackageMetadataPropertiesOutputReference.getNumberAttribute"></a>

```go
func GetNumberAttribute(terraformAttribute *string) *f64
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-awscc.sagemakerModelPackage.SagemakerModelPackageMetadataPropertiesOutputReference.getNumberAttribute.parameter.terraformAttribute"></a>

- *Type:* *string

---

##### `GetNumberListAttribute` <a name="GetNumberListAttribute" id="@cdktn/provider-awscc.sagemakerModelPackage.SagemakerModelPackageMetadataPropertiesOutputReference.getNumberListAttribute"></a>

```go
func GetNumberListAttribute(terraformAttribute *string) *[]*f64
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-awscc.sagemakerModelPackage.SagemakerModelPackageMetadataPropertiesOutputReference.getNumberListAttribute.parameter.terraformAttribute"></a>

- *Type:* *string

---

##### `GetNumberMapAttribute` <a name="GetNumberMapAttribute" id="@cdktn/provider-awscc.sagemakerModelPackage.SagemakerModelPackageMetadataPropertiesOutputReference.getNumberMapAttribute"></a>

```go
func GetNumberMapAttribute(terraformAttribute *string) *map[string]*f64
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-awscc.sagemakerModelPackage.SagemakerModelPackageMetadataPropertiesOutputReference.getNumberMapAttribute.parameter.terraformAttribute"></a>

- *Type:* *string

---

##### `GetStringAttribute` <a name="GetStringAttribute" id="@cdktn/provider-awscc.sagemakerModelPackage.SagemakerModelPackageMetadataPropertiesOutputReference.getStringAttribute"></a>

```go
func GetStringAttribute(terraformAttribute *string) *string
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-awscc.sagemakerModelPackage.SagemakerModelPackageMetadataPropertiesOutputReference.getStringAttribute.parameter.terraformAttribute"></a>

- *Type:* *string

---

##### `GetStringMapAttribute` <a name="GetStringMapAttribute" id="@cdktn/provider-awscc.sagemakerModelPackage.SagemakerModelPackageMetadataPropertiesOutputReference.getStringMapAttribute"></a>

```go
func GetStringMapAttribute(terraformAttribute *string) *map[string]*string
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-awscc.sagemakerModelPackage.SagemakerModelPackageMetadataPropertiesOutputReference.getStringMapAttribute.parameter.terraformAttribute"></a>

- *Type:* *string

---

##### `InterpolationForAttribute` <a name="InterpolationForAttribute" id="@cdktn/provider-awscc.sagemakerModelPackage.SagemakerModelPackageMetadataPropertiesOutputReference.interpolationForAttribute"></a>

```go
func InterpolationForAttribute(property *string) IResolvable
```

###### `property`<sup>Required</sup> <a name="property" id="@cdktn/provider-awscc.sagemakerModelPackage.SagemakerModelPackageMetadataPropertiesOutputReference.interpolationForAttribute.parameter.property"></a>

- *Type:* *string

---

##### `Resolve` <a name="Resolve" id="@cdktn/provider-awscc.sagemakerModelPackage.SagemakerModelPackageMetadataPropertiesOutputReference.resolve"></a>

```go
func Resolve(_context IResolveContext) interface{}
```

Produce the Token's value at resolution time.

###### `_context`<sup>Required</sup> <a name="_context" id="@cdktn/provider-awscc.sagemakerModelPackage.SagemakerModelPackageMetadataPropertiesOutputReference.resolve.parameter._context"></a>

- *Type:* github.com/open-constructs/cdk-terrain-go/cdktn.IResolveContext

---

##### `ToString` <a name="ToString" id="@cdktn/provider-awscc.sagemakerModelPackage.SagemakerModelPackageMetadataPropertiesOutputReference.toString"></a>

```go
func ToString() *string
```

Return a string representation of this resolvable object.

Returns a reversible string representation.

##### `ResetCommitId` <a name="ResetCommitId" id="@cdktn/provider-awscc.sagemakerModelPackage.SagemakerModelPackageMetadataPropertiesOutputReference.resetCommitId"></a>

```go
func ResetCommitId()
```

##### `ResetGeneratedBy` <a name="ResetGeneratedBy" id="@cdktn/provider-awscc.sagemakerModelPackage.SagemakerModelPackageMetadataPropertiesOutputReference.resetGeneratedBy"></a>

```go
func ResetGeneratedBy()
```

##### `ResetProjectId` <a name="ResetProjectId" id="@cdktn/provider-awscc.sagemakerModelPackage.SagemakerModelPackageMetadataPropertiesOutputReference.resetProjectId"></a>

```go
func ResetProjectId()
```

##### `ResetRepository` <a name="ResetRepository" id="@cdktn/provider-awscc.sagemakerModelPackage.SagemakerModelPackageMetadataPropertiesOutputReference.resetRepository"></a>

```go
func ResetRepository()
```


#### Properties <a name="Properties" id="Properties"></a>

| **Name** | **Type** | **Description** |
| --- | --- | --- |
| <code><a href="#@cdktn/provider-awscc.sagemakerModelPackage.SagemakerModelPackageMetadataPropertiesOutputReference.property.creationStack">CreationStack</a></code> | <code>*[]*string</code> | The creation stack of this resolvable which will be appended to errors thrown during resolution. |
| <code><a href="#@cdktn/provider-awscc.sagemakerModelPackage.SagemakerModelPackageMetadataPropertiesOutputReference.property.fqn">Fqn</a></code> | <code>*string</code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.sagemakerModelPackage.SagemakerModelPackageMetadataPropertiesOutputReference.property.commitIdInput">CommitIdInput</a></code> | <code>*string</code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.sagemakerModelPackage.SagemakerModelPackageMetadataPropertiesOutputReference.property.generatedByInput">GeneratedByInput</a></code> | <code>*string</code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.sagemakerModelPackage.SagemakerModelPackageMetadataPropertiesOutputReference.property.projectIdInput">ProjectIdInput</a></code> | <code>*string</code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.sagemakerModelPackage.SagemakerModelPackageMetadataPropertiesOutputReference.property.repositoryInput">RepositoryInput</a></code> | <code>*string</code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.sagemakerModelPackage.SagemakerModelPackageMetadataPropertiesOutputReference.property.commitId">CommitId</a></code> | <code>*string</code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.sagemakerModelPackage.SagemakerModelPackageMetadataPropertiesOutputReference.property.generatedBy">GeneratedBy</a></code> | <code>*string</code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.sagemakerModelPackage.SagemakerModelPackageMetadataPropertiesOutputReference.property.projectId">ProjectId</a></code> | <code>*string</code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.sagemakerModelPackage.SagemakerModelPackageMetadataPropertiesOutputReference.property.repository">Repository</a></code> | <code>*string</code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.sagemakerModelPackage.SagemakerModelPackageMetadataPropertiesOutputReference.property.internalValue">InternalValue</a></code> | <code>interface{}</code> | *No description.* |

---

##### `CreationStack`<sup>Required</sup> <a name="CreationStack" id="@cdktn/provider-awscc.sagemakerModelPackage.SagemakerModelPackageMetadataPropertiesOutputReference.property.creationStack"></a>

```go
func CreationStack() *[]*string
```

- *Type:* *[]*string

The creation stack of this resolvable which will be appended to errors thrown during resolution.

If this returns an empty array the stack will not be attached.

---

##### `Fqn`<sup>Required</sup> <a name="Fqn" id="@cdktn/provider-awscc.sagemakerModelPackage.SagemakerModelPackageMetadataPropertiesOutputReference.property.fqn"></a>

```go
func Fqn() *string
```

- *Type:* *string

---

##### `CommitIdInput`<sup>Optional</sup> <a name="CommitIdInput" id="@cdktn/provider-awscc.sagemakerModelPackage.SagemakerModelPackageMetadataPropertiesOutputReference.property.commitIdInput"></a>

```go
func CommitIdInput() *string
```

- *Type:* *string

---

##### `GeneratedByInput`<sup>Optional</sup> <a name="GeneratedByInput" id="@cdktn/provider-awscc.sagemakerModelPackage.SagemakerModelPackageMetadataPropertiesOutputReference.property.generatedByInput"></a>

```go
func GeneratedByInput() *string
```

- *Type:* *string

---

##### `ProjectIdInput`<sup>Optional</sup> <a name="ProjectIdInput" id="@cdktn/provider-awscc.sagemakerModelPackage.SagemakerModelPackageMetadataPropertiesOutputReference.property.projectIdInput"></a>

```go
func ProjectIdInput() *string
```

- *Type:* *string

---

##### `RepositoryInput`<sup>Optional</sup> <a name="RepositoryInput" id="@cdktn/provider-awscc.sagemakerModelPackage.SagemakerModelPackageMetadataPropertiesOutputReference.property.repositoryInput"></a>

```go
func RepositoryInput() *string
```

- *Type:* *string

---

##### `CommitId`<sup>Required</sup> <a name="CommitId" id="@cdktn/provider-awscc.sagemakerModelPackage.SagemakerModelPackageMetadataPropertiesOutputReference.property.commitId"></a>

```go
func CommitId() *string
```

- *Type:* *string

---

##### `GeneratedBy`<sup>Required</sup> <a name="GeneratedBy" id="@cdktn/provider-awscc.sagemakerModelPackage.SagemakerModelPackageMetadataPropertiesOutputReference.property.generatedBy"></a>

```go
func GeneratedBy() *string
```

- *Type:* *string

---

##### `ProjectId`<sup>Required</sup> <a name="ProjectId" id="@cdktn/provider-awscc.sagemakerModelPackage.SagemakerModelPackageMetadataPropertiesOutputReference.property.projectId"></a>

```go
func ProjectId() *string
```

- *Type:* *string

---

##### `Repository`<sup>Required</sup> <a name="Repository" id="@cdktn/provider-awscc.sagemakerModelPackage.SagemakerModelPackageMetadataPropertiesOutputReference.property.repository"></a>

```go
func Repository() *string
```

- *Type:* *string

---

##### `InternalValue`<sup>Optional</sup> <a name="InternalValue" id="@cdktn/provider-awscc.sagemakerModelPackage.SagemakerModelPackageMetadataPropertiesOutputReference.property.internalValue"></a>

```go
func InternalValue() interface{}
```

- *Type:* interface{}

---


### SagemakerModelPackageModelCardOutputReference <a name="SagemakerModelPackageModelCardOutputReference" id="@cdktn/provider-awscc.sagemakerModelPackage.SagemakerModelPackageModelCardOutputReference"></a>

#### Initializers <a name="Initializers" id="@cdktn/provider-awscc.sagemakerModelPackage.SagemakerModelPackageModelCardOutputReference.Initializer"></a>

```go
import "github.com/cdktn-io/cdktn-provider-awscc-go/sagemaker/v3/sagemakermodelpackage"

sagemakermodelpackage.NewSagemakerModelPackageModelCardOutputReference(terraformResource IInterpolatingParent, terraformAttribute *string) SagemakerModelPackageModelCardOutputReference
```

| **Name** | **Type** | **Description** |
| --- | --- | --- |
| <code><a href="#@cdktn/provider-awscc.sagemakerModelPackage.SagemakerModelPackageModelCardOutputReference.Initializer.parameter.terraformResource">terraformResource</a></code> | <code>github.com/open-constructs/cdk-terrain-go/cdktn.IInterpolatingParent</code> | The parent resource. |
| <code><a href="#@cdktn/provider-awscc.sagemakerModelPackage.SagemakerModelPackageModelCardOutputReference.Initializer.parameter.terraformAttribute">terraformAttribute</a></code> | <code>*string</code> | The attribute on the parent resource this class is referencing. |

---

##### `terraformResource`<sup>Required</sup> <a name="terraformResource" id="@cdktn/provider-awscc.sagemakerModelPackage.SagemakerModelPackageModelCardOutputReference.Initializer.parameter.terraformResource"></a>

- *Type:* github.com/open-constructs/cdk-terrain-go/cdktn.IInterpolatingParent

The parent resource.

---

##### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-awscc.sagemakerModelPackage.SagemakerModelPackageModelCardOutputReference.Initializer.parameter.terraformAttribute"></a>

- *Type:* *string

The attribute on the parent resource this class is referencing.

---

#### Methods <a name="Methods" id="Methods"></a>

| **Name** | **Description** |
| --- | --- |
| <code><a href="#@cdktn/provider-awscc.sagemakerModelPackage.SagemakerModelPackageModelCardOutputReference.computeFqn">ComputeFqn</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.sagemakerModelPackage.SagemakerModelPackageModelCardOutputReference.getAnyMapAttribute">GetAnyMapAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.sagemakerModelPackage.SagemakerModelPackageModelCardOutputReference.getBooleanAttribute">GetBooleanAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.sagemakerModelPackage.SagemakerModelPackageModelCardOutputReference.getBooleanMapAttribute">GetBooleanMapAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.sagemakerModelPackage.SagemakerModelPackageModelCardOutputReference.getListAttribute">GetListAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.sagemakerModelPackage.SagemakerModelPackageModelCardOutputReference.getNumberAttribute">GetNumberAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.sagemakerModelPackage.SagemakerModelPackageModelCardOutputReference.getNumberListAttribute">GetNumberListAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.sagemakerModelPackage.SagemakerModelPackageModelCardOutputReference.getNumberMapAttribute">GetNumberMapAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.sagemakerModelPackage.SagemakerModelPackageModelCardOutputReference.getStringAttribute">GetStringAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.sagemakerModelPackage.SagemakerModelPackageModelCardOutputReference.getStringMapAttribute">GetStringMapAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.sagemakerModelPackage.SagemakerModelPackageModelCardOutputReference.interpolationForAttribute">InterpolationForAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.sagemakerModelPackage.SagemakerModelPackageModelCardOutputReference.resolve">Resolve</a></code> | Produce the Token's value at resolution time. |
| <code><a href="#@cdktn/provider-awscc.sagemakerModelPackage.SagemakerModelPackageModelCardOutputReference.toString">ToString</a></code> | Return a string representation of this resolvable object. |
| <code><a href="#@cdktn/provider-awscc.sagemakerModelPackage.SagemakerModelPackageModelCardOutputReference.resetModelCardContent">ResetModelCardContent</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.sagemakerModelPackage.SagemakerModelPackageModelCardOutputReference.resetModelCardStatus">ResetModelCardStatus</a></code> | *No description.* |

---

##### `ComputeFqn` <a name="ComputeFqn" id="@cdktn/provider-awscc.sagemakerModelPackage.SagemakerModelPackageModelCardOutputReference.computeFqn"></a>

```go
func ComputeFqn() *string
```

##### `GetAnyMapAttribute` <a name="GetAnyMapAttribute" id="@cdktn/provider-awscc.sagemakerModelPackage.SagemakerModelPackageModelCardOutputReference.getAnyMapAttribute"></a>

```go
func GetAnyMapAttribute(terraformAttribute *string) *map[string]interface{}
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-awscc.sagemakerModelPackage.SagemakerModelPackageModelCardOutputReference.getAnyMapAttribute.parameter.terraformAttribute"></a>

- *Type:* *string

---

##### `GetBooleanAttribute` <a name="GetBooleanAttribute" id="@cdktn/provider-awscc.sagemakerModelPackage.SagemakerModelPackageModelCardOutputReference.getBooleanAttribute"></a>

```go
func GetBooleanAttribute(terraformAttribute *string) IResolvable
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-awscc.sagemakerModelPackage.SagemakerModelPackageModelCardOutputReference.getBooleanAttribute.parameter.terraformAttribute"></a>

- *Type:* *string

---

##### `GetBooleanMapAttribute` <a name="GetBooleanMapAttribute" id="@cdktn/provider-awscc.sagemakerModelPackage.SagemakerModelPackageModelCardOutputReference.getBooleanMapAttribute"></a>

```go
func GetBooleanMapAttribute(terraformAttribute *string) *map[string]*bool
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-awscc.sagemakerModelPackage.SagemakerModelPackageModelCardOutputReference.getBooleanMapAttribute.parameter.terraformAttribute"></a>

- *Type:* *string

---

##### `GetListAttribute` <a name="GetListAttribute" id="@cdktn/provider-awscc.sagemakerModelPackage.SagemakerModelPackageModelCardOutputReference.getListAttribute"></a>

```go
func GetListAttribute(terraformAttribute *string) *[]*string
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-awscc.sagemakerModelPackage.SagemakerModelPackageModelCardOutputReference.getListAttribute.parameter.terraformAttribute"></a>

- *Type:* *string

---

##### `GetNumberAttribute` <a name="GetNumberAttribute" id="@cdktn/provider-awscc.sagemakerModelPackage.SagemakerModelPackageModelCardOutputReference.getNumberAttribute"></a>

```go
func GetNumberAttribute(terraformAttribute *string) *f64
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-awscc.sagemakerModelPackage.SagemakerModelPackageModelCardOutputReference.getNumberAttribute.parameter.terraformAttribute"></a>

- *Type:* *string

---

##### `GetNumberListAttribute` <a name="GetNumberListAttribute" id="@cdktn/provider-awscc.sagemakerModelPackage.SagemakerModelPackageModelCardOutputReference.getNumberListAttribute"></a>

```go
func GetNumberListAttribute(terraformAttribute *string) *[]*f64
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-awscc.sagemakerModelPackage.SagemakerModelPackageModelCardOutputReference.getNumberListAttribute.parameter.terraformAttribute"></a>

- *Type:* *string

---

##### `GetNumberMapAttribute` <a name="GetNumberMapAttribute" id="@cdktn/provider-awscc.sagemakerModelPackage.SagemakerModelPackageModelCardOutputReference.getNumberMapAttribute"></a>

```go
func GetNumberMapAttribute(terraformAttribute *string) *map[string]*f64
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-awscc.sagemakerModelPackage.SagemakerModelPackageModelCardOutputReference.getNumberMapAttribute.parameter.terraformAttribute"></a>

- *Type:* *string

---

##### `GetStringAttribute` <a name="GetStringAttribute" id="@cdktn/provider-awscc.sagemakerModelPackage.SagemakerModelPackageModelCardOutputReference.getStringAttribute"></a>

```go
func GetStringAttribute(terraformAttribute *string) *string
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-awscc.sagemakerModelPackage.SagemakerModelPackageModelCardOutputReference.getStringAttribute.parameter.terraformAttribute"></a>

- *Type:* *string

---

##### `GetStringMapAttribute` <a name="GetStringMapAttribute" id="@cdktn/provider-awscc.sagemakerModelPackage.SagemakerModelPackageModelCardOutputReference.getStringMapAttribute"></a>

```go
func GetStringMapAttribute(terraformAttribute *string) *map[string]*string
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-awscc.sagemakerModelPackage.SagemakerModelPackageModelCardOutputReference.getStringMapAttribute.parameter.terraformAttribute"></a>

- *Type:* *string

---

##### `InterpolationForAttribute` <a name="InterpolationForAttribute" id="@cdktn/provider-awscc.sagemakerModelPackage.SagemakerModelPackageModelCardOutputReference.interpolationForAttribute"></a>

```go
func InterpolationForAttribute(property *string) IResolvable
```

###### `property`<sup>Required</sup> <a name="property" id="@cdktn/provider-awscc.sagemakerModelPackage.SagemakerModelPackageModelCardOutputReference.interpolationForAttribute.parameter.property"></a>

- *Type:* *string

---

##### `Resolve` <a name="Resolve" id="@cdktn/provider-awscc.sagemakerModelPackage.SagemakerModelPackageModelCardOutputReference.resolve"></a>

```go
func Resolve(_context IResolveContext) interface{}
```

Produce the Token's value at resolution time.

###### `_context`<sup>Required</sup> <a name="_context" id="@cdktn/provider-awscc.sagemakerModelPackage.SagemakerModelPackageModelCardOutputReference.resolve.parameter._context"></a>

- *Type:* github.com/open-constructs/cdk-terrain-go/cdktn.IResolveContext

---

##### `ToString` <a name="ToString" id="@cdktn/provider-awscc.sagemakerModelPackage.SagemakerModelPackageModelCardOutputReference.toString"></a>

```go
func ToString() *string
```

Return a string representation of this resolvable object.

Returns a reversible string representation.

##### `ResetModelCardContent` <a name="ResetModelCardContent" id="@cdktn/provider-awscc.sagemakerModelPackage.SagemakerModelPackageModelCardOutputReference.resetModelCardContent"></a>

```go
func ResetModelCardContent()
```

##### `ResetModelCardStatus` <a name="ResetModelCardStatus" id="@cdktn/provider-awscc.sagemakerModelPackage.SagemakerModelPackageModelCardOutputReference.resetModelCardStatus"></a>

```go
func ResetModelCardStatus()
```


#### Properties <a name="Properties" id="Properties"></a>

| **Name** | **Type** | **Description** |
| --- | --- | --- |
| <code><a href="#@cdktn/provider-awscc.sagemakerModelPackage.SagemakerModelPackageModelCardOutputReference.property.creationStack">CreationStack</a></code> | <code>*[]*string</code> | The creation stack of this resolvable which will be appended to errors thrown during resolution. |
| <code><a href="#@cdktn/provider-awscc.sagemakerModelPackage.SagemakerModelPackageModelCardOutputReference.property.fqn">Fqn</a></code> | <code>*string</code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.sagemakerModelPackage.SagemakerModelPackageModelCardOutputReference.property.modelCardContentInput">ModelCardContentInput</a></code> | <code>*string</code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.sagemakerModelPackage.SagemakerModelPackageModelCardOutputReference.property.modelCardStatusInput">ModelCardStatusInput</a></code> | <code>*string</code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.sagemakerModelPackage.SagemakerModelPackageModelCardOutputReference.property.modelCardContent">ModelCardContent</a></code> | <code>*string</code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.sagemakerModelPackage.SagemakerModelPackageModelCardOutputReference.property.modelCardStatus">ModelCardStatus</a></code> | <code>*string</code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.sagemakerModelPackage.SagemakerModelPackageModelCardOutputReference.property.internalValue">InternalValue</a></code> | <code>interface{}</code> | *No description.* |

---

##### `CreationStack`<sup>Required</sup> <a name="CreationStack" id="@cdktn/provider-awscc.sagemakerModelPackage.SagemakerModelPackageModelCardOutputReference.property.creationStack"></a>

```go
func CreationStack() *[]*string
```

- *Type:* *[]*string

The creation stack of this resolvable which will be appended to errors thrown during resolution.

If this returns an empty array the stack will not be attached.

---

##### `Fqn`<sup>Required</sup> <a name="Fqn" id="@cdktn/provider-awscc.sagemakerModelPackage.SagemakerModelPackageModelCardOutputReference.property.fqn"></a>

```go
func Fqn() *string
```

- *Type:* *string

---

##### `ModelCardContentInput`<sup>Optional</sup> <a name="ModelCardContentInput" id="@cdktn/provider-awscc.sagemakerModelPackage.SagemakerModelPackageModelCardOutputReference.property.modelCardContentInput"></a>

```go
func ModelCardContentInput() *string
```

- *Type:* *string

---

##### `ModelCardStatusInput`<sup>Optional</sup> <a name="ModelCardStatusInput" id="@cdktn/provider-awscc.sagemakerModelPackage.SagemakerModelPackageModelCardOutputReference.property.modelCardStatusInput"></a>

```go
func ModelCardStatusInput() *string
```

- *Type:* *string

---

##### `ModelCardContent`<sup>Required</sup> <a name="ModelCardContent" id="@cdktn/provider-awscc.sagemakerModelPackage.SagemakerModelPackageModelCardOutputReference.property.modelCardContent"></a>

```go
func ModelCardContent() *string
```

- *Type:* *string

---

##### `ModelCardStatus`<sup>Required</sup> <a name="ModelCardStatus" id="@cdktn/provider-awscc.sagemakerModelPackage.SagemakerModelPackageModelCardOutputReference.property.modelCardStatus"></a>

```go
func ModelCardStatus() *string
```

- *Type:* *string

---

##### `InternalValue`<sup>Optional</sup> <a name="InternalValue" id="@cdktn/provider-awscc.sagemakerModelPackage.SagemakerModelPackageModelCardOutputReference.property.internalValue"></a>

```go
func InternalValue() interface{}
```

- *Type:* interface{}

---


### SagemakerModelPackageModelMetricsBiasOutputReference <a name="SagemakerModelPackageModelMetricsBiasOutputReference" id="@cdktn/provider-awscc.sagemakerModelPackage.SagemakerModelPackageModelMetricsBiasOutputReference"></a>

#### Initializers <a name="Initializers" id="@cdktn/provider-awscc.sagemakerModelPackage.SagemakerModelPackageModelMetricsBiasOutputReference.Initializer"></a>

```go
import "github.com/cdktn-io/cdktn-provider-awscc-go/sagemaker/v3/sagemakermodelpackage"

sagemakermodelpackage.NewSagemakerModelPackageModelMetricsBiasOutputReference(terraformResource IInterpolatingParent, terraformAttribute *string) SagemakerModelPackageModelMetricsBiasOutputReference
```

| **Name** | **Type** | **Description** |
| --- | --- | --- |
| <code><a href="#@cdktn/provider-awscc.sagemakerModelPackage.SagemakerModelPackageModelMetricsBiasOutputReference.Initializer.parameter.terraformResource">terraformResource</a></code> | <code>github.com/open-constructs/cdk-terrain-go/cdktn.IInterpolatingParent</code> | The parent resource. |
| <code><a href="#@cdktn/provider-awscc.sagemakerModelPackage.SagemakerModelPackageModelMetricsBiasOutputReference.Initializer.parameter.terraformAttribute">terraformAttribute</a></code> | <code>*string</code> | The attribute on the parent resource this class is referencing. |

---

##### `terraformResource`<sup>Required</sup> <a name="terraformResource" id="@cdktn/provider-awscc.sagemakerModelPackage.SagemakerModelPackageModelMetricsBiasOutputReference.Initializer.parameter.terraformResource"></a>

- *Type:* github.com/open-constructs/cdk-terrain-go/cdktn.IInterpolatingParent

The parent resource.

---

##### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-awscc.sagemakerModelPackage.SagemakerModelPackageModelMetricsBiasOutputReference.Initializer.parameter.terraformAttribute"></a>

- *Type:* *string

The attribute on the parent resource this class is referencing.

---

#### Methods <a name="Methods" id="Methods"></a>

| **Name** | **Description** |
| --- | --- |
| <code><a href="#@cdktn/provider-awscc.sagemakerModelPackage.SagemakerModelPackageModelMetricsBiasOutputReference.computeFqn">ComputeFqn</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.sagemakerModelPackage.SagemakerModelPackageModelMetricsBiasOutputReference.getAnyMapAttribute">GetAnyMapAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.sagemakerModelPackage.SagemakerModelPackageModelMetricsBiasOutputReference.getBooleanAttribute">GetBooleanAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.sagemakerModelPackage.SagemakerModelPackageModelMetricsBiasOutputReference.getBooleanMapAttribute">GetBooleanMapAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.sagemakerModelPackage.SagemakerModelPackageModelMetricsBiasOutputReference.getListAttribute">GetListAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.sagemakerModelPackage.SagemakerModelPackageModelMetricsBiasOutputReference.getNumberAttribute">GetNumberAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.sagemakerModelPackage.SagemakerModelPackageModelMetricsBiasOutputReference.getNumberListAttribute">GetNumberListAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.sagemakerModelPackage.SagemakerModelPackageModelMetricsBiasOutputReference.getNumberMapAttribute">GetNumberMapAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.sagemakerModelPackage.SagemakerModelPackageModelMetricsBiasOutputReference.getStringAttribute">GetStringAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.sagemakerModelPackage.SagemakerModelPackageModelMetricsBiasOutputReference.getStringMapAttribute">GetStringMapAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.sagemakerModelPackage.SagemakerModelPackageModelMetricsBiasOutputReference.interpolationForAttribute">InterpolationForAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.sagemakerModelPackage.SagemakerModelPackageModelMetricsBiasOutputReference.resolve">Resolve</a></code> | Produce the Token's value at resolution time. |
| <code><a href="#@cdktn/provider-awscc.sagemakerModelPackage.SagemakerModelPackageModelMetricsBiasOutputReference.toString">ToString</a></code> | Return a string representation of this resolvable object. |
| <code><a href="#@cdktn/provider-awscc.sagemakerModelPackage.SagemakerModelPackageModelMetricsBiasOutputReference.putPostTrainingReport">PutPostTrainingReport</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.sagemakerModelPackage.SagemakerModelPackageModelMetricsBiasOutputReference.putPreTrainingReport">PutPreTrainingReport</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.sagemakerModelPackage.SagemakerModelPackageModelMetricsBiasOutputReference.putReport">PutReport</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.sagemakerModelPackage.SagemakerModelPackageModelMetricsBiasOutputReference.resetPostTrainingReport">ResetPostTrainingReport</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.sagemakerModelPackage.SagemakerModelPackageModelMetricsBiasOutputReference.resetPreTrainingReport">ResetPreTrainingReport</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.sagemakerModelPackage.SagemakerModelPackageModelMetricsBiasOutputReference.resetReport">ResetReport</a></code> | *No description.* |

---

##### `ComputeFqn` <a name="ComputeFqn" id="@cdktn/provider-awscc.sagemakerModelPackage.SagemakerModelPackageModelMetricsBiasOutputReference.computeFqn"></a>

```go
func ComputeFqn() *string
```

##### `GetAnyMapAttribute` <a name="GetAnyMapAttribute" id="@cdktn/provider-awscc.sagemakerModelPackage.SagemakerModelPackageModelMetricsBiasOutputReference.getAnyMapAttribute"></a>

```go
func GetAnyMapAttribute(terraformAttribute *string) *map[string]interface{}
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-awscc.sagemakerModelPackage.SagemakerModelPackageModelMetricsBiasOutputReference.getAnyMapAttribute.parameter.terraformAttribute"></a>

- *Type:* *string

---

##### `GetBooleanAttribute` <a name="GetBooleanAttribute" id="@cdktn/provider-awscc.sagemakerModelPackage.SagemakerModelPackageModelMetricsBiasOutputReference.getBooleanAttribute"></a>

```go
func GetBooleanAttribute(terraformAttribute *string) IResolvable
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-awscc.sagemakerModelPackage.SagemakerModelPackageModelMetricsBiasOutputReference.getBooleanAttribute.parameter.terraformAttribute"></a>

- *Type:* *string

---

##### `GetBooleanMapAttribute` <a name="GetBooleanMapAttribute" id="@cdktn/provider-awscc.sagemakerModelPackage.SagemakerModelPackageModelMetricsBiasOutputReference.getBooleanMapAttribute"></a>

```go
func GetBooleanMapAttribute(terraformAttribute *string) *map[string]*bool
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-awscc.sagemakerModelPackage.SagemakerModelPackageModelMetricsBiasOutputReference.getBooleanMapAttribute.parameter.terraformAttribute"></a>

- *Type:* *string

---

##### `GetListAttribute` <a name="GetListAttribute" id="@cdktn/provider-awscc.sagemakerModelPackage.SagemakerModelPackageModelMetricsBiasOutputReference.getListAttribute"></a>

```go
func GetListAttribute(terraformAttribute *string) *[]*string
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-awscc.sagemakerModelPackage.SagemakerModelPackageModelMetricsBiasOutputReference.getListAttribute.parameter.terraformAttribute"></a>

- *Type:* *string

---

##### `GetNumberAttribute` <a name="GetNumberAttribute" id="@cdktn/provider-awscc.sagemakerModelPackage.SagemakerModelPackageModelMetricsBiasOutputReference.getNumberAttribute"></a>

```go
func GetNumberAttribute(terraformAttribute *string) *f64
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-awscc.sagemakerModelPackage.SagemakerModelPackageModelMetricsBiasOutputReference.getNumberAttribute.parameter.terraformAttribute"></a>

- *Type:* *string

---

##### `GetNumberListAttribute` <a name="GetNumberListAttribute" id="@cdktn/provider-awscc.sagemakerModelPackage.SagemakerModelPackageModelMetricsBiasOutputReference.getNumberListAttribute"></a>

```go
func GetNumberListAttribute(terraformAttribute *string) *[]*f64
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-awscc.sagemakerModelPackage.SagemakerModelPackageModelMetricsBiasOutputReference.getNumberListAttribute.parameter.terraformAttribute"></a>

- *Type:* *string

---

##### `GetNumberMapAttribute` <a name="GetNumberMapAttribute" id="@cdktn/provider-awscc.sagemakerModelPackage.SagemakerModelPackageModelMetricsBiasOutputReference.getNumberMapAttribute"></a>

```go
func GetNumberMapAttribute(terraformAttribute *string) *map[string]*f64
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-awscc.sagemakerModelPackage.SagemakerModelPackageModelMetricsBiasOutputReference.getNumberMapAttribute.parameter.terraformAttribute"></a>

- *Type:* *string

---

##### `GetStringAttribute` <a name="GetStringAttribute" id="@cdktn/provider-awscc.sagemakerModelPackage.SagemakerModelPackageModelMetricsBiasOutputReference.getStringAttribute"></a>

```go
func GetStringAttribute(terraformAttribute *string) *string
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-awscc.sagemakerModelPackage.SagemakerModelPackageModelMetricsBiasOutputReference.getStringAttribute.parameter.terraformAttribute"></a>

- *Type:* *string

---

##### `GetStringMapAttribute` <a name="GetStringMapAttribute" id="@cdktn/provider-awscc.sagemakerModelPackage.SagemakerModelPackageModelMetricsBiasOutputReference.getStringMapAttribute"></a>

```go
func GetStringMapAttribute(terraformAttribute *string) *map[string]*string
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-awscc.sagemakerModelPackage.SagemakerModelPackageModelMetricsBiasOutputReference.getStringMapAttribute.parameter.terraformAttribute"></a>

- *Type:* *string

---

##### `InterpolationForAttribute` <a name="InterpolationForAttribute" id="@cdktn/provider-awscc.sagemakerModelPackage.SagemakerModelPackageModelMetricsBiasOutputReference.interpolationForAttribute"></a>

```go
func InterpolationForAttribute(property *string) IResolvable
```

###### `property`<sup>Required</sup> <a name="property" id="@cdktn/provider-awscc.sagemakerModelPackage.SagemakerModelPackageModelMetricsBiasOutputReference.interpolationForAttribute.parameter.property"></a>

- *Type:* *string

---

##### `Resolve` <a name="Resolve" id="@cdktn/provider-awscc.sagemakerModelPackage.SagemakerModelPackageModelMetricsBiasOutputReference.resolve"></a>

```go
func Resolve(_context IResolveContext) interface{}
```

Produce the Token's value at resolution time.

###### `_context`<sup>Required</sup> <a name="_context" id="@cdktn/provider-awscc.sagemakerModelPackage.SagemakerModelPackageModelMetricsBiasOutputReference.resolve.parameter._context"></a>

- *Type:* github.com/open-constructs/cdk-terrain-go/cdktn.IResolveContext

---

##### `ToString` <a name="ToString" id="@cdktn/provider-awscc.sagemakerModelPackage.SagemakerModelPackageModelMetricsBiasOutputReference.toString"></a>

```go
func ToString() *string
```

Return a string representation of this resolvable object.

Returns a reversible string representation.

##### `PutPostTrainingReport` <a name="PutPostTrainingReport" id="@cdktn/provider-awscc.sagemakerModelPackage.SagemakerModelPackageModelMetricsBiasOutputReference.putPostTrainingReport"></a>

```go
func PutPostTrainingReport(value SagemakerModelPackageModelMetricsBiasPostTrainingReport)
```

###### `value`<sup>Required</sup> <a name="value" id="@cdktn/provider-awscc.sagemakerModelPackage.SagemakerModelPackageModelMetricsBiasOutputReference.putPostTrainingReport.parameter.value"></a>

- *Type:* <a href="#@cdktn/provider-awscc.sagemakerModelPackage.SagemakerModelPackageModelMetricsBiasPostTrainingReport">SagemakerModelPackageModelMetricsBiasPostTrainingReport</a>

---

##### `PutPreTrainingReport` <a name="PutPreTrainingReport" id="@cdktn/provider-awscc.sagemakerModelPackage.SagemakerModelPackageModelMetricsBiasOutputReference.putPreTrainingReport"></a>

```go
func PutPreTrainingReport(value SagemakerModelPackageModelMetricsBiasPreTrainingReport)
```

###### `value`<sup>Required</sup> <a name="value" id="@cdktn/provider-awscc.sagemakerModelPackage.SagemakerModelPackageModelMetricsBiasOutputReference.putPreTrainingReport.parameter.value"></a>

- *Type:* <a href="#@cdktn/provider-awscc.sagemakerModelPackage.SagemakerModelPackageModelMetricsBiasPreTrainingReport">SagemakerModelPackageModelMetricsBiasPreTrainingReport</a>

---

##### `PutReport` <a name="PutReport" id="@cdktn/provider-awscc.sagemakerModelPackage.SagemakerModelPackageModelMetricsBiasOutputReference.putReport"></a>

```go
func PutReport(value SagemakerModelPackageModelMetricsBiasReport)
```

###### `value`<sup>Required</sup> <a name="value" id="@cdktn/provider-awscc.sagemakerModelPackage.SagemakerModelPackageModelMetricsBiasOutputReference.putReport.parameter.value"></a>

- *Type:* <a href="#@cdktn/provider-awscc.sagemakerModelPackage.SagemakerModelPackageModelMetricsBiasReport">SagemakerModelPackageModelMetricsBiasReport</a>

---

##### `ResetPostTrainingReport` <a name="ResetPostTrainingReport" id="@cdktn/provider-awscc.sagemakerModelPackage.SagemakerModelPackageModelMetricsBiasOutputReference.resetPostTrainingReport"></a>

```go
func ResetPostTrainingReport()
```

##### `ResetPreTrainingReport` <a name="ResetPreTrainingReport" id="@cdktn/provider-awscc.sagemakerModelPackage.SagemakerModelPackageModelMetricsBiasOutputReference.resetPreTrainingReport"></a>

```go
func ResetPreTrainingReport()
```

##### `ResetReport` <a name="ResetReport" id="@cdktn/provider-awscc.sagemakerModelPackage.SagemakerModelPackageModelMetricsBiasOutputReference.resetReport"></a>

```go
func ResetReport()
```


#### Properties <a name="Properties" id="Properties"></a>

| **Name** | **Type** | **Description** |
| --- | --- | --- |
| <code><a href="#@cdktn/provider-awscc.sagemakerModelPackage.SagemakerModelPackageModelMetricsBiasOutputReference.property.creationStack">CreationStack</a></code> | <code>*[]*string</code> | The creation stack of this resolvable which will be appended to errors thrown during resolution. |
| <code><a href="#@cdktn/provider-awscc.sagemakerModelPackage.SagemakerModelPackageModelMetricsBiasOutputReference.property.fqn">Fqn</a></code> | <code>*string</code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.sagemakerModelPackage.SagemakerModelPackageModelMetricsBiasOutputReference.property.postTrainingReport">PostTrainingReport</a></code> | <code><a href="#@cdktn/provider-awscc.sagemakerModelPackage.SagemakerModelPackageModelMetricsBiasReportOutputReference">SagemakerModelPackageModelMetricsBiasReportOutputReference</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.sagemakerModelPackage.SagemakerModelPackageModelMetricsBiasOutputReference.property.preTrainingReport">PreTrainingReport</a></code> | <code><a href="#@cdktn/provider-awscc.sagemakerModelPackage.SagemakerModelPackageModelMetricsBiasReportOutputReference">SagemakerModelPackageModelMetricsBiasReportOutputReference</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.sagemakerModelPackage.SagemakerModelPackageModelMetricsBiasOutputReference.property.report">Report</a></code> | <code><a href="#@cdktn/provider-awscc.sagemakerModelPackage.SagemakerModelPackageModelMetricsBiasReportOutputReference">SagemakerModelPackageModelMetricsBiasReportOutputReference</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.sagemakerModelPackage.SagemakerModelPackageModelMetricsBiasOutputReference.property.postTrainingReportInput">PostTrainingReportInput</a></code> | <code>interface{}</code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.sagemakerModelPackage.SagemakerModelPackageModelMetricsBiasOutputReference.property.preTrainingReportInput">PreTrainingReportInput</a></code> | <code>interface{}</code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.sagemakerModelPackage.SagemakerModelPackageModelMetricsBiasOutputReference.property.reportInput">ReportInput</a></code> | <code>interface{}</code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.sagemakerModelPackage.SagemakerModelPackageModelMetricsBiasOutputReference.property.internalValue">InternalValue</a></code> | <code>interface{}</code> | *No description.* |

---

##### `CreationStack`<sup>Required</sup> <a name="CreationStack" id="@cdktn/provider-awscc.sagemakerModelPackage.SagemakerModelPackageModelMetricsBiasOutputReference.property.creationStack"></a>

```go
func CreationStack() *[]*string
```

- *Type:* *[]*string

The creation stack of this resolvable which will be appended to errors thrown during resolution.

If this returns an empty array the stack will not be attached.

---

##### `Fqn`<sup>Required</sup> <a name="Fqn" id="@cdktn/provider-awscc.sagemakerModelPackage.SagemakerModelPackageModelMetricsBiasOutputReference.property.fqn"></a>

```go
func Fqn() *string
```

- *Type:* *string

---

##### `PostTrainingReport`<sup>Required</sup> <a name="PostTrainingReport" id="@cdktn/provider-awscc.sagemakerModelPackage.SagemakerModelPackageModelMetricsBiasOutputReference.property.postTrainingReport"></a>

```go
func PostTrainingReport() SagemakerModelPackageModelMetricsBiasReportOutputReference
```

- *Type:* <a href="#@cdktn/provider-awscc.sagemakerModelPackage.SagemakerModelPackageModelMetricsBiasReportOutputReference">SagemakerModelPackageModelMetricsBiasReportOutputReference</a>

---

##### `PreTrainingReport`<sup>Required</sup> <a name="PreTrainingReport" id="@cdktn/provider-awscc.sagemakerModelPackage.SagemakerModelPackageModelMetricsBiasOutputReference.property.preTrainingReport"></a>

```go
func PreTrainingReport() SagemakerModelPackageModelMetricsBiasReportOutputReference
```

- *Type:* <a href="#@cdktn/provider-awscc.sagemakerModelPackage.SagemakerModelPackageModelMetricsBiasReportOutputReference">SagemakerModelPackageModelMetricsBiasReportOutputReference</a>

---

##### `Report`<sup>Required</sup> <a name="Report" id="@cdktn/provider-awscc.sagemakerModelPackage.SagemakerModelPackageModelMetricsBiasOutputReference.property.report"></a>

```go
func Report() SagemakerModelPackageModelMetricsBiasReportOutputReference
```

- *Type:* <a href="#@cdktn/provider-awscc.sagemakerModelPackage.SagemakerModelPackageModelMetricsBiasReportOutputReference">SagemakerModelPackageModelMetricsBiasReportOutputReference</a>

---

##### `PostTrainingReportInput`<sup>Optional</sup> <a name="PostTrainingReportInput" id="@cdktn/provider-awscc.sagemakerModelPackage.SagemakerModelPackageModelMetricsBiasOutputReference.property.postTrainingReportInput"></a>

```go
func PostTrainingReportInput() interface{}
```

- *Type:* interface{}

---

##### `PreTrainingReportInput`<sup>Optional</sup> <a name="PreTrainingReportInput" id="@cdktn/provider-awscc.sagemakerModelPackage.SagemakerModelPackageModelMetricsBiasOutputReference.property.preTrainingReportInput"></a>

```go
func PreTrainingReportInput() interface{}
```

- *Type:* interface{}

---

##### `ReportInput`<sup>Optional</sup> <a name="ReportInput" id="@cdktn/provider-awscc.sagemakerModelPackage.SagemakerModelPackageModelMetricsBiasOutputReference.property.reportInput"></a>

```go
func ReportInput() interface{}
```

- *Type:* interface{}

---

##### `InternalValue`<sup>Optional</sup> <a name="InternalValue" id="@cdktn/provider-awscc.sagemakerModelPackage.SagemakerModelPackageModelMetricsBiasOutputReference.property.internalValue"></a>

```go
func InternalValue() interface{}
```

- *Type:* interface{}

---


### SagemakerModelPackageModelMetricsBiasReportOutputReference <a name="SagemakerModelPackageModelMetricsBiasReportOutputReference" id="@cdktn/provider-awscc.sagemakerModelPackage.SagemakerModelPackageModelMetricsBiasReportOutputReference"></a>

#### Initializers <a name="Initializers" id="@cdktn/provider-awscc.sagemakerModelPackage.SagemakerModelPackageModelMetricsBiasReportOutputReference.Initializer"></a>

```go
import "github.com/cdktn-io/cdktn-provider-awscc-go/sagemaker/v3/sagemakermodelpackage"

sagemakermodelpackage.NewSagemakerModelPackageModelMetricsBiasReportOutputReference(terraformResource IInterpolatingParent, terraformAttribute *string) SagemakerModelPackageModelMetricsBiasReportOutputReference
```

| **Name** | **Type** | **Description** |
| --- | --- | --- |
| <code><a href="#@cdktn/provider-awscc.sagemakerModelPackage.SagemakerModelPackageModelMetricsBiasReportOutputReference.Initializer.parameter.terraformResource">terraformResource</a></code> | <code>github.com/open-constructs/cdk-terrain-go/cdktn.IInterpolatingParent</code> | The parent resource. |
| <code><a href="#@cdktn/provider-awscc.sagemakerModelPackage.SagemakerModelPackageModelMetricsBiasReportOutputReference.Initializer.parameter.terraformAttribute">terraformAttribute</a></code> | <code>*string</code> | The attribute on the parent resource this class is referencing. |

---

##### `terraformResource`<sup>Required</sup> <a name="terraformResource" id="@cdktn/provider-awscc.sagemakerModelPackage.SagemakerModelPackageModelMetricsBiasReportOutputReference.Initializer.parameter.terraformResource"></a>

- *Type:* github.com/open-constructs/cdk-terrain-go/cdktn.IInterpolatingParent

The parent resource.

---

##### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-awscc.sagemakerModelPackage.SagemakerModelPackageModelMetricsBiasReportOutputReference.Initializer.parameter.terraformAttribute"></a>

- *Type:* *string

The attribute on the parent resource this class is referencing.

---

#### Methods <a name="Methods" id="Methods"></a>

| **Name** | **Description** |
| --- | --- |
| <code><a href="#@cdktn/provider-awscc.sagemakerModelPackage.SagemakerModelPackageModelMetricsBiasReportOutputReference.computeFqn">ComputeFqn</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.sagemakerModelPackage.SagemakerModelPackageModelMetricsBiasReportOutputReference.getAnyMapAttribute">GetAnyMapAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.sagemakerModelPackage.SagemakerModelPackageModelMetricsBiasReportOutputReference.getBooleanAttribute">GetBooleanAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.sagemakerModelPackage.SagemakerModelPackageModelMetricsBiasReportOutputReference.getBooleanMapAttribute">GetBooleanMapAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.sagemakerModelPackage.SagemakerModelPackageModelMetricsBiasReportOutputReference.getListAttribute">GetListAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.sagemakerModelPackage.SagemakerModelPackageModelMetricsBiasReportOutputReference.getNumberAttribute">GetNumberAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.sagemakerModelPackage.SagemakerModelPackageModelMetricsBiasReportOutputReference.getNumberListAttribute">GetNumberListAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.sagemakerModelPackage.SagemakerModelPackageModelMetricsBiasReportOutputReference.getNumberMapAttribute">GetNumberMapAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.sagemakerModelPackage.SagemakerModelPackageModelMetricsBiasReportOutputReference.getStringAttribute">GetStringAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.sagemakerModelPackage.SagemakerModelPackageModelMetricsBiasReportOutputReference.getStringMapAttribute">GetStringMapAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.sagemakerModelPackage.SagemakerModelPackageModelMetricsBiasReportOutputReference.interpolationForAttribute">InterpolationForAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.sagemakerModelPackage.SagemakerModelPackageModelMetricsBiasReportOutputReference.resolve">Resolve</a></code> | Produce the Token's value at resolution time. |
| <code><a href="#@cdktn/provider-awscc.sagemakerModelPackage.SagemakerModelPackageModelMetricsBiasReportOutputReference.toString">ToString</a></code> | Return a string representation of this resolvable object. |
| <code><a href="#@cdktn/provider-awscc.sagemakerModelPackage.SagemakerModelPackageModelMetricsBiasReportOutputReference.resetContentDigest">ResetContentDigest</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.sagemakerModelPackage.SagemakerModelPackageModelMetricsBiasReportOutputReference.resetContentType">ResetContentType</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.sagemakerModelPackage.SagemakerModelPackageModelMetricsBiasReportOutputReference.resetS3Uri">ResetS3Uri</a></code> | *No description.* |

---

##### `ComputeFqn` <a name="ComputeFqn" id="@cdktn/provider-awscc.sagemakerModelPackage.SagemakerModelPackageModelMetricsBiasReportOutputReference.computeFqn"></a>

```go
func ComputeFqn() *string
```

##### `GetAnyMapAttribute` <a name="GetAnyMapAttribute" id="@cdktn/provider-awscc.sagemakerModelPackage.SagemakerModelPackageModelMetricsBiasReportOutputReference.getAnyMapAttribute"></a>

```go
func GetAnyMapAttribute(terraformAttribute *string) *map[string]interface{}
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-awscc.sagemakerModelPackage.SagemakerModelPackageModelMetricsBiasReportOutputReference.getAnyMapAttribute.parameter.terraformAttribute"></a>

- *Type:* *string

---

##### `GetBooleanAttribute` <a name="GetBooleanAttribute" id="@cdktn/provider-awscc.sagemakerModelPackage.SagemakerModelPackageModelMetricsBiasReportOutputReference.getBooleanAttribute"></a>

```go
func GetBooleanAttribute(terraformAttribute *string) IResolvable
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-awscc.sagemakerModelPackage.SagemakerModelPackageModelMetricsBiasReportOutputReference.getBooleanAttribute.parameter.terraformAttribute"></a>

- *Type:* *string

---

##### `GetBooleanMapAttribute` <a name="GetBooleanMapAttribute" id="@cdktn/provider-awscc.sagemakerModelPackage.SagemakerModelPackageModelMetricsBiasReportOutputReference.getBooleanMapAttribute"></a>

```go
func GetBooleanMapAttribute(terraformAttribute *string) *map[string]*bool
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-awscc.sagemakerModelPackage.SagemakerModelPackageModelMetricsBiasReportOutputReference.getBooleanMapAttribute.parameter.terraformAttribute"></a>

- *Type:* *string

---

##### `GetListAttribute` <a name="GetListAttribute" id="@cdktn/provider-awscc.sagemakerModelPackage.SagemakerModelPackageModelMetricsBiasReportOutputReference.getListAttribute"></a>

```go
func GetListAttribute(terraformAttribute *string) *[]*string
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-awscc.sagemakerModelPackage.SagemakerModelPackageModelMetricsBiasReportOutputReference.getListAttribute.parameter.terraformAttribute"></a>

- *Type:* *string

---

##### `GetNumberAttribute` <a name="GetNumberAttribute" id="@cdktn/provider-awscc.sagemakerModelPackage.SagemakerModelPackageModelMetricsBiasReportOutputReference.getNumberAttribute"></a>

```go
func GetNumberAttribute(terraformAttribute *string) *f64
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-awscc.sagemakerModelPackage.SagemakerModelPackageModelMetricsBiasReportOutputReference.getNumberAttribute.parameter.terraformAttribute"></a>

- *Type:* *string

---

##### `GetNumberListAttribute` <a name="GetNumberListAttribute" id="@cdktn/provider-awscc.sagemakerModelPackage.SagemakerModelPackageModelMetricsBiasReportOutputReference.getNumberListAttribute"></a>

```go
func GetNumberListAttribute(terraformAttribute *string) *[]*f64
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-awscc.sagemakerModelPackage.SagemakerModelPackageModelMetricsBiasReportOutputReference.getNumberListAttribute.parameter.terraformAttribute"></a>

- *Type:* *string

---

##### `GetNumberMapAttribute` <a name="GetNumberMapAttribute" id="@cdktn/provider-awscc.sagemakerModelPackage.SagemakerModelPackageModelMetricsBiasReportOutputReference.getNumberMapAttribute"></a>

```go
func GetNumberMapAttribute(terraformAttribute *string) *map[string]*f64
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-awscc.sagemakerModelPackage.SagemakerModelPackageModelMetricsBiasReportOutputReference.getNumberMapAttribute.parameter.terraformAttribute"></a>

- *Type:* *string

---

##### `GetStringAttribute` <a name="GetStringAttribute" id="@cdktn/provider-awscc.sagemakerModelPackage.SagemakerModelPackageModelMetricsBiasReportOutputReference.getStringAttribute"></a>

```go
func GetStringAttribute(terraformAttribute *string) *string
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-awscc.sagemakerModelPackage.SagemakerModelPackageModelMetricsBiasReportOutputReference.getStringAttribute.parameter.terraformAttribute"></a>

- *Type:* *string

---

##### `GetStringMapAttribute` <a name="GetStringMapAttribute" id="@cdktn/provider-awscc.sagemakerModelPackage.SagemakerModelPackageModelMetricsBiasReportOutputReference.getStringMapAttribute"></a>

```go
func GetStringMapAttribute(terraformAttribute *string) *map[string]*string
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-awscc.sagemakerModelPackage.SagemakerModelPackageModelMetricsBiasReportOutputReference.getStringMapAttribute.parameter.terraformAttribute"></a>

- *Type:* *string

---

##### `InterpolationForAttribute` <a name="InterpolationForAttribute" id="@cdktn/provider-awscc.sagemakerModelPackage.SagemakerModelPackageModelMetricsBiasReportOutputReference.interpolationForAttribute"></a>

```go
func InterpolationForAttribute(property *string) IResolvable
```

###### `property`<sup>Required</sup> <a name="property" id="@cdktn/provider-awscc.sagemakerModelPackage.SagemakerModelPackageModelMetricsBiasReportOutputReference.interpolationForAttribute.parameter.property"></a>

- *Type:* *string

---

##### `Resolve` <a name="Resolve" id="@cdktn/provider-awscc.sagemakerModelPackage.SagemakerModelPackageModelMetricsBiasReportOutputReference.resolve"></a>

```go
func Resolve(_context IResolveContext) interface{}
```

Produce the Token's value at resolution time.

###### `_context`<sup>Required</sup> <a name="_context" id="@cdktn/provider-awscc.sagemakerModelPackage.SagemakerModelPackageModelMetricsBiasReportOutputReference.resolve.parameter._context"></a>

- *Type:* github.com/open-constructs/cdk-terrain-go/cdktn.IResolveContext

---

##### `ToString` <a name="ToString" id="@cdktn/provider-awscc.sagemakerModelPackage.SagemakerModelPackageModelMetricsBiasReportOutputReference.toString"></a>

```go
func ToString() *string
```

Return a string representation of this resolvable object.

Returns a reversible string representation.

##### `ResetContentDigest` <a name="ResetContentDigest" id="@cdktn/provider-awscc.sagemakerModelPackage.SagemakerModelPackageModelMetricsBiasReportOutputReference.resetContentDigest"></a>

```go
func ResetContentDigest()
```

##### `ResetContentType` <a name="ResetContentType" id="@cdktn/provider-awscc.sagemakerModelPackage.SagemakerModelPackageModelMetricsBiasReportOutputReference.resetContentType"></a>

```go
func ResetContentType()
```

##### `ResetS3Uri` <a name="ResetS3Uri" id="@cdktn/provider-awscc.sagemakerModelPackage.SagemakerModelPackageModelMetricsBiasReportOutputReference.resetS3Uri"></a>

```go
func ResetS3Uri()
```


#### Properties <a name="Properties" id="Properties"></a>

| **Name** | **Type** | **Description** |
| --- | --- | --- |
| <code><a href="#@cdktn/provider-awscc.sagemakerModelPackage.SagemakerModelPackageModelMetricsBiasReportOutputReference.property.creationStack">CreationStack</a></code> | <code>*[]*string</code> | The creation stack of this resolvable which will be appended to errors thrown during resolution. |
| <code><a href="#@cdktn/provider-awscc.sagemakerModelPackage.SagemakerModelPackageModelMetricsBiasReportOutputReference.property.fqn">Fqn</a></code> | <code>*string</code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.sagemakerModelPackage.SagemakerModelPackageModelMetricsBiasReportOutputReference.property.contentDigestInput">ContentDigestInput</a></code> | <code>*string</code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.sagemakerModelPackage.SagemakerModelPackageModelMetricsBiasReportOutputReference.property.contentTypeInput">ContentTypeInput</a></code> | <code>*string</code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.sagemakerModelPackage.SagemakerModelPackageModelMetricsBiasReportOutputReference.property.s3UriInput">S3UriInput</a></code> | <code>*string</code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.sagemakerModelPackage.SagemakerModelPackageModelMetricsBiasReportOutputReference.property.contentDigest">ContentDigest</a></code> | <code>*string</code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.sagemakerModelPackage.SagemakerModelPackageModelMetricsBiasReportOutputReference.property.contentType">ContentType</a></code> | <code>*string</code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.sagemakerModelPackage.SagemakerModelPackageModelMetricsBiasReportOutputReference.property.s3Uri">S3Uri</a></code> | <code>*string</code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.sagemakerModelPackage.SagemakerModelPackageModelMetricsBiasReportOutputReference.property.internalValue">InternalValue</a></code> | <code>interface{}</code> | *No description.* |

---

##### `CreationStack`<sup>Required</sup> <a name="CreationStack" id="@cdktn/provider-awscc.sagemakerModelPackage.SagemakerModelPackageModelMetricsBiasReportOutputReference.property.creationStack"></a>

```go
func CreationStack() *[]*string
```

- *Type:* *[]*string

The creation stack of this resolvable which will be appended to errors thrown during resolution.

If this returns an empty array the stack will not be attached.

---

##### `Fqn`<sup>Required</sup> <a name="Fqn" id="@cdktn/provider-awscc.sagemakerModelPackage.SagemakerModelPackageModelMetricsBiasReportOutputReference.property.fqn"></a>

```go
func Fqn() *string
```

- *Type:* *string

---

##### `ContentDigestInput`<sup>Optional</sup> <a name="ContentDigestInput" id="@cdktn/provider-awscc.sagemakerModelPackage.SagemakerModelPackageModelMetricsBiasReportOutputReference.property.contentDigestInput"></a>

```go
func ContentDigestInput() *string
```

- *Type:* *string

---

##### `ContentTypeInput`<sup>Optional</sup> <a name="ContentTypeInput" id="@cdktn/provider-awscc.sagemakerModelPackage.SagemakerModelPackageModelMetricsBiasReportOutputReference.property.contentTypeInput"></a>

```go
func ContentTypeInput() *string
```

- *Type:* *string

---

##### `S3UriInput`<sup>Optional</sup> <a name="S3UriInput" id="@cdktn/provider-awscc.sagemakerModelPackage.SagemakerModelPackageModelMetricsBiasReportOutputReference.property.s3UriInput"></a>

```go
func S3UriInput() *string
```

- *Type:* *string

---

##### `ContentDigest`<sup>Required</sup> <a name="ContentDigest" id="@cdktn/provider-awscc.sagemakerModelPackage.SagemakerModelPackageModelMetricsBiasReportOutputReference.property.contentDigest"></a>

```go
func ContentDigest() *string
```

- *Type:* *string

---

##### `ContentType`<sup>Required</sup> <a name="ContentType" id="@cdktn/provider-awscc.sagemakerModelPackage.SagemakerModelPackageModelMetricsBiasReportOutputReference.property.contentType"></a>

```go
func ContentType() *string
```

- *Type:* *string

---

##### `S3Uri`<sup>Required</sup> <a name="S3Uri" id="@cdktn/provider-awscc.sagemakerModelPackage.SagemakerModelPackageModelMetricsBiasReportOutputReference.property.s3Uri"></a>

```go
func S3Uri() *string
```

- *Type:* *string

---

##### `InternalValue`<sup>Optional</sup> <a name="InternalValue" id="@cdktn/provider-awscc.sagemakerModelPackage.SagemakerModelPackageModelMetricsBiasReportOutputReference.property.internalValue"></a>

```go
func InternalValue() interface{}
```

- *Type:* interface{}

---


### SagemakerModelPackageModelMetricsExplainabilityOutputReference <a name="SagemakerModelPackageModelMetricsExplainabilityOutputReference" id="@cdktn/provider-awscc.sagemakerModelPackage.SagemakerModelPackageModelMetricsExplainabilityOutputReference"></a>

#### Initializers <a name="Initializers" id="@cdktn/provider-awscc.sagemakerModelPackage.SagemakerModelPackageModelMetricsExplainabilityOutputReference.Initializer"></a>

```go
import "github.com/cdktn-io/cdktn-provider-awscc-go/sagemaker/v3/sagemakermodelpackage"

sagemakermodelpackage.NewSagemakerModelPackageModelMetricsExplainabilityOutputReference(terraformResource IInterpolatingParent, terraformAttribute *string) SagemakerModelPackageModelMetricsExplainabilityOutputReference
```

| **Name** | **Type** | **Description** |
| --- | --- | --- |
| <code><a href="#@cdktn/provider-awscc.sagemakerModelPackage.SagemakerModelPackageModelMetricsExplainabilityOutputReference.Initializer.parameter.terraformResource">terraformResource</a></code> | <code>github.com/open-constructs/cdk-terrain-go/cdktn.IInterpolatingParent</code> | The parent resource. |
| <code><a href="#@cdktn/provider-awscc.sagemakerModelPackage.SagemakerModelPackageModelMetricsExplainabilityOutputReference.Initializer.parameter.terraformAttribute">terraformAttribute</a></code> | <code>*string</code> | The attribute on the parent resource this class is referencing. |

---

##### `terraformResource`<sup>Required</sup> <a name="terraformResource" id="@cdktn/provider-awscc.sagemakerModelPackage.SagemakerModelPackageModelMetricsExplainabilityOutputReference.Initializer.parameter.terraformResource"></a>

- *Type:* github.com/open-constructs/cdk-terrain-go/cdktn.IInterpolatingParent

The parent resource.

---

##### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-awscc.sagemakerModelPackage.SagemakerModelPackageModelMetricsExplainabilityOutputReference.Initializer.parameter.terraformAttribute"></a>

- *Type:* *string

The attribute on the parent resource this class is referencing.

---

#### Methods <a name="Methods" id="Methods"></a>

| **Name** | **Description** |
| --- | --- |
| <code><a href="#@cdktn/provider-awscc.sagemakerModelPackage.SagemakerModelPackageModelMetricsExplainabilityOutputReference.computeFqn">ComputeFqn</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.sagemakerModelPackage.SagemakerModelPackageModelMetricsExplainabilityOutputReference.getAnyMapAttribute">GetAnyMapAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.sagemakerModelPackage.SagemakerModelPackageModelMetricsExplainabilityOutputReference.getBooleanAttribute">GetBooleanAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.sagemakerModelPackage.SagemakerModelPackageModelMetricsExplainabilityOutputReference.getBooleanMapAttribute">GetBooleanMapAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.sagemakerModelPackage.SagemakerModelPackageModelMetricsExplainabilityOutputReference.getListAttribute">GetListAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.sagemakerModelPackage.SagemakerModelPackageModelMetricsExplainabilityOutputReference.getNumberAttribute">GetNumberAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.sagemakerModelPackage.SagemakerModelPackageModelMetricsExplainabilityOutputReference.getNumberListAttribute">GetNumberListAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.sagemakerModelPackage.SagemakerModelPackageModelMetricsExplainabilityOutputReference.getNumberMapAttribute">GetNumberMapAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.sagemakerModelPackage.SagemakerModelPackageModelMetricsExplainabilityOutputReference.getStringAttribute">GetStringAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.sagemakerModelPackage.SagemakerModelPackageModelMetricsExplainabilityOutputReference.getStringMapAttribute">GetStringMapAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.sagemakerModelPackage.SagemakerModelPackageModelMetricsExplainabilityOutputReference.interpolationForAttribute">InterpolationForAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.sagemakerModelPackage.SagemakerModelPackageModelMetricsExplainabilityOutputReference.resolve">Resolve</a></code> | Produce the Token's value at resolution time. |
| <code><a href="#@cdktn/provider-awscc.sagemakerModelPackage.SagemakerModelPackageModelMetricsExplainabilityOutputReference.toString">ToString</a></code> | Return a string representation of this resolvable object. |
| <code><a href="#@cdktn/provider-awscc.sagemakerModelPackage.SagemakerModelPackageModelMetricsExplainabilityOutputReference.putReport">PutReport</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.sagemakerModelPackage.SagemakerModelPackageModelMetricsExplainabilityOutputReference.resetReport">ResetReport</a></code> | *No description.* |

---

##### `ComputeFqn` <a name="ComputeFqn" id="@cdktn/provider-awscc.sagemakerModelPackage.SagemakerModelPackageModelMetricsExplainabilityOutputReference.computeFqn"></a>

```go
func ComputeFqn() *string
```

##### `GetAnyMapAttribute` <a name="GetAnyMapAttribute" id="@cdktn/provider-awscc.sagemakerModelPackage.SagemakerModelPackageModelMetricsExplainabilityOutputReference.getAnyMapAttribute"></a>

```go
func GetAnyMapAttribute(terraformAttribute *string) *map[string]interface{}
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-awscc.sagemakerModelPackage.SagemakerModelPackageModelMetricsExplainabilityOutputReference.getAnyMapAttribute.parameter.terraformAttribute"></a>

- *Type:* *string

---

##### `GetBooleanAttribute` <a name="GetBooleanAttribute" id="@cdktn/provider-awscc.sagemakerModelPackage.SagemakerModelPackageModelMetricsExplainabilityOutputReference.getBooleanAttribute"></a>

```go
func GetBooleanAttribute(terraformAttribute *string) IResolvable
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-awscc.sagemakerModelPackage.SagemakerModelPackageModelMetricsExplainabilityOutputReference.getBooleanAttribute.parameter.terraformAttribute"></a>

- *Type:* *string

---

##### `GetBooleanMapAttribute` <a name="GetBooleanMapAttribute" id="@cdktn/provider-awscc.sagemakerModelPackage.SagemakerModelPackageModelMetricsExplainabilityOutputReference.getBooleanMapAttribute"></a>

```go
func GetBooleanMapAttribute(terraformAttribute *string) *map[string]*bool
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-awscc.sagemakerModelPackage.SagemakerModelPackageModelMetricsExplainabilityOutputReference.getBooleanMapAttribute.parameter.terraformAttribute"></a>

- *Type:* *string

---

##### `GetListAttribute` <a name="GetListAttribute" id="@cdktn/provider-awscc.sagemakerModelPackage.SagemakerModelPackageModelMetricsExplainabilityOutputReference.getListAttribute"></a>

```go
func GetListAttribute(terraformAttribute *string) *[]*string
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-awscc.sagemakerModelPackage.SagemakerModelPackageModelMetricsExplainabilityOutputReference.getListAttribute.parameter.terraformAttribute"></a>

- *Type:* *string

---

##### `GetNumberAttribute` <a name="GetNumberAttribute" id="@cdktn/provider-awscc.sagemakerModelPackage.SagemakerModelPackageModelMetricsExplainabilityOutputReference.getNumberAttribute"></a>

```go
func GetNumberAttribute(terraformAttribute *string) *f64
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-awscc.sagemakerModelPackage.SagemakerModelPackageModelMetricsExplainabilityOutputReference.getNumberAttribute.parameter.terraformAttribute"></a>

- *Type:* *string

---

##### `GetNumberListAttribute` <a name="GetNumberListAttribute" id="@cdktn/provider-awscc.sagemakerModelPackage.SagemakerModelPackageModelMetricsExplainabilityOutputReference.getNumberListAttribute"></a>

```go
func GetNumberListAttribute(terraformAttribute *string) *[]*f64
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-awscc.sagemakerModelPackage.SagemakerModelPackageModelMetricsExplainabilityOutputReference.getNumberListAttribute.parameter.terraformAttribute"></a>

- *Type:* *string

---

##### `GetNumberMapAttribute` <a name="GetNumberMapAttribute" id="@cdktn/provider-awscc.sagemakerModelPackage.SagemakerModelPackageModelMetricsExplainabilityOutputReference.getNumberMapAttribute"></a>

```go
func GetNumberMapAttribute(terraformAttribute *string) *map[string]*f64
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-awscc.sagemakerModelPackage.SagemakerModelPackageModelMetricsExplainabilityOutputReference.getNumberMapAttribute.parameter.terraformAttribute"></a>

- *Type:* *string

---

##### `GetStringAttribute` <a name="GetStringAttribute" id="@cdktn/provider-awscc.sagemakerModelPackage.SagemakerModelPackageModelMetricsExplainabilityOutputReference.getStringAttribute"></a>

```go
func GetStringAttribute(terraformAttribute *string) *string
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-awscc.sagemakerModelPackage.SagemakerModelPackageModelMetricsExplainabilityOutputReference.getStringAttribute.parameter.terraformAttribute"></a>

- *Type:* *string

---

##### `GetStringMapAttribute` <a name="GetStringMapAttribute" id="@cdktn/provider-awscc.sagemakerModelPackage.SagemakerModelPackageModelMetricsExplainabilityOutputReference.getStringMapAttribute"></a>

```go
func GetStringMapAttribute(terraformAttribute *string) *map[string]*string
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-awscc.sagemakerModelPackage.SagemakerModelPackageModelMetricsExplainabilityOutputReference.getStringMapAttribute.parameter.terraformAttribute"></a>

- *Type:* *string

---

##### `InterpolationForAttribute` <a name="InterpolationForAttribute" id="@cdktn/provider-awscc.sagemakerModelPackage.SagemakerModelPackageModelMetricsExplainabilityOutputReference.interpolationForAttribute"></a>

```go
func InterpolationForAttribute(property *string) IResolvable
```

###### `property`<sup>Required</sup> <a name="property" id="@cdktn/provider-awscc.sagemakerModelPackage.SagemakerModelPackageModelMetricsExplainabilityOutputReference.interpolationForAttribute.parameter.property"></a>

- *Type:* *string

---

##### `Resolve` <a name="Resolve" id="@cdktn/provider-awscc.sagemakerModelPackage.SagemakerModelPackageModelMetricsExplainabilityOutputReference.resolve"></a>

```go
func Resolve(_context IResolveContext) interface{}
```

Produce the Token's value at resolution time.

###### `_context`<sup>Required</sup> <a name="_context" id="@cdktn/provider-awscc.sagemakerModelPackage.SagemakerModelPackageModelMetricsExplainabilityOutputReference.resolve.parameter._context"></a>

- *Type:* github.com/open-constructs/cdk-terrain-go/cdktn.IResolveContext

---

##### `ToString` <a name="ToString" id="@cdktn/provider-awscc.sagemakerModelPackage.SagemakerModelPackageModelMetricsExplainabilityOutputReference.toString"></a>

```go
func ToString() *string
```

Return a string representation of this resolvable object.

Returns a reversible string representation.

##### `PutReport` <a name="PutReport" id="@cdktn/provider-awscc.sagemakerModelPackage.SagemakerModelPackageModelMetricsExplainabilityOutputReference.putReport"></a>

```go
func PutReport(value SagemakerModelPackageModelMetricsExplainabilityReport)
```

###### `value`<sup>Required</sup> <a name="value" id="@cdktn/provider-awscc.sagemakerModelPackage.SagemakerModelPackageModelMetricsExplainabilityOutputReference.putReport.parameter.value"></a>

- *Type:* <a href="#@cdktn/provider-awscc.sagemakerModelPackage.SagemakerModelPackageModelMetricsExplainabilityReport">SagemakerModelPackageModelMetricsExplainabilityReport</a>

---

##### `ResetReport` <a name="ResetReport" id="@cdktn/provider-awscc.sagemakerModelPackage.SagemakerModelPackageModelMetricsExplainabilityOutputReference.resetReport"></a>

```go
func ResetReport()
```


#### Properties <a name="Properties" id="Properties"></a>

| **Name** | **Type** | **Description** |
| --- | --- | --- |
| <code><a href="#@cdktn/provider-awscc.sagemakerModelPackage.SagemakerModelPackageModelMetricsExplainabilityOutputReference.property.creationStack">CreationStack</a></code> | <code>*[]*string</code> | The creation stack of this resolvable which will be appended to errors thrown during resolution. |
| <code><a href="#@cdktn/provider-awscc.sagemakerModelPackage.SagemakerModelPackageModelMetricsExplainabilityOutputReference.property.fqn">Fqn</a></code> | <code>*string</code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.sagemakerModelPackage.SagemakerModelPackageModelMetricsExplainabilityOutputReference.property.report">Report</a></code> | <code><a href="#@cdktn/provider-awscc.sagemakerModelPackage.SagemakerModelPackageModelMetricsBiasReportOutputReference">SagemakerModelPackageModelMetricsBiasReportOutputReference</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.sagemakerModelPackage.SagemakerModelPackageModelMetricsExplainabilityOutputReference.property.reportInput">ReportInput</a></code> | <code>interface{}</code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.sagemakerModelPackage.SagemakerModelPackageModelMetricsExplainabilityOutputReference.property.internalValue">InternalValue</a></code> | <code>interface{}</code> | *No description.* |

---

##### `CreationStack`<sup>Required</sup> <a name="CreationStack" id="@cdktn/provider-awscc.sagemakerModelPackage.SagemakerModelPackageModelMetricsExplainabilityOutputReference.property.creationStack"></a>

```go
func CreationStack() *[]*string
```

- *Type:* *[]*string

The creation stack of this resolvable which will be appended to errors thrown during resolution.

If this returns an empty array the stack will not be attached.

---

##### `Fqn`<sup>Required</sup> <a name="Fqn" id="@cdktn/provider-awscc.sagemakerModelPackage.SagemakerModelPackageModelMetricsExplainabilityOutputReference.property.fqn"></a>

```go
func Fqn() *string
```

- *Type:* *string

---

##### `Report`<sup>Required</sup> <a name="Report" id="@cdktn/provider-awscc.sagemakerModelPackage.SagemakerModelPackageModelMetricsExplainabilityOutputReference.property.report"></a>

```go
func Report() SagemakerModelPackageModelMetricsBiasReportOutputReference
```

- *Type:* <a href="#@cdktn/provider-awscc.sagemakerModelPackage.SagemakerModelPackageModelMetricsBiasReportOutputReference">SagemakerModelPackageModelMetricsBiasReportOutputReference</a>

---

##### `ReportInput`<sup>Optional</sup> <a name="ReportInput" id="@cdktn/provider-awscc.sagemakerModelPackage.SagemakerModelPackageModelMetricsExplainabilityOutputReference.property.reportInput"></a>

```go
func ReportInput() interface{}
```

- *Type:* interface{}

---

##### `InternalValue`<sup>Optional</sup> <a name="InternalValue" id="@cdktn/provider-awscc.sagemakerModelPackage.SagemakerModelPackageModelMetricsExplainabilityOutputReference.property.internalValue"></a>

```go
func InternalValue() interface{}
```

- *Type:* interface{}

---


### SagemakerModelPackageModelMetricsModelQualityOutputReference <a name="SagemakerModelPackageModelMetricsModelQualityOutputReference" id="@cdktn/provider-awscc.sagemakerModelPackage.SagemakerModelPackageModelMetricsModelQualityOutputReference"></a>

#### Initializers <a name="Initializers" id="@cdktn/provider-awscc.sagemakerModelPackage.SagemakerModelPackageModelMetricsModelQualityOutputReference.Initializer"></a>

```go
import "github.com/cdktn-io/cdktn-provider-awscc-go/sagemaker/v3/sagemakermodelpackage"

sagemakermodelpackage.NewSagemakerModelPackageModelMetricsModelQualityOutputReference(terraformResource IInterpolatingParent, terraformAttribute *string) SagemakerModelPackageModelMetricsModelQualityOutputReference
```

| **Name** | **Type** | **Description** |
| --- | --- | --- |
| <code><a href="#@cdktn/provider-awscc.sagemakerModelPackage.SagemakerModelPackageModelMetricsModelQualityOutputReference.Initializer.parameter.terraformResource">terraformResource</a></code> | <code>github.com/open-constructs/cdk-terrain-go/cdktn.IInterpolatingParent</code> | The parent resource. |
| <code><a href="#@cdktn/provider-awscc.sagemakerModelPackage.SagemakerModelPackageModelMetricsModelQualityOutputReference.Initializer.parameter.terraformAttribute">terraformAttribute</a></code> | <code>*string</code> | The attribute on the parent resource this class is referencing. |

---

##### `terraformResource`<sup>Required</sup> <a name="terraformResource" id="@cdktn/provider-awscc.sagemakerModelPackage.SagemakerModelPackageModelMetricsModelQualityOutputReference.Initializer.parameter.terraformResource"></a>

- *Type:* github.com/open-constructs/cdk-terrain-go/cdktn.IInterpolatingParent

The parent resource.

---

##### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-awscc.sagemakerModelPackage.SagemakerModelPackageModelMetricsModelQualityOutputReference.Initializer.parameter.terraformAttribute"></a>

- *Type:* *string

The attribute on the parent resource this class is referencing.

---

#### Methods <a name="Methods" id="Methods"></a>

| **Name** | **Description** |
| --- | --- |
| <code><a href="#@cdktn/provider-awscc.sagemakerModelPackage.SagemakerModelPackageModelMetricsModelQualityOutputReference.computeFqn">ComputeFqn</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.sagemakerModelPackage.SagemakerModelPackageModelMetricsModelQualityOutputReference.getAnyMapAttribute">GetAnyMapAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.sagemakerModelPackage.SagemakerModelPackageModelMetricsModelQualityOutputReference.getBooleanAttribute">GetBooleanAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.sagemakerModelPackage.SagemakerModelPackageModelMetricsModelQualityOutputReference.getBooleanMapAttribute">GetBooleanMapAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.sagemakerModelPackage.SagemakerModelPackageModelMetricsModelQualityOutputReference.getListAttribute">GetListAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.sagemakerModelPackage.SagemakerModelPackageModelMetricsModelQualityOutputReference.getNumberAttribute">GetNumberAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.sagemakerModelPackage.SagemakerModelPackageModelMetricsModelQualityOutputReference.getNumberListAttribute">GetNumberListAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.sagemakerModelPackage.SagemakerModelPackageModelMetricsModelQualityOutputReference.getNumberMapAttribute">GetNumberMapAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.sagemakerModelPackage.SagemakerModelPackageModelMetricsModelQualityOutputReference.getStringAttribute">GetStringAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.sagemakerModelPackage.SagemakerModelPackageModelMetricsModelQualityOutputReference.getStringMapAttribute">GetStringMapAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.sagemakerModelPackage.SagemakerModelPackageModelMetricsModelQualityOutputReference.interpolationForAttribute">InterpolationForAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.sagemakerModelPackage.SagemakerModelPackageModelMetricsModelQualityOutputReference.resolve">Resolve</a></code> | Produce the Token's value at resolution time. |
| <code><a href="#@cdktn/provider-awscc.sagemakerModelPackage.SagemakerModelPackageModelMetricsModelQualityOutputReference.toString">ToString</a></code> | Return a string representation of this resolvable object. |
| <code><a href="#@cdktn/provider-awscc.sagemakerModelPackage.SagemakerModelPackageModelMetricsModelQualityOutputReference.putConstraints">PutConstraints</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.sagemakerModelPackage.SagemakerModelPackageModelMetricsModelQualityOutputReference.putStatistics">PutStatistics</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.sagemakerModelPackage.SagemakerModelPackageModelMetricsModelQualityOutputReference.resetConstraints">ResetConstraints</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.sagemakerModelPackage.SagemakerModelPackageModelMetricsModelQualityOutputReference.resetStatistics">ResetStatistics</a></code> | *No description.* |

---

##### `ComputeFqn` <a name="ComputeFqn" id="@cdktn/provider-awscc.sagemakerModelPackage.SagemakerModelPackageModelMetricsModelQualityOutputReference.computeFqn"></a>

```go
func ComputeFqn() *string
```

##### `GetAnyMapAttribute` <a name="GetAnyMapAttribute" id="@cdktn/provider-awscc.sagemakerModelPackage.SagemakerModelPackageModelMetricsModelQualityOutputReference.getAnyMapAttribute"></a>

```go
func GetAnyMapAttribute(terraformAttribute *string) *map[string]interface{}
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-awscc.sagemakerModelPackage.SagemakerModelPackageModelMetricsModelQualityOutputReference.getAnyMapAttribute.parameter.terraformAttribute"></a>

- *Type:* *string

---

##### `GetBooleanAttribute` <a name="GetBooleanAttribute" id="@cdktn/provider-awscc.sagemakerModelPackage.SagemakerModelPackageModelMetricsModelQualityOutputReference.getBooleanAttribute"></a>

```go
func GetBooleanAttribute(terraformAttribute *string) IResolvable
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-awscc.sagemakerModelPackage.SagemakerModelPackageModelMetricsModelQualityOutputReference.getBooleanAttribute.parameter.terraformAttribute"></a>

- *Type:* *string

---

##### `GetBooleanMapAttribute` <a name="GetBooleanMapAttribute" id="@cdktn/provider-awscc.sagemakerModelPackage.SagemakerModelPackageModelMetricsModelQualityOutputReference.getBooleanMapAttribute"></a>

```go
func GetBooleanMapAttribute(terraformAttribute *string) *map[string]*bool
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-awscc.sagemakerModelPackage.SagemakerModelPackageModelMetricsModelQualityOutputReference.getBooleanMapAttribute.parameter.terraformAttribute"></a>

- *Type:* *string

---

##### `GetListAttribute` <a name="GetListAttribute" id="@cdktn/provider-awscc.sagemakerModelPackage.SagemakerModelPackageModelMetricsModelQualityOutputReference.getListAttribute"></a>

```go
func GetListAttribute(terraformAttribute *string) *[]*string
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-awscc.sagemakerModelPackage.SagemakerModelPackageModelMetricsModelQualityOutputReference.getListAttribute.parameter.terraformAttribute"></a>

- *Type:* *string

---

##### `GetNumberAttribute` <a name="GetNumberAttribute" id="@cdktn/provider-awscc.sagemakerModelPackage.SagemakerModelPackageModelMetricsModelQualityOutputReference.getNumberAttribute"></a>

```go
func GetNumberAttribute(terraformAttribute *string) *f64
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-awscc.sagemakerModelPackage.SagemakerModelPackageModelMetricsModelQualityOutputReference.getNumberAttribute.parameter.terraformAttribute"></a>

- *Type:* *string

---

##### `GetNumberListAttribute` <a name="GetNumberListAttribute" id="@cdktn/provider-awscc.sagemakerModelPackage.SagemakerModelPackageModelMetricsModelQualityOutputReference.getNumberListAttribute"></a>

```go
func GetNumberListAttribute(terraformAttribute *string) *[]*f64
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-awscc.sagemakerModelPackage.SagemakerModelPackageModelMetricsModelQualityOutputReference.getNumberListAttribute.parameter.terraformAttribute"></a>

- *Type:* *string

---

##### `GetNumberMapAttribute` <a name="GetNumberMapAttribute" id="@cdktn/provider-awscc.sagemakerModelPackage.SagemakerModelPackageModelMetricsModelQualityOutputReference.getNumberMapAttribute"></a>

```go
func GetNumberMapAttribute(terraformAttribute *string) *map[string]*f64
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-awscc.sagemakerModelPackage.SagemakerModelPackageModelMetricsModelQualityOutputReference.getNumberMapAttribute.parameter.terraformAttribute"></a>

- *Type:* *string

---

##### `GetStringAttribute` <a name="GetStringAttribute" id="@cdktn/provider-awscc.sagemakerModelPackage.SagemakerModelPackageModelMetricsModelQualityOutputReference.getStringAttribute"></a>

```go
func GetStringAttribute(terraformAttribute *string) *string
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-awscc.sagemakerModelPackage.SagemakerModelPackageModelMetricsModelQualityOutputReference.getStringAttribute.parameter.terraformAttribute"></a>

- *Type:* *string

---

##### `GetStringMapAttribute` <a name="GetStringMapAttribute" id="@cdktn/provider-awscc.sagemakerModelPackage.SagemakerModelPackageModelMetricsModelQualityOutputReference.getStringMapAttribute"></a>

```go
func GetStringMapAttribute(terraformAttribute *string) *map[string]*string
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-awscc.sagemakerModelPackage.SagemakerModelPackageModelMetricsModelQualityOutputReference.getStringMapAttribute.parameter.terraformAttribute"></a>

- *Type:* *string

---

##### `InterpolationForAttribute` <a name="InterpolationForAttribute" id="@cdktn/provider-awscc.sagemakerModelPackage.SagemakerModelPackageModelMetricsModelQualityOutputReference.interpolationForAttribute"></a>

```go
func InterpolationForAttribute(property *string) IResolvable
```

###### `property`<sup>Required</sup> <a name="property" id="@cdktn/provider-awscc.sagemakerModelPackage.SagemakerModelPackageModelMetricsModelQualityOutputReference.interpolationForAttribute.parameter.property"></a>

- *Type:* *string

---

##### `Resolve` <a name="Resolve" id="@cdktn/provider-awscc.sagemakerModelPackage.SagemakerModelPackageModelMetricsModelQualityOutputReference.resolve"></a>

```go
func Resolve(_context IResolveContext) interface{}
```

Produce the Token's value at resolution time.

###### `_context`<sup>Required</sup> <a name="_context" id="@cdktn/provider-awscc.sagemakerModelPackage.SagemakerModelPackageModelMetricsModelQualityOutputReference.resolve.parameter._context"></a>

- *Type:* github.com/open-constructs/cdk-terrain-go/cdktn.IResolveContext

---

##### `ToString` <a name="ToString" id="@cdktn/provider-awscc.sagemakerModelPackage.SagemakerModelPackageModelMetricsModelQualityOutputReference.toString"></a>

```go
func ToString() *string
```

Return a string representation of this resolvable object.

Returns a reversible string representation.

##### `PutConstraints` <a name="PutConstraints" id="@cdktn/provider-awscc.sagemakerModelPackage.SagemakerModelPackageModelMetricsModelQualityOutputReference.putConstraints"></a>

```go
func PutConstraints(value SagemakerModelPackageModelMetricsModelQualityConstraints)
```

###### `value`<sup>Required</sup> <a name="value" id="@cdktn/provider-awscc.sagemakerModelPackage.SagemakerModelPackageModelMetricsModelQualityOutputReference.putConstraints.parameter.value"></a>

- *Type:* <a href="#@cdktn/provider-awscc.sagemakerModelPackage.SagemakerModelPackageModelMetricsModelQualityConstraints">SagemakerModelPackageModelMetricsModelQualityConstraints</a>

---

##### `PutStatistics` <a name="PutStatistics" id="@cdktn/provider-awscc.sagemakerModelPackage.SagemakerModelPackageModelMetricsModelQualityOutputReference.putStatistics"></a>

```go
func PutStatistics(value SagemakerModelPackageModelMetricsModelQualityStatistics)
```

###### `value`<sup>Required</sup> <a name="value" id="@cdktn/provider-awscc.sagemakerModelPackage.SagemakerModelPackageModelMetricsModelQualityOutputReference.putStatistics.parameter.value"></a>

- *Type:* <a href="#@cdktn/provider-awscc.sagemakerModelPackage.SagemakerModelPackageModelMetricsModelQualityStatistics">SagemakerModelPackageModelMetricsModelQualityStatistics</a>

---

##### `ResetConstraints` <a name="ResetConstraints" id="@cdktn/provider-awscc.sagemakerModelPackage.SagemakerModelPackageModelMetricsModelQualityOutputReference.resetConstraints"></a>

```go
func ResetConstraints()
```

##### `ResetStatistics` <a name="ResetStatistics" id="@cdktn/provider-awscc.sagemakerModelPackage.SagemakerModelPackageModelMetricsModelQualityOutputReference.resetStatistics"></a>

```go
func ResetStatistics()
```


#### Properties <a name="Properties" id="Properties"></a>

| **Name** | **Type** | **Description** |
| --- | --- | --- |
| <code><a href="#@cdktn/provider-awscc.sagemakerModelPackage.SagemakerModelPackageModelMetricsModelQualityOutputReference.property.creationStack">CreationStack</a></code> | <code>*[]*string</code> | The creation stack of this resolvable which will be appended to errors thrown during resolution. |
| <code><a href="#@cdktn/provider-awscc.sagemakerModelPackage.SagemakerModelPackageModelMetricsModelQualityOutputReference.property.fqn">Fqn</a></code> | <code>*string</code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.sagemakerModelPackage.SagemakerModelPackageModelMetricsModelQualityOutputReference.property.constraints">Constraints</a></code> | <code><a href="#@cdktn/provider-awscc.sagemakerModelPackage.SagemakerModelPackageModelMetricsBiasReportOutputReference">SagemakerModelPackageModelMetricsBiasReportOutputReference</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.sagemakerModelPackage.SagemakerModelPackageModelMetricsModelQualityOutputReference.property.statistics">Statistics</a></code> | <code><a href="#@cdktn/provider-awscc.sagemakerModelPackage.SagemakerModelPackageModelMetricsBiasReportOutputReference">SagemakerModelPackageModelMetricsBiasReportOutputReference</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.sagemakerModelPackage.SagemakerModelPackageModelMetricsModelQualityOutputReference.property.constraintsInput">ConstraintsInput</a></code> | <code>interface{}</code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.sagemakerModelPackage.SagemakerModelPackageModelMetricsModelQualityOutputReference.property.statisticsInput">StatisticsInput</a></code> | <code>interface{}</code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.sagemakerModelPackage.SagemakerModelPackageModelMetricsModelQualityOutputReference.property.internalValue">InternalValue</a></code> | <code>interface{}</code> | *No description.* |

---

##### `CreationStack`<sup>Required</sup> <a name="CreationStack" id="@cdktn/provider-awscc.sagemakerModelPackage.SagemakerModelPackageModelMetricsModelQualityOutputReference.property.creationStack"></a>

```go
func CreationStack() *[]*string
```

- *Type:* *[]*string

The creation stack of this resolvable which will be appended to errors thrown during resolution.

If this returns an empty array the stack will not be attached.

---

##### `Fqn`<sup>Required</sup> <a name="Fqn" id="@cdktn/provider-awscc.sagemakerModelPackage.SagemakerModelPackageModelMetricsModelQualityOutputReference.property.fqn"></a>

```go
func Fqn() *string
```

- *Type:* *string

---

##### `Constraints`<sup>Required</sup> <a name="Constraints" id="@cdktn/provider-awscc.sagemakerModelPackage.SagemakerModelPackageModelMetricsModelQualityOutputReference.property.constraints"></a>

```go
func Constraints() SagemakerModelPackageModelMetricsBiasReportOutputReference
```

- *Type:* <a href="#@cdktn/provider-awscc.sagemakerModelPackage.SagemakerModelPackageModelMetricsBiasReportOutputReference">SagemakerModelPackageModelMetricsBiasReportOutputReference</a>

---

##### `Statistics`<sup>Required</sup> <a name="Statistics" id="@cdktn/provider-awscc.sagemakerModelPackage.SagemakerModelPackageModelMetricsModelQualityOutputReference.property.statistics"></a>

```go
func Statistics() SagemakerModelPackageModelMetricsBiasReportOutputReference
```

- *Type:* <a href="#@cdktn/provider-awscc.sagemakerModelPackage.SagemakerModelPackageModelMetricsBiasReportOutputReference">SagemakerModelPackageModelMetricsBiasReportOutputReference</a>

---

##### `ConstraintsInput`<sup>Optional</sup> <a name="ConstraintsInput" id="@cdktn/provider-awscc.sagemakerModelPackage.SagemakerModelPackageModelMetricsModelQualityOutputReference.property.constraintsInput"></a>

```go
func ConstraintsInput() interface{}
```

- *Type:* interface{}

---

##### `StatisticsInput`<sup>Optional</sup> <a name="StatisticsInput" id="@cdktn/provider-awscc.sagemakerModelPackage.SagemakerModelPackageModelMetricsModelQualityOutputReference.property.statisticsInput"></a>

```go
func StatisticsInput() interface{}
```

- *Type:* interface{}

---

##### `InternalValue`<sup>Optional</sup> <a name="InternalValue" id="@cdktn/provider-awscc.sagemakerModelPackage.SagemakerModelPackageModelMetricsModelQualityOutputReference.property.internalValue"></a>

```go
func InternalValue() interface{}
```

- *Type:* interface{}

---


### SagemakerModelPackageModelMetricsOutputReference <a name="SagemakerModelPackageModelMetricsOutputReference" id="@cdktn/provider-awscc.sagemakerModelPackage.SagemakerModelPackageModelMetricsOutputReference"></a>

#### Initializers <a name="Initializers" id="@cdktn/provider-awscc.sagemakerModelPackage.SagemakerModelPackageModelMetricsOutputReference.Initializer"></a>

```go
import "github.com/cdktn-io/cdktn-provider-awscc-go/sagemaker/v3/sagemakermodelpackage"

sagemakermodelpackage.NewSagemakerModelPackageModelMetricsOutputReference(terraformResource IInterpolatingParent, terraformAttribute *string) SagemakerModelPackageModelMetricsOutputReference
```

| **Name** | **Type** | **Description** |
| --- | --- | --- |
| <code><a href="#@cdktn/provider-awscc.sagemakerModelPackage.SagemakerModelPackageModelMetricsOutputReference.Initializer.parameter.terraformResource">terraformResource</a></code> | <code>github.com/open-constructs/cdk-terrain-go/cdktn.IInterpolatingParent</code> | The parent resource. |
| <code><a href="#@cdktn/provider-awscc.sagemakerModelPackage.SagemakerModelPackageModelMetricsOutputReference.Initializer.parameter.terraformAttribute">terraformAttribute</a></code> | <code>*string</code> | The attribute on the parent resource this class is referencing. |

---

##### `terraformResource`<sup>Required</sup> <a name="terraformResource" id="@cdktn/provider-awscc.sagemakerModelPackage.SagemakerModelPackageModelMetricsOutputReference.Initializer.parameter.terraformResource"></a>

- *Type:* github.com/open-constructs/cdk-terrain-go/cdktn.IInterpolatingParent

The parent resource.

---

##### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-awscc.sagemakerModelPackage.SagemakerModelPackageModelMetricsOutputReference.Initializer.parameter.terraformAttribute"></a>

- *Type:* *string

The attribute on the parent resource this class is referencing.

---

#### Methods <a name="Methods" id="Methods"></a>

| **Name** | **Description** |
| --- | --- |
| <code><a href="#@cdktn/provider-awscc.sagemakerModelPackage.SagemakerModelPackageModelMetricsOutputReference.computeFqn">ComputeFqn</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.sagemakerModelPackage.SagemakerModelPackageModelMetricsOutputReference.getAnyMapAttribute">GetAnyMapAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.sagemakerModelPackage.SagemakerModelPackageModelMetricsOutputReference.getBooleanAttribute">GetBooleanAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.sagemakerModelPackage.SagemakerModelPackageModelMetricsOutputReference.getBooleanMapAttribute">GetBooleanMapAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.sagemakerModelPackage.SagemakerModelPackageModelMetricsOutputReference.getListAttribute">GetListAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.sagemakerModelPackage.SagemakerModelPackageModelMetricsOutputReference.getNumberAttribute">GetNumberAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.sagemakerModelPackage.SagemakerModelPackageModelMetricsOutputReference.getNumberListAttribute">GetNumberListAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.sagemakerModelPackage.SagemakerModelPackageModelMetricsOutputReference.getNumberMapAttribute">GetNumberMapAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.sagemakerModelPackage.SagemakerModelPackageModelMetricsOutputReference.getStringAttribute">GetStringAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.sagemakerModelPackage.SagemakerModelPackageModelMetricsOutputReference.getStringMapAttribute">GetStringMapAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.sagemakerModelPackage.SagemakerModelPackageModelMetricsOutputReference.interpolationForAttribute">InterpolationForAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.sagemakerModelPackage.SagemakerModelPackageModelMetricsOutputReference.resolve">Resolve</a></code> | Produce the Token's value at resolution time. |
| <code><a href="#@cdktn/provider-awscc.sagemakerModelPackage.SagemakerModelPackageModelMetricsOutputReference.toString">ToString</a></code> | Return a string representation of this resolvable object. |
| <code><a href="#@cdktn/provider-awscc.sagemakerModelPackage.SagemakerModelPackageModelMetricsOutputReference.putBias">PutBias</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.sagemakerModelPackage.SagemakerModelPackageModelMetricsOutputReference.putExplainability">PutExplainability</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.sagemakerModelPackage.SagemakerModelPackageModelMetricsOutputReference.putModelDataQuality">PutModelDataQuality</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.sagemakerModelPackage.SagemakerModelPackageModelMetricsOutputReference.putModelQuality">PutModelQuality</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.sagemakerModelPackage.SagemakerModelPackageModelMetricsOutputReference.resetBias">ResetBias</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.sagemakerModelPackage.SagemakerModelPackageModelMetricsOutputReference.resetExplainability">ResetExplainability</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.sagemakerModelPackage.SagemakerModelPackageModelMetricsOutputReference.resetModelDataQuality">ResetModelDataQuality</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.sagemakerModelPackage.SagemakerModelPackageModelMetricsOutputReference.resetModelQuality">ResetModelQuality</a></code> | *No description.* |

---

##### `ComputeFqn` <a name="ComputeFqn" id="@cdktn/provider-awscc.sagemakerModelPackage.SagemakerModelPackageModelMetricsOutputReference.computeFqn"></a>

```go
func ComputeFqn() *string
```

##### `GetAnyMapAttribute` <a name="GetAnyMapAttribute" id="@cdktn/provider-awscc.sagemakerModelPackage.SagemakerModelPackageModelMetricsOutputReference.getAnyMapAttribute"></a>

```go
func GetAnyMapAttribute(terraformAttribute *string) *map[string]interface{}
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-awscc.sagemakerModelPackage.SagemakerModelPackageModelMetricsOutputReference.getAnyMapAttribute.parameter.terraformAttribute"></a>

- *Type:* *string

---

##### `GetBooleanAttribute` <a name="GetBooleanAttribute" id="@cdktn/provider-awscc.sagemakerModelPackage.SagemakerModelPackageModelMetricsOutputReference.getBooleanAttribute"></a>

```go
func GetBooleanAttribute(terraformAttribute *string) IResolvable
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-awscc.sagemakerModelPackage.SagemakerModelPackageModelMetricsOutputReference.getBooleanAttribute.parameter.terraformAttribute"></a>

- *Type:* *string

---

##### `GetBooleanMapAttribute` <a name="GetBooleanMapAttribute" id="@cdktn/provider-awscc.sagemakerModelPackage.SagemakerModelPackageModelMetricsOutputReference.getBooleanMapAttribute"></a>

```go
func GetBooleanMapAttribute(terraformAttribute *string) *map[string]*bool
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-awscc.sagemakerModelPackage.SagemakerModelPackageModelMetricsOutputReference.getBooleanMapAttribute.parameter.terraformAttribute"></a>

- *Type:* *string

---

##### `GetListAttribute` <a name="GetListAttribute" id="@cdktn/provider-awscc.sagemakerModelPackage.SagemakerModelPackageModelMetricsOutputReference.getListAttribute"></a>

```go
func GetListAttribute(terraformAttribute *string) *[]*string
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-awscc.sagemakerModelPackage.SagemakerModelPackageModelMetricsOutputReference.getListAttribute.parameter.terraformAttribute"></a>

- *Type:* *string

---

##### `GetNumberAttribute` <a name="GetNumberAttribute" id="@cdktn/provider-awscc.sagemakerModelPackage.SagemakerModelPackageModelMetricsOutputReference.getNumberAttribute"></a>

```go
func GetNumberAttribute(terraformAttribute *string) *f64
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-awscc.sagemakerModelPackage.SagemakerModelPackageModelMetricsOutputReference.getNumberAttribute.parameter.terraformAttribute"></a>

- *Type:* *string

---

##### `GetNumberListAttribute` <a name="GetNumberListAttribute" id="@cdktn/provider-awscc.sagemakerModelPackage.SagemakerModelPackageModelMetricsOutputReference.getNumberListAttribute"></a>

```go
func GetNumberListAttribute(terraformAttribute *string) *[]*f64
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-awscc.sagemakerModelPackage.SagemakerModelPackageModelMetricsOutputReference.getNumberListAttribute.parameter.terraformAttribute"></a>

- *Type:* *string

---

##### `GetNumberMapAttribute` <a name="GetNumberMapAttribute" id="@cdktn/provider-awscc.sagemakerModelPackage.SagemakerModelPackageModelMetricsOutputReference.getNumberMapAttribute"></a>

```go
func GetNumberMapAttribute(terraformAttribute *string) *map[string]*f64
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-awscc.sagemakerModelPackage.SagemakerModelPackageModelMetricsOutputReference.getNumberMapAttribute.parameter.terraformAttribute"></a>

- *Type:* *string

---

##### `GetStringAttribute` <a name="GetStringAttribute" id="@cdktn/provider-awscc.sagemakerModelPackage.SagemakerModelPackageModelMetricsOutputReference.getStringAttribute"></a>

```go
func GetStringAttribute(terraformAttribute *string) *string
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-awscc.sagemakerModelPackage.SagemakerModelPackageModelMetricsOutputReference.getStringAttribute.parameter.terraformAttribute"></a>

- *Type:* *string

---

##### `GetStringMapAttribute` <a name="GetStringMapAttribute" id="@cdktn/provider-awscc.sagemakerModelPackage.SagemakerModelPackageModelMetricsOutputReference.getStringMapAttribute"></a>

```go
func GetStringMapAttribute(terraformAttribute *string) *map[string]*string
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-awscc.sagemakerModelPackage.SagemakerModelPackageModelMetricsOutputReference.getStringMapAttribute.parameter.terraformAttribute"></a>

- *Type:* *string

---

##### `InterpolationForAttribute` <a name="InterpolationForAttribute" id="@cdktn/provider-awscc.sagemakerModelPackage.SagemakerModelPackageModelMetricsOutputReference.interpolationForAttribute"></a>

```go
func InterpolationForAttribute(property *string) IResolvable
```

###### `property`<sup>Required</sup> <a name="property" id="@cdktn/provider-awscc.sagemakerModelPackage.SagemakerModelPackageModelMetricsOutputReference.interpolationForAttribute.parameter.property"></a>

- *Type:* *string

---

##### `Resolve` <a name="Resolve" id="@cdktn/provider-awscc.sagemakerModelPackage.SagemakerModelPackageModelMetricsOutputReference.resolve"></a>

```go
func Resolve(_context IResolveContext) interface{}
```

Produce the Token's value at resolution time.

###### `_context`<sup>Required</sup> <a name="_context" id="@cdktn/provider-awscc.sagemakerModelPackage.SagemakerModelPackageModelMetricsOutputReference.resolve.parameter._context"></a>

- *Type:* github.com/open-constructs/cdk-terrain-go/cdktn.IResolveContext

---

##### `ToString` <a name="ToString" id="@cdktn/provider-awscc.sagemakerModelPackage.SagemakerModelPackageModelMetricsOutputReference.toString"></a>

```go
func ToString() *string
```

Return a string representation of this resolvable object.

Returns a reversible string representation.

##### `PutBias` <a name="PutBias" id="@cdktn/provider-awscc.sagemakerModelPackage.SagemakerModelPackageModelMetricsOutputReference.putBias"></a>

```go
func PutBias(value SagemakerModelPackageModelMetricsBias)
```

###### `value`<sup>Required</sup> <a name="value" id="@cdktn/provider-awscc.sagemakerModelPackage.SagemakerModelPackageModelMetricsOutputReference.putBias.parameter.value"></a>

- *Type:* <a href="#@cdktn/provider-awscc.sagemakerModelPackage.SagemakerModelPackageModelMetricsBias">SagemakerModelPackageModelMetricsBias</a>

---

##### `PutExplainability` <a name="PutExplainability" id="@cdktn/provider-awscc.sagemakerModelPackage.SagemakerModelPackageModelMetricsOutputReference.putExplainability"></a>

```go
func PutExplainability(value SagemakerModelPackageModelMetricsExplainability)
```

###### `value`<sup>Required</sup> <a name="value" id="@cdktn/provider-awscc.sagemakerModelPackage.SagemakerModelPackageModelMetricsOutputReference.putExplainability.parameter.value"></a>

- *Type:* <a href="#@cdktn/provider-awscc.sagemakerModelPackage.SagemakerModelPackageModelMetricsExplainability">SagemakerModelPackageModelMetricsExplainability</a>

---

##### `PutModelDataQuality` <a name="PutModelDataQuality" id="@cdktn/provider-awscc.sagemakerModelPackage.SagemakerModelPackageModelMetricsOutputReference.putModelDataQuality"></a>

```go
func PutModelDataQuality(value SagemakerModelPackageModelMetricsModelDataQuality)
```

###### `value`<sup>Required</sup> <a name="value" id="@cdktn/provider-awscc.sagemakerModelPackage.SagemakerModelPackageModelMetricsOutputReference.putModelDataQuality.parameter.value"></a>

- *Type:* <a href="#@cdktn/provider-awscc.sagemakerModelPackage.SagemakerModelPackageModelMetricsModelDataQuality">SagemakerModelPackageModelMetricsModelDataQuality</a>

---

##### `PutModelQuality` <a name="PutModelQuality" id="@cdktn/provider-awscc.sagemakerModelPackage.SagemakerModelPackageModelMetricsOutputReference.putModelQuality"></a>

```go
func PutModelQuality(value SagemakerModelPackageModelMetricsModelQuality)
```

###### `value`<sup>Required</sup> <a name="value" id="@cdktn/provider-awscc.sagemakerModelPackage.SagemakerModelPackageModelMetricsOutputReference.putModelQuality.parameter.value"></a>

- *Type:* <a href="#@cdktn/provider-awscc.sagemakerModelPackage.SagemakerModelPackageModelMetricsModelQuality">SagemakerModelPackageModelMetricsModelQuality</a>

---

##### `ResetBias` <a name="ResetBias" id="@cdktn/provider-awscc.sagemakerModelPackage.SagemakerModelPackageModelMetricsOutputReference.resetBias"></a>

```go
func ResetBias()
```

##### `ResetExplainability` <a name="ResetExplainability" id="@cdktn/provider-awscc.sagemakerModelPackage.SagemakerModelPackageModelMetricsOutputReference.resetExplainability"></a>

```go
func ResetExplainability()
```

##### `ResetModelDataQuality` <a name="ResetModelDataQuality" id="@cdktn/provider-awscc.sagemakerModelPackage.SagemakerModelPackageModelMetricsOutputReference.resetModelDataQuality"></a>

```go
func ResetModelDataQuality()
```

##### `ResetModelQuality` <a name="ResetModelQuality" id="@cdktn/provider-awscc.sagemakerModelPackage.SagemakerModelPackageModelMetricsOutputReference.resetModelQuality"></a>

```go
func ResetModelQuality()
```


#### Properties <a name="Properties" id="Properties"></a>

| **Name** | **Type** | **Description** |
| --- | --- | --- |
| <code><a href="#@cdktn/provider-awscc.sagemakerModelPackage.SagemakerModelPackageModelMetricsOutputReference.property.creationStack">CreationStack</a></code> | <code>*[]*string</code> | The creation stack of this resolvable which will be appended to errors thrown during resolution. |
| <code><a href="#@cdktn/provider-awscc.sagemakerModelPackage.SagemakerModelPackageModelMetricsOutputReference.property.fqn">Fqn</a></code> | <code>*string</code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.sagemakerModelPackage.SagemakerModelPackageModelMetricsOutputReference.property.bias">Bias</a></code> | <code><a href="#@cdktn/provider-awscc.sagemakerModelPackage.SagemakerModelPackageModelMetricsBiasOutputReference">SagemakerModelPackageModelMetricsBiasOutputReference</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.sagemakerModelPackage.SagemakerModelPackageModelMetricsOutputReference.property.explainability">Explainability</a></code> | <code><a href="#@cdktn/provider-awscc.sagemakerModelPackage.SagemakerModelPackageModelMetricsExplainabilityOutputReference">SagemakerModelPackageModelMetricsExplainabilityOutputReference</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.sagemakerModelPackage.SagemakerModelPackageModelMetricsOutputReference.property.modelDataQuality">ModelDataQuality</a></code> | <code><a href="#@cdktn/provider-awscc.sagemakerModelPackage.SagemakerModelPackageModelMetricsModelQualityOutputReference">SagemakerModelPackageModelMetricsModelQualityOutputReference</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.sagemakerModelPackage.SagemakerModelPackageModelMetricsOutputReference.property.modelQuality">ModelQuality</a></code> | <code><a href="#@cdktn/provider-awscc.sagemakerModelPackage.SagemakerModelPackageModelMetricsModelQualityOutputReference">SagemakerModelPackageModelMetricsModelQualityOutputReference</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.sagemakerModelPackage.SagemakerModelPackageModelMetricsOutputReference.property.biasInput">BiasInput</a></code> | <code>interface{}</code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.sagemakerModelPackage.SagemakerModelPackageModelMetricsOutputReference.property.explainabilityInput">ExplainabilityInput</a></code> | <code>interface{}</code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.sagemakerModelPackage.SagemakerModelPackageModelMetricsOutputReference.property.modelDataQualityInput">ModelDataQualityInput</a></code> | <code>interface{}</code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.sagemakerModelPackage.SagemakerModelPackageModelMetricsOutputReference.property.modelQualityInput">ModelQualityInput</a></code> | <code>interface{}</code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.sagemakerModelPackage.SagemakerModelPackageModelMetricsOutputReference.property.internalValue">InternalValue</a></code> | <code>interface{}</code> | *No description.* |

---

##### `CreationStack`<sup>Required</sup> <a name="CreationStack" id="@cdktn/provider-awscc.sagemakerModelPackage.SagemakerModelPackageModelMetricsOutputReference.property.creationStack"></a>

```go
func CreationStack() *[]*string
```

- *Type:* *[]*string

The creation stack of this resolvable which will be appended to errors thrown during resolution.

If this returns an empty array the stack will not be attached.

---

##### `Fqn`<sup>Required</sup> <a name="Fqn" id="@cdktn/provider-awscc.sagemakerModelPackage.SagemakerModelPackageModelMetricsOutputReference.property.fqn"></a>

```go
func Fqn() *string
```

- *Type:* *string

---

##### `Bias`<sup>Required</sup> <a name="Bias" id="@cdktn/provider-awscc.sagemakerModelPackage.SagemakerModelPackageModelMetricsOutputReference.property.bias"></a>

```go
func Bias() SagemakerModelPackageModelMetricsBiasOutputReference
```

- *Type:* <a href="#@cdktn/provider-awscc.sagemakerModelPackage.SagemakerModelPackageModelMetricsBiasOutputReference">SagemakerModelPackageModelMetricsBiasOutputReference</a>

---

##### `Explainability`<sup>Required</sup> <a name="Explainability" id="@cdktn/provider-awscc.sagemakerModelPackage.SagemakerModelPackageModelMetricsOutputReference.property.explainability"></a>

```go
func Explainability() SagemakerModelPackageModelMetricsExplainabilityOutputReference
```

- *Type:* <a href="#@cdktn/provider-awscc.sagemakerModelPackage.SagemakerModelPackageModelMetricsExplainabilityOutputReference">SagemakerModelPackageModelMetricsExplainabilityOutputReference</a>

---

##### `ModelDataQuality`<sup>Required</sup> <a name="ModelDataQuality" id="@cdktn/provider-awscc.sagemakerModelPackage.SagemakerModelPackageModelMetricsOutputReference.property.modelDataQuality"></a>

```go
func ModelDataQuality() SagemakerModelPackageModelMetricsModelQualityOutputReference
```

- *Type:* <a href="#@cdktn/provider-awscc.sagemakerModelPackage.SagemakerModelPackageModelMetricsModelQualityOutputReference">SagemakerModelPackageModelMetricsModelQualityOutputReference</a>

---

##### `ModelQuality`<sup>Required</sup> <a name="ModelQuality" id="@cdktn/provider-awscc.sagemakerModelPackage.SagemakerModelPackageModelMetricsOutputReference.property.modelQuality"></a>

```go
func ModelQuality() SagemakerModelPackageModelMetricsModelQualityOutputReference
```

- *Type:* <a href="#@cdktn/provider-awscc.sagemakerModelPackage.SagemakerModelPackageModelMetricsModelQualityOutputReference">SagemakerModelPackageModelMetricsModelQualityOutputReference</a>

---

##### `BiasInput`<sup>Optional</sup> <a name="BiasInput" id="@cdktn/provider-awscc.sagemakerModelPackage.SagemakerModelPackageModelMetricsOutputReference.property.biasInput"></a>

```go
func BiasInput() interface{}
```

- *Type:* interface{}

---

##### `ExplainabilityInput`<sup>Optional</sup> <a name="ExplainabilityInput" id="@cdktn/provider-awscc.sagemakerModelPackage.SagemakerModelPackageModelMetricsOutputReference.property.explainabilityInput"></a>

```go
func ExplainabilityInput() interface{}
```

- *Type:* interface{}

---

##### `ModelDataQualityInput`<sup>Optional</sup> <a name="ModelDataQualityInput" id="@cdktn/provider-awscc.sagemakerModelPackage.SagemakerModelPackageModelMetricsOutputReference.property.modelDataQualityInput"></a>

```go
func ModelDataQualityInput() interface{}
```

- *Type:* interface{}

---

##### `ModelQualityInput`<sup>Optional</sup> <a name="ModelQualityInput" id="@cdktn/provider-awscc.sagemakerModelPackage.SagemakerModelPackageModelMetricsOutputReference.property.modelQualityInput"></a>

```go
func ModelQualityInput() interface{}
```

- *Type:* interface{}

---

##### `InternalValue`<sup>Optional</sup> <a name="InternalValue" id="@cdktn/provider-awscc.sagemakerModelPackage.SagemakerModelPackageModelMetricsOutputReference.property.internalValue"></a>

```go
func InternalValue() interface{}
```

- *Type:* interface{}

---


### SagemakerModelPackageModelPackageStatusDetailsOutputReference <a name="SagemakerModelPackageModelPackageStatusDetailsOutputReference" id="@cdktn/provider-awscc.sagemakerModelPackage.SagemakerModelPackageModelPackageStatusDetailsOutputReference"></a>

#### Initializers <a name="Initializers" id="@cdktn/provider-awscc.sagemakerModelPackage.SagemakerModelPackageModelPackageStatusDetailsOutputReference.Initializer"></a>

```go
import "github.com/cdktn-io/cdktn-provider-awscc-go/sagemaker/v3/sagemakermodelpackage"

sagemakermodelpackage.NewSagemakerModelPackageModelPackageStatusDetailsOutputReference(terraformResource IInterpolatingParent, terraformAttribute *string) SagemakerModelPackageModelPackageStatusDetailsOutputReference
```

| **Name** | **Type** | **Description** |
| --- | --- | --- |
| <code><a href="#@cdktn/provider-awscc.sagemakerModelPackage.SagemakerModelPackageModelPackageStatusDetailsOutputReference.Initializer.parameter.terraformResource">terraformResource</a></code> | <code>github.com/open-constructs/cdk-terrain-go/cdktn.IInterpolatingParent</code> | The parent resource. |
| <code><a href="#@cdktn/provider-awscc.sagemakerModelPackage.SagemakerModelPackageModelPackageStatusDetailsOutputReference.Initializer.parameter.terraformAttribute">terraformAttribute</a></code> | <code>*string</code> | The attribute on the parent resource this class is referencing. |

---

##### `terraformResource`<sup>Required</sup> <a name="terraformResource" id="@cdktn/provider-awscc.sagemakerModelPackage.SagemakerModelPackageModelPackageStatusDetailsOutputReference.Initializer.parameter.terraformResource"></a>

- *Type:* github.com/open-constructs/cdk-terrain-go/cdktn.IInterpolatingParent

The parent resource.

---

##### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-awscc.sagemakerModelPackage.SagemakerModelPackageModelPackageStatusDetailsOutputReference.Initializer.parameter.terraformAttribute"></a>

- *Type:* *string

The attribute on the parent resource this class is referencing.

---

#### Methods <a name="Methods" id="Methods"></a>

| **Name** | **Description** |
| --- | --- |
| <code><a href="#@cdktn/provider-awscc.sagemakerModelPackage.SagemakerModelPackageModelPackageStatusDetailsOutputReference.computeFqn">ComputeFqn</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.sagemakerModelPackage.SagemakerModelPackageModelPackageStatusDetailsOutputReference.getAnyMapAttribute">GetAnyMapAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.sagemakerModelPackage.SagemakerModelPackageModelPackageStatusDetailsOutputReference.getBooleanAttribute">GetBooleanAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.sagemakerModelPackage.SagemakerModelPackageModelPackageStatusDetailsOutputReference.getBooleanMapAttribute">GetBooleanMapAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.sagemakerModelPackage.SagemakerModelPackageModelPackageStatusDetailsOutputReference.getListAttribute">GetListAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.sagemakerModelPackage.SagemakerModelPackageModelPackageStatusDetailsOutputReference.getNumberAttribute">GetNumberAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.sagemakerModelPackage.SagemakerModelPackageModelPackageStatusDetailsOutputReference.getNumberListAttribute">GetNumberListAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.sagemakerModelPackage.SagemakerModelPackageModelPackageStatusDetailsOutputReference.getNumberMapAttribute">GetNumberMapAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.sagemakerModelPackage.SagemakerModelPackageModelPackageStatusDetailsOutputReference.getStringAttribute">GetStringAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.sagemakerModelPackage.SagemakerModelPackageModelPackageStatusDetailsOutputReference.getStringMapAttribute">GetStringMapAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.sagemakerModelPackage.SagemakerModelPackageModelPackageStatusDetailsOutputReference.interpolationForAttribute">InterpolationForAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.sagemakerModelPackage.SagemakerModelPackageModelPackageStatusDetailsOutputReference.resolve">Resolve</a></code> | Produce the Token's value at resolution time. |
| <code><a href="#@cdktn/provider-awscc.sagemakerModelPackage.SagemakerModelPackageModelPackageStatusDetailsOutputReference.toString">ToString</a></code> | Return a string representation of this resolvable object. |
| <code><a href="#@cdktn/provider-awscc.sagemakerModelPackage.SagemakerModelPackageModelPackageStatusDetailsOutputReference.putValidationStatuses">PutValidationStatuses</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.sagemakerModelPackage.SagemakerModelPackageModelPackageStatusDetailsOutputReference.resetValidationStatuses">ResetValidationStatuses</a></code> | *No description.* |

---

##### `ComputeFqn` <a name="ComputeFqn" id="@cdktn/provider-awscc.sagemakerModelPackage.SagemakerModelPackageModelPackageStatusDetailsOutputReference.computeFqn"></a>

```go
func ComputeFqn() *string
```

##### `GetAnyMapAttribute` <a name="GetAnyMapAttribute" id="@cdktn/provider-awscc.sagemakerModelPackage.SagemakerModelPackageModelPackageStatusDetailsOutputReference.getAnyMapAttribute"></a>

```go
func GetAnyMapAttribute(terraformAttribute *string) *map[string]interface{}
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-awscc.sagemakerModelPackage.SagemakerModelPackageModelPackageStatusDetailsOutputReference.getAnyMapAttribute.parameter.terraformAttribute"></a>

- *Type:* *string

---

##### `GetBooleanAttribute` <a name="GetBooleanAttribute" id="@cdktn/provider-awscc.sagemakerModelPackage.SagemakerModelPackageModelPackageStatusDetailsOutputReference.getBooleanAttribute"></a>

```go
func GetBooleanAttribute(terraformAttribute *string) IResolvable
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-awscc.sagemakerModelPackage.SagemakerModelPackageModelPackageStatusDetailsOutputReference.getBooleanAttribute.parameter.terraformAttribute"></a>

- *Type:* *string

---

##### `GetBooleanMapAttribute` <a name="GetBooleanMapAttribute" id="@cdktn/provider-awscc.sagemakerModelPackage.SagemakerModelPackageModelPackageStatusDetailsOutputReference.getBooleanMapAttribute"></a>

```go
func GetBooleanMapAttribute(terraformAttribute *string) *map[string]*bool
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-awscc.sagemakerModelPackage.SagemakerModelPackageModelPackageStatusDetailsOutputReference.getBooleanMapAttribute.parameter.terraformAttribute"></a>

- *Type:* *string

---

##### `GetListAttribute` <a name="GetListAttribute" id="@cdktn/provider-awscc.sagemakerModelPackage.SagemakerModelPackageModelPackageStatusDetailsOutputReference.getListAttribute"></a>

```go
func GetListAttribute(terraformAttribute *string) *[]*string
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-awscc.sagemakerModelPackage.SagemakerModelPackageModelPackageStatusDetailsOutputReference.getListAttribute.parameter.terraformAttribute"></a>

- *Type:* *string

---

##### `GetNumberAttribute` <a name="GetNumberAttribute" id="@cdktn/provider-awscc.sagemakerModelPackage.SagemakerModelPackageModelPackageStatusDetailsOutputReference.getNumberAttribute"></a>

```go
func GetNumberAttribute(terraformAttribute *string) *f64
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-awscc.sagemakerModelPackage.SagemakerModelPackageModelPackageStatusDetailsOutputReference.getNumberAttribute.parameter.terraformAttribute"></a>

- *Type:* *string

---

##### `GetNumberListAttribute` <a name="GetNumberListAttribute" id="@cdktn/provider-awscc.sagemakerModelPackage.SagemakerModelPackageModelPackageStatusDetailsOutputReference.getNumberListAttribute"></a>

```go
func GetNumberListAttribute(terraformAttribute *string) *[]*f64
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-awscc.sagemakerModelPackage.SagemakerModelPackageModelPackageStatusDetailsOutputReference.getNumberListAttribute.parameter.terraformAttribute"></a>

- *Type:* *string

---

##### `GetNumberMapAttribute` <a name="GetNumberMapAttribute" id="@cdktn/provider-awscc.sagemakerModelPackage.SagemakerModelPackageModelPackageStatusDetailsOutputReference.getNumberMapAttribute"></a>

```go
func GetNumberMapAttribute(terraformAttribute *string) *map[string]*f64
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-awscc.sagemakerModelPackage.SagemakerModelPackageModelPackageStatusDetailsOutputReference.getNumberMapAttribute.parameter.terraformAttribute"></a>

- *Type:* *string

---

##### `GetStringAttribute` <a name="GetStringAttribute" id="@cdktn/provider-awscc.sagemakerModelPackage.SagemakerModelPackageModelPackageStatusDetailsOutputReference.getStringAttribute"></a>

```go
func GetStringAttribute(terraformAttribute *string) *string
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-awscc.sagemakerModelPackage.SagemakerModelPackageModelPackageStatusDetailsOutputReference.getStringAttribute.parameter.terraformAttribute"></a>

- *Type:* *string

---

##### `GetStringMapAttribute` <a name="GetStringMapAttribute" id="@cdktn/provider-awscc.sagemakerModelPackage.SagemakerModelPackageModelPackageStatusDetailsOutputReference.getStringMapAttribute"></a>

```go
func GetStringMapAttribute(terraformAttribute *string) *map[string]*string
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-awscc.sagemakerModelPackage.SagemakerModelPackageModelPackageStatusDetailsOutputReference.getStringMapAttribute.parameter.terraformAttribute"></a>

- *Type:* *string

---

##### `InterpolationForAttribute` <a name="InterpolationForAttribute" id="@cdktn/provider-awscc.sagemakerModelPackage.SagemakerModelPackageModelPackageStatusDetailsOutputReference.interpolationForAttribute"></a>

```go
func InterpolationForAttribute(property *string) IResolvable
```

###### `property`<sup>Required</sup> <a name="property" id="@cdktn/provider-awscc.sagemakerModelPackage.SagemakerModelPackageModelPackageStatusDetailsOutputReference.interpolationForAttribute.parameter.property"></a>

- *Type:* *string

---

##### `Resolve` <a name="Resolve" id="@cdktn/provider-awscc.sagemakerModelPackage.SagemakerModelPackageModelPackageStatusDetailsOutputReference.resolve"></a>

```go
func Resolve(_context IResolveContext) interface{}
```

Produce the Token's value at resolution time.

###### `_context`<sup>Required</sup> <a name="_context" id="@cdktn/provider-awscc.sagemakerModelPackage.SagemakerModelPackageModelPackageStatusDetailsOutputReference.resolve.parameter._context"></a>

- *Type:* github.com/open-constructs/cdk-terrain-go/cdktn.IResolveContext

---

##### `ToString` <a name="ToString" id="@cdktn/provider-awscc.sagemakerModelPackage.SagemakerModelPackageModelPackageStatusDetailsOutputReference.toString"></a>

```go
func ToString() *string
```

Return a string representation of this resolvable object.

Returns a reversible string representation.

##### `PutValidationStatuses` <a name="PutValidationStatuses" id="@cdktn/provider-awscc.sagemakerModelPackage.SagemakerModelPackageModelPackageStatusDetailsOutputReference.putValidationStatuses"></a>

```go
func PutValidationStatuses(value interface{})
```

###### `value`<sup>Required</sup> <a name="value" id="@cdktn/provider-awscc.sagemakerModelPackage.SagemakerModelPackageModelPackageStatusDetailsOutputReference.putValidationStatuses.parameter.value"></a>

- *Type:* interface{}

---

##### `ResetValidationStatuses` <a name="ResetValidationStatuses" id="@cdktn/provider-awscc.sagemakerModelPackage.SagemakerModelPackageModelPackageStatusDetailsOutputReference.resetValidationStatuses"></a>

```go
func ResetValidationStatuses()
```


#### Properties <a name="Properties" id="Properties"></a>

| **Name** | **Type** | **Description** |
| --- | --- | --- |
| <code><a href="#@cdktn/provider-awscc.sagemakerModelPackage.SagemakerModelPackageModelPackageStatusDetailsOutputReference.property.creationStack">CreationStack</a></code> | <code>*[]*string</code> | The creation stack of this resolvable which will be appended to errors thrown during resolution. |
| <code><a href="#@cdktn/provider-awscc.sagemakerModelPackage.SagemakerModelPackageModelPackageStatusDetailsOutputReference.property.fqn">Fqn</a></code> | <code>*string</code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.sagemakerModelPackage.SagemakerModelPackageModelPackageStatusDetailsOutputReference.property.validationStatuses">ValidationStatuses</a></code> | <code><a href="#@cdktn/provider-awscc.sagemakerModelPackage.SagemakerModelPackageModelPackageStatusDetailsValidationStatusesList">SagemakerModelPackageModelPackageStatusDetailsValidationStatusesList</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.sagemakerModelPackage.SagemakerModelPackageModelPackageStatusDetailsOutputReference.property.validationStatusesInput">ValidationStatusesInput</a></code> | <code>interface{}</code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.sagemakerModelPackage.SagemakerModelPackageModelPackageStatusDetailsOutputReference.property.internalValue">InternalValue</a></code> | <code>interface{}</code> | *No description.* |

---

##### `CreationStack`<sup>Required</sup> <a name="CreationStack" id="@cdktn/provider-awscc.sagemakerModelPackage.SagemakerModelPackageModelPackageStatusDetailsOutputReference.property.creationStack"></a>

```go
func CreationStack() *[]*string
```

- *Type:* *[]*string

The creation stack of this resolvable which will be appended to errors thrown during resolution.

If this returns an empty array the stack will not be attached.

---

##### `Fqn`<sup>Required</sup> <a name="Fqn" id="@cdktn/provider-awscc.sagemakerModelPackage.SagemakerModelPackageModelPackageStatusDetailsOutputReference.property.fqn"></a>

```go
func Fqn() *string
```

- *Type:* *string

---

##### `ValidationStatuses`<sup>Required</sup> <a name="ValidationStatuses" id="@cdktn/provider-awscc.sagemakerModelPackage.SagemakerModelPackageModelPackageStatusDetailsOutputReference.property.validationStatuses"></a>

```go
func ValidationStatuses() SagemakerModelPackageModelPackageStatusDetailsValidationStatusesList
```

- *Type:* <a href="#@cdktn/provider-awscc.sagemakerModelPackage.SagemakerModelPackageModelPackageStatusDetailsValidationStatusesList">SagemakerModelPackageModelPackageStatusDetailsValidationStatusesList</a>

---

##### `ValidationStatusesInput`<sup>Optional</sup> <a name="ValidationStatusesInput" id="@cdktn/provider-awscc.sagemakerModelPackage.SagemakerModelPackageModelPackageStatusDetailsOutputReference.property.validationStatusesInput"></a>

```go
func ValidationStatusesInput() interface{}
```

- *Type:* interface{}

---

##### `InternalValue`<sup>Optional</sup> <a name="InternalValue" id="@cdktn/provider-awscc.sagemakerModelPackage.SagemakerModelPackageModelPackageStatusDetailsOutputReference.property.internalValue"></a>

```go
func InternalValue() interface{}
```

- *Type:* interface{}

---


### SagemakerModelPackageModelPackageStatusDetailsValidationStatusesList <a name="SagemakerModelPackageModelPackageStatusDetailsValidationStatusesList" id="@cdktn/provider-awscc.sagemakerModelPackage.SagemakerModelPackageModelPackageStatusDetailsValidationStatusesList"></a>

#### Initializers <a name="Initializers" id="@cdktn/provider-awscc.sagemakerModelPackage.SagemakerModelPackageModelPackageStatusDetailsValidationStatusesList.Initializer"></a>

```go
import "github.com/cdktn-io/cdktn-provider-awscc-go/sagemaker/v3/sagemakermodelpackage"

sagemakermodelpackage.NewSagemakerModelPackageModelPackageStatusDetailsValidationStatusesList(terraformResource IInterpolatingParent, terraformAttribute *string, wrapsSet *bool) SagemakerModelPackageModelPackageStatusDetailsValidationStatusesList
```

| **Name** | **Type** | **Description** |
| --- | --- | --- |
| <code><a href="#@cdktn/provider-awscc.sagemakerModelPackage.SagemakerModelPackageModelPackageStatusDetailsValidationStatusesList.Initializer.parameter.terraformResource">terraformResource</a></code> | <code>github.com/open-constructs/cdk-terrain-go/cdktn.IInterpolatingParent</code> | The parent resource. |
| <code><a href="#@cdktn/provider-awscc.sagemakerModelPackage.SagemakerModelPackageModelPackageStatusDetailsValidationStatusesList.Initializer.parameter.terraformAttribute">terraformAttribute</a></code> | <code>*string</code> | The attribute on the parent resource this class is referencing. |
| <code><a href="#@cdktn/provider-awscc.sagemakerModelPackage.SagemakerModelPackageModelPackageStatusDetailsValidationStatusesList.Initializer.parameter.wrapsSet">wrapsSet</a></code> | <code>*bool</code> | whether the list is wrapping a set (will add tolist() to be able to access an item via an index). |

---

##### `terraformResource`<sup>Required</sup> <a name="terraformResource" id="@cdktn/provider-awscc.sagemakerModelPackage.SagemakerModelPackageModelPackageStatusDetailsValidationStatusesList.Initializer.parameter.terraformResource"></a>

- *Type:* github.com/open-constructs/cdk-terrain-go/cdktn.IInterpolatingParent

The parent resource.

---

##### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-awscc.sagemakerModelPackage.SagemakerModelPackageModelPackageStatusDetailsValidationStatusesList.Initializer.parameter.terraformAttribute"></a>

- *Type:* *string

The attribute on the parent resource this class is referencing.

---

##### `wrapsSet`<sup>Required</sup> <a name="wrapsSet" id="@cdktn/provider-awscc.sagemakerModelPackage.SagemakerModelPackageModelPackageStatusDetailsValidationStatusesList.Initializer.parameter.wrapsSet"></a>

- *Type:* *bool

whether the list is wrapping a set (will add tolist() to be able to access an item via an index).

---

#### Methods <a name="Methods" id="Methods"></a>

| **Name** | **Description** |
| --- | --- |
| <code><a href="#@cdktn/provider-awscc.sagemakerModelPackage.SagemakerModelPackageModelPackageStatusDetailsValidationStatusesList.allWithMapKey">AllWithMapKey</a></code> | Creating an iterator for this complex list. |
| <code><a href="#@cdktn/provider-awscc.sagemakerModelPackage.SagemakerModelPackageModelPackageStatusDetailsValidationStatusesList.computeFqn">ComputeFqn</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.sagemakerModelPackage.SagemakerModelPackageModelPackageStatusDetailsValidationStatusesList.resolve">Resolve</a></code> | Produce the Token's value at resolution time. |
| <code><a href="#@cdktn/provider-awscc.sagemakerModelPackage.SagemakerModelPackageModelPackageStatusDetailsValidationStatusesList.toString">ToString</a></code> | Return a string representation of this resolvable object. |
| <code><a href="#@cdktn/provider-awscc.sagemakerModelPackage.SagemakerModelPackageModelPackageStatusDetailsValidationStatusesList.get">Get</a></code> | *No description.* |

---

##### `AllWithMapKey` <a name="AllWithMapKey" id="@cdktn/provider-awscc.sagemakerModelPackage.SagemakerModelPackageModelPackageStatusDetailsValidationStatusesList.allWithMapKey"></a>

```go
func AllWithMapKey(mapKeyAttributeName *string) DynamicListTerraformIterator
```

Creating an iterator for this complex list.

The list will be converted into a map with the mapKeyAttributeName as the key.

###### `mapKeyAttributeName`<sup>Required</sup> <a name="mapKeyAttributeName" id="@cdktn/provider-awscc.sagemakerModelPackage.SagemakerModelPackageModelPackageStatusDetailsValidationStatusesList.allWithMapKey.parameter.mapKeyAttributeName"></a>

- *Type:* *string

---

##### `ComputeFqn` <a name="ComputeFqn" id="@cdktn/provider-awscc.sagemakerModelPackage.SagemakerModelPackageModelPackageStatusDetailsValidationStatusesList.computeFqn"></a>

```go
func ComputeFqn() *string
```

##### `Resolve` <a name="Resolve" id="@cdktn/provider-awscc.sagemakerModelPackage.SagemakerModelPackageModelPackageStatusDetailsValidationStatusesList.resolve"></a>

```go
func Resolve(_context IResolveContext) interface{}
```

Produce the Token's value at resolution time.

###### `_context`<sup>Required</sup> <a name="_context" id="@cdktn/provider-awscc.sagemakerModelPackage.SagemakerModelPackageModelPackageStatusDetailsValidationStatusesList.resolve.parameter._context"></a>

- *Type:* github.com/open-constructs/cdk-terrain-go/cdktn.IResolveContext

---

##### `ToString` <a name="ToString" id="@cdktn/provider-awscc.sagemakerModelPackage.SagemakerModelPackageModelPackageStatusDetailsValidationStatusesList.toString"></a>

```go
func ToString() *string
```

Return a string representation of this resolvable object.

Returns a reversible string representation.

##### `Get` <a name="Get" id="@cdktn/provider-awscc.sagemakerModelPackage.SagemakerModelPackageModelPackageStatusDetailsValidationStatusesList.get"></a>

```go
func Get(index *f64) SagemakerModelPackageModelPackageStatusDetailsValidationStatusesOutputReference
```

###### `index`<sup>Required</sup> <a name="index" id="@cdktn/provider-awscc.sagemakerModelPackage.SagemakerModelPackageModelPackageStatusDetailsValidationStatusesList.get.parameter.index"></a>

- *Type:* *f64

the index of the item to return.

---


#### Properties <a name="Properties" id="Properties"></a>

| **Name** | **Type** | **Description** |
| --- | --- | --- |
| <code><a href="#@cdktn/provider-awscc.sagemakerModelPackage.SagemakerModelPackageModelPackageStatusDetailsValidationStatusesList.property.creationStack">CreationStack</a></code> | <code>*[]*string</code> | The creation stack of this resolvable which will be appended to errors thrown during resolution. |
| <code><a href="#@cdktn/provider-awscc.sagemakerModelPackage.SagemakerModelPackageModelPackageStatusDetailsValidationStatusesList.property.fqn">Fqn</a></code> | <code>*string</code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.sagemakerModelPackage.SagemakerModelPackageModelPackageStatusDetailsValidationStatusesList.property.internalValue">InternalValue</a></code> | <code>interface{}</code> | *No description.* |

---

##### `CreationStack`<sup>Required</sup> <a name="CreationStack" id="@cdktn/provider-awscc.sagemakerModelPackage.SagemakerModelPackageModelPackageStatusDetailsValidationStatusesList.property.creationStack"></a>

```go
func CreationStack() *[]*string
```

- *Type:* *[]*string

The creation stack of this resolvable which will be appended to errors thrown during resolution.

If this returns an empty array the stack will not be attached.

---

##### `Fqn`<sup>Required</sup> <a name="Fqn" id="@cdktn/provider-awscc.sagemakerModelPackage.SagemakerModelPackageModelPackageStatusDetailsValidationStatusesList.property.fqn"></a>

```go
func Fqn() *string
```

- *Type:* *string

---

##### `InternalValue`<sup>Optional</sup> <a name="InternalValue" id="@cdktn/provider-awscc.sagemakerModelPackage.SagemakerModelPackageModelPackageStatusDetailsValidationStatusesList.property.internalValue"></a>

```go
func InternalValue() interface{}
```

- *Type:* interface{}

---


### SagemakerModelPackageModelPackageStatusDetailsValidationStatusesOutputReference <a name="SagemakerModelPackageModelPackageStatusDetailsValidationStatusesOutputReference" id="@cdktn/provider-awscc.sagemakerModelPackage.SagemakerModelPackageModelPackageStatusDetailsValidationStatusesOutputReference"></a>

#### Initializers <a name="Initializers" id="@cdktn/provider-awscc.sagemakerModelPackage.SagemakerModelPackageModelPackageStatusDetailsValidationStatusesOutputReference.Initializer"></a>

```go
import "github.com/cdktn-io/cdktn-provider-awscc-go/sagemaker/v3/sagemakermodelpackage"

sagemakermodelpackage.NewSagemakerModelPackageModelPackageStatusDetailsValidationStatusesOutputReference(terraformResource IInterpolatingParent, terraformAttribute *string, complexObjectIndex *f64, complexObjectIsFromSet *bool) SagemakerModelPackageModelPackageStatusDetailsValidationStatusesOutputReference
```

| **Name** | **Type** | **Description** |
| --- | --- | --- |
| <code><a href="#@cdktn/provider-awscc.sagemakerModelPackage.SagemakerModelPackageModelPackageStatusDetailsValidationStatusesOutputReference.Initializer.parameter.terraformResource">terraformResource</a></code> | <code>github.com/open-constructs/cdk-terrain-go/cdktn.IInterpolatingParent</code> | The parent resource. |
| <code><a href="#@cdktn/provider-awscc.sagemakerModelPackage.SagemakerModelPackageModelPackageStatusDetailsValidationStatusesOutputReference.Initializer.parameter.terraformAttribute">terraformAttribute</a></code> | <code>*string</code> | The attribute on the parent resource this class is referencing. |
| <code><a href="#@cdktn/provider-awscc.sagemakerModelPackage.SagemakerModelPackageModelPackageStatusDetailsValidationStatusesOutputReference.Initializer.parameter.complexObjectIndex">complexObjectIndex</a></code> | <code>*f64</code> | the index of this item in the list. |
| <code><a href="#@cdktn/provider-awscc.sagemakerModelPackage.SagemakerModelPackageModelPackageStatusDetailsValidationStatusesOutputReference.Initializer.parameter.complexObjectIsFromSet">complexObjectIsFromSet</a></code> | <code>*bool</code> | whether the list is wrapping a set (will add tolist() to be able to access an item via an index). |

---

##### `terraformResource`<sup>Required</sup> <a name="terraformResource" id="@cdktn/provider-awscc.sagemakerModelPackage.SagemakerModelPackageModelPackageStatusDetailsValidationStatusesOutputReference.Initializer.parameter.terraformResource"></a>

- *Type:* github.com/open-constructs/cdk-terrain-go/cdktn.IInterpolatingParent

The parent resource.

---

##### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-awscc.sagemakerModelPackage.SagemakerModelPackageModelPackageStatusDetailsValidationStatusesOutputReference.Initializer.parameter.terraformAttribute"></a>

- *Type:* *string

The attribute on the parent resource this class is referencing.

---

##### `complexObjectIndex`<sup>Required</sup> <a name="complexObjectIndex" id="@cdktn/provider-awscc.sagemakerModelPackage.SagemakerModelPackageModelPackageStatusDetailsValidationStatusesOutputReference.Initializer.parameter.complexObjectIndex"></a>

- *Type:* *f64

the index of this item in the list.

---

##### `complexObjectIsFromSet`<sup>Required</sup> <a name="complexObjectIsFromSet" id="@cdktn/provider-awscc.sagemakerModelPackage.SagemakerModelPackageModelPackageStatusDetailsValidationStatusesOutputReference.Initializer.parameter.complexObjectIsFromSet"></a>

- *Type:* *bool

whether the list is wrapping a set (will add tolist() to be able to access an item via an index).

---

#### Methods <a name="Methods" id="Methods"></a>

| **Name** | **Description** |
| --- | --- |
| <code><a href="#@cdktn/provider-awscc.sagemakerModelPackage.SagemakerModelPackageModelPackageStatusDetailsValidationStatusesOutputReference.computeFqn">ComputeFqn</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.sagemakerModelPackage.SagemakerModelPackageModelPackageStatusDetailsValidationStatusesOutputReference.getAnyMapAttribute">GetAnyMapAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.sagemakerModelPackage.SagemakerModelPackageModelPackageStatusDetailsValidationStatusesOutputReference.getBooleanAttribute">GetBooleanAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.sagemakerModelPackage.SagemakerModelPackageModelPackageStatusDetailsValidationStatusesOutputReference.getBooleanMapAttribute">GetBooleanMapAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.sagemakerModelPackage.SagemakerModelPackageModelPackageStatusDetailsValidationStatusesOutputReference.getListAttribute">GetListAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.sagemakerModelPackage.SagemakerModelPackageModelPackageStatusDetailsValidationStatusesOutputReference.getNumberAttribute">GetNumberAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.sagemakerModelPackage.SagemakerModelPackageModelPackageStatusDetailsValidationStatusesOutputReference.getNumberListAttribute">GetNumberListAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.sagemakerModelPackage.SagemakerModelPackageModelPackageStatusDetailsValidationStatusesOutputReference.getNumberMapAttribute">GetNumberMapAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.sagemakerModelPackage.SagemakerModelPackageModelPackageStatusDetailsValidationStatusesOutputReference.getStringAttribute">GetStringAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.sagemakerModelPackage.SagemakerModelPackageModelPackageStatusDetailsValidationStatusesOutputReference.getStringMapAttribute">GetStringMapAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.sagemakerModelPackage.SagemakerModelPackageModelPackageStatusDetailsValidationStatusesOutputReference.interpolationForAttribute">InterpolationForAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.sagemakerModelPackage.SagemakerModelPackageModelPackageStatusDetailsValidationStatusesOutputReference.resolve">Resolve</a></code> | Produce the Token's value at resolution time. |
| <code><a href="#@cdktn/provider-awscc.sagemakerModelPackage.SagemakerModelPackageModelPackageStatusDetailsValidationStatusesOutputReference.toString">ToString</a></code> | Return a string representation of this resolvable object. |
| <code><a href="#@cdktn/provider-awscc.sagemakerModelPackage.SagemakerModelPackageModelPackageStatusDetailsValidationStatusesOutputReference.resetFailureReason">ResetFailureReason</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.sagemakerModelPackage.SagemakerModelPackageModelPackageStatusDetailsValidationStatusesOutputReference.resetName">ResetName</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.sagemakerModelPackage.SagemakerModelPackageModelPackageStatusDetailsValidationStatusesOutputReference.resetStatus">ResetStatus</a></code> | *No description.* |

---

##### `ComputeFqn` <a name="ComputeFqn" id="@cdktn/provider-awscc.sagemakerModelPackage.SagemakerModelPackageModelPackageStatusDetailsValidationStatusesOutputReference.computeFqn"></a>

```go
func ComputeFqn() *string
```

##### `GetAnyMapAttribute` <a name="GetAnyMapAttribute" id="@cdktn/provider-awscc.sagemakerModelPackage.SagemakerModelPackageModelPackageStatusDetailsValidationStatusesOutputReference.getAnyMapAttribute"></a>

```go
func GetAnyMapAttribute(terraformAttribute *string) *map[string]interface{}
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-awscc.sagemakerModelPackage.SagemakerModelPackageModelPackageStatusDetailsValidationStatusesOutputReference.getAnyMapAttribute.parameter.terraformAttribute"></a>

- *Type:* *string

---

##### `GetBooleanAttribute` <a name="GetBooleanAttribute" id="@cdktn/provider-awscc.sagemakerModelPackage.SagemakerModelPackageModelPackageStatusDetailsValidationStatusesOutputReference.getBooleanAttribute"></a>

```go
func GetBooleanAttribute(terraformAttribute *string) IResolvable
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-awscc.sagemakerModelPackage.SagemakerModelPackageModelPackageStatusDetailsValidationStatusesOutputReference.getBooleanAttribute.parameter.terraformAttribute"></a>

- *Type:* *string

---

##### `GetBooleanMapAttribute` <a name="GetBooleanMapAttribute" id="@cdktn/provider-awscc.sagemakerModelPackage.SagemakerModelPackageModelPackageStatusDetailsValidationStatusesOutputReference.getBooleanMapAttribute"></a>

```go
func GetBooleanMapAttribute(terraformAttribute *string) *map[string]*bool
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-awscc.sagemakerModelPackage.SagemakerModelPackageModelPackageStatusDetailsValidationStatusesOutputReference.getBooleanMapAttribute.parameter.terraformAttribute"></a>

- *Type:* *string

---

##### `GetListAttribute` <a name="GetListAttribute" id="@cdktn/provider-awscc.sagemakerModelPackage.SagemakerModelPackageModelPackageStatusDetailsValidationStatusesOutputReference.getListAttribute"></a>

```go
func GetListAttribute(terraformAttribute *string) *[]*string
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-awscc.sagemakerModelPackage.SagemakerModelPackageModelPackageStatusDetailsValidationStatusesOutputReference.getListAttribute.parameter.terraformAttribute"></a>

- *Type:* *string

---

##### `GetNumberAttribute` <a name="GetNumberAttribute" id="@cdktn/provider-awscc.sagemakerModelPackage.SagemakerModelPackageModelPackageStatusDetailsValidationStatusesOutputReference.getNumberAttribute"></a>

```go
func GetNumberAttribute(terraformAttribute *string) *f64
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-awscc.sagemakerModelPackage.SagemakerModelPackageModelPackageStatusDetailsValidationStatusesOutputReference.getNumberAttribute.parameter.terraformAttribute"></a>

- *Type:* *string

---

##### `GetNumberListAttribute` <a name="GetNumberListAttribute" id="@cdktn/provider-awscc.sagemakerModelPackage.SagemakerModelPackageModelPackageStatusDetailsValidationStatusesOutputReference.getNumberListAttribute"></a>

```go
func GetNumberListAttribute(terraformAttribute *string) *[]*f64
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-awscc.sagemakerModelPackage.SagemakerModelPackageModelPackageStatusDetailsValidationStatusesOutputReference.getNumberListAttribute.parameter.terraformAttribute"></a>

- *Type:* *string

---

##### `GetNumberMapAttribute` <a name="GetNumberMapAttribute" id="@cdktn/provider-awscc.sagemakerModelPackage.SagemakerModelPackageModelPackageStatusDetailsValidationStatusesOutputReference.getNumberMapAttribute"></a>

```go
func GetNumberMapAttribute(terraformAttribute *string) *map[string]*f64
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-awscc.sagemakerModelPackage.SagemakerModelPackageModelPackageStatusDetailsValidationStatusesOutputReference.getNumberMapAttribute.parameter.terraformAttribute"></a>

- *Type:* *string

---

##### `GetStringAttribute` <a name="GetStringAttribute" id="@cdktn/provider-awscc.sagemakerModelPackage.SagemakerModelPackageModelPackageStatusDetailsValidationStatusesOutputReference.getStringAttribute"></a>

```go
func GetStringAttribute(terraformAttribute *string) *string
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-awscc.sagemakerModelPackage.SagemakerModelPackageModelPackageStatusDetailsValidationStatusesOutputReference.getStringAttribute.parameter.terraformAttribute"></a>

- *Type:* *string

---

##### `GetStringMapAttribute` <a name="GetStringMapAttribute" id="@cdktn/provider-awscc.sagemakerModelPackage.SagemakerModelPackageModelPackageStatusDetailsValidationStatusesOutputReference.getStringMapAttribute"></a>

```go
func GetStringMapAttribute(terraformAttribute *string) *map[string]*string
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-awscc.sagemakerModelPackage.SagemakerModelPackageModelPackageStatusDetailsValidationStatusesOutputReference.getStringMapAttribute.parameter.terraformAttribute"></a>

- *Type:* *string

---

##### `InterpolationForAttribute` <a name="InterpolationForAttribute" id="@cdktn/provider-awscc.sagemakerModelPackage.SagemakerModelPackageModelPackageStatusDetailsValidationStatusesOutputReference.interpolationForAttribute"></a>

```go
func InterpolationForAttribute(property *string) IResolvable
```

###### `property`<sup>Required</sup> <a name="property" id="@cdktn/provider-awscc.sagemakerModelPackage.SagemakerModelPackageModelPackageStatusDetailsValidationStatusesOutputReference.interpolationForAttribute.parameter.property"></a>

- *Type:* *string

---

##### `Resolve` <a name="Resolve" id="@cdktn/provider-awscc.sagemakerModelPackage.SagemakerModelPackageModelPackageStatusDetailsValidationStatusesOutputReference.resolve"></a>

```go
func Resolve(_context IResolveContext) interface{}
```

Produce the Token's value at resolution time.

###### `_context`<sup>Required</sup> <a name="_context" id="@cdktn/provider-awscc.sagemakerModelPackage.SagemakerModelPackageModelPackageStatusDetailsValidationStatusesOutputReference.resolve.parameter._context"></a>

- *Type:* github.com/open-constructs/cdk-terrain-go/cdktn.IResolveContext

---

##### `ToString` <a name="ToString" id="@cdktn/provider-awscc.sagemakerModelPackage.SagemakerModelPackageModelPackageStatusDetailsValidationStatusesOutputReference.toString"></a>

```go
func ToString() *string
```

Return a string representation of this resolvable object.

Returns a reversible string representation.

##### `ResetFailureReason` <a name="ResetFailureReason" id="@cdktn/provider-awscc.sagemakerModelPackage.SagemakerModelPackageModelPackageStatusDetailsValidationStatusesOutputReference.resetFailureReason"></a>

```go
func ResetFailureReason()
```

##### `ResetName` <a name="ResetName" id="@cdktn/provider-awscc.sagemakerModelPackage.SagemakerModelPackageModelPackageStatusDetailsValidationStatusesOutputReference.resetName"></a>

```go
func ResetName()
```

##### `ResetStatus` <a name="ResetStatus" id="@cdktn/provider-awscc.sagemakerModelPackage.SagemakerModelPackageModelPackageStatusDetailsValidationStatusesOutputReference.resetStatus"></a>

```go
func ResetStatus()
```


#### Properties <a name="Properties" id="Properties"></a>

| **Name** | **Type** | **Description** |
| --- | --- | --- |
| <code><a href="#@cdktn/provider-awscc.sagemakerModelPackage.SagemakerModelPackageModelPackageStatusDetailsValidationStatusesOutputReference.property.creationStack">CreationStack</a></code> | <code>*[]*string</code> | The creation stack of this resolvable which will be appended to errors thrown during resolution. |
| <code><a href="#@cdktn/provider-awscc.sagemakerModelPackage.SagemakerModelPackageModelPackageStatusDetailsValidationStatusesOutputReference.property.fqn">Fqn</a></code> | <code>*string</code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.sagemakerModelPackage.SagemakerModelPackageModelPackageStatusDetailsValidationStatusesOutputReference.property.failureReasonInput">FailureReasonInput</a></code> | <code>*string</code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.sagemakerModelPackage.SagemakerModelPackageModelPackageStatusDetailsValidationStatusesOutputReference.property.nameInput">NameInput</a></code> | <code>*string</code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.sagemakerModelPackage.SagemakerModelPackageModelPackageStatusDetailsValidationStatusesOutputReference.property.statusInput">StatusInput</a></code> | <code>*string</code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.sagemakerModelPackage.SagemakerModelPackageModelPackageStatusDetailsValidationStatusesOutputReference.property.failureReason">FailureReason</a></code> | <code>*string</code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.sagemakerModelPackage.SagemakerModelPackageModelPackageStatusDetailsValidationStatusesOutputReference.property.name">Name</a></code> | <code>*string</code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.sagemakerModelPackage.SagemakerModelPackageModelPackageStatusDetailsValidationStatusesOutputReference.property.status">Status</a></code> | <code>*string</code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.sagemakerModelPackage.SagemakerModelPackageModelPackageStatusDetailsValidationStatusesOutputReference.property.internalValue">InternalValue</a></code> | <code>interface{}</code> | *No description.* |

---

##### `CreationStack`<sup>Required</sup> <a name="CreationStack" id="@cdktn/provider-awscc.sagemakerModelPackage.SagemakerModelPackageModelPackageStatusDetailsValidationStatusesOutputReference.property.creationStack"></a>

```go
func CreationStack() *[]*string
```

- *Type:* *[]*string

The creation stack of this resolvable which will be appended to errors thrown during resolution.

If this returns an empty array the stack will not be attached.

---

##### `Fqn`<sup>Required</sup> <a name="Fqn" id="@cdktn/provider-awscc.sagemakerModelPackage.SagemakerModelPackageModelPackageStatusDetailsValidationStatusesOutputReference.property.fqn"></a>

```go
func Fqn() *string
```

- *Type:* *string

---

##### `FailureReasonInput`<sup>Optional</sup> <a name="FailureReasonInput" id="@cdktn/provider-awscc.sagemakerModelPackage.SagemakerModelPackageModelPackageStatusDetailsValidationStatusesOutputReference.property.failureReasonInput"></a>

```go
func FailureReasonInput() *string
```

- *Type:* *string

---

##### `NameInput`<sup>Optional</sup> <a name="NameInput" id="@cdktn/provider-awscc.sagemakerModelPackage.SagemakerModelPackageModelPackageStatusDetailsValidationStatusesOutputReference.property.nameInput"></a>

```go
func NameInput() *string
```

- *Type:* *string

---

##### `StatusInput`<sup>Optional</sup> <a name="StatusInput" id="@cdktn/provider-awscc.sagemakerModelPackage.SagemakerModelPackageModelPackageStatusDetailsValidationStatusesOutputReference.property.statusInput"></a>

```go
func StatusInput() *string
```

- *Type:* *string

---

##### `FailureReason`<sup>Required</sup> <a name="FailureReason" id="@cdktn/provider-awscc.sagemakerModelPackage.SagemakerModelPackageModelPackageStatusDetailsValidationStatusesOutputReference.property.failureReason"></a>

```go
func FailureReason() *string
```

- *Type:* *string

---

##### `Name`<sup>Required</sup> <a name="Name" id="@cdktn/provider-awscc.sagemakerModelPackage.SagemakerModelPackageModelPackageStatusDetailsValidationStatusesOutputReference.property.name"></a>

```go
func Name() *string
```

- *Type:* *string

---

##### `Status`<sup>Required</sup> <a name="Status" id="@cdktn/provider-awscc.sagemakerModelPackage.SagemakerModelPackageModelPackageStatusDetailsValidationStatusesOutputReference.property.status"></a>

```go
func Status() *string
```

- *Type:* *string

---

##### `InternalValue`<sup>Optional</sup> <a name="InternalValue" id="@cdktn/provider-awscc.sagemakerModelPackage.SagemakerModelPackageModelPackageStatusDetailsValidationStatusesOutputReference.property.internalValue"></a>

```go
func InternalValue() interface{}
```

- *Type:* interface{}

---


### SagemakerModelPackageSecurityConfigOutputReference <a name="SagemakerModelPackageSecurityConfigOutputReference" id="@cdktn/provider-awscc.sagemakerModelPackage.SagemakerModelPackageSecurityConfigOutputReference"></a>

#### Initializers <a name="Initializers" id="@cdktn/provider-awscc.sagemakerModelPackage.SagemakerModelPackageSecurityConfigOutputReference.Initializer"></a>

```go
import "github.com/cdktn-io/cdktn-provider-awscc-go/sagemaker/v3/sagemakermodelpackage"

sagemakermodelpackage.NewSagemakerModelPackageSecurityConfigOutputReference(terraformResource IInterpolatingParent, terraformAttribute *string) SagemakerModelPackageSecurityConfigOutputReference
```

| **Name** | **Type** | **Description** |
| --- | --- | --- |
| <code><a href="#@cdktn/provider-awscc.sagemakerModelPackage.SagemakerModelPackageSecurityConfigOutputReference.Initializer.parameter.terraformResource">terraformResource</a></code> | <code>github.com/open-constructs/cdk-terrain-go/cdktn.IInterpolatingParent</code> | The parent resource. |
| <code><a href="#@cdktn/provider-awscc.sagemakerModelPackage.SagemakerModelPackageSecurityConfigOutputReference.Initializer.parameter.terraformAttribute">terraformAttribute</a></code> | <code>*string</code> | The attribute on the parent resource this class is referencing. |

---

##### `terraformResource`<sup>Required</sup> <a name="terraformResource" id="@cdktn/provider-awscc.sagemakerModelPackage.SagemakerModelPackageSecurityConfigOutputReference.Initializer.parameter.terraformResource"></a>

- *Type:* github.com/open-constructs/cdk-terrain-go/cdktn.IInterpolatingParent

The parent resource.

---

##### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-awscc.sagemakerModelPackage.SagemakerModelPackageSecurityConfigOutputReference.Initializer.parameter.terraformAttribute"></a>

- *Type:* *string

The attribute on the parent resource this class is referencing.

---

#### Methods <a name="Methods" id="Methods"></a>

| **Name** | **Description** |
| --- | --- |
| <code><a href="#@cdktn/provider-awscc.sagemakerModelPackage.SagemakerModelPackageSecurityConfigOutputReference.computeFqn">ComputeFqn</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.sagemakerModelPackage.SagemakerModelPackageSecurityConfigOutputReference.getAnyMapAttribute">GetAnyMapAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.sagemakerModelPackage.SagemakerModelPackageSecurityConfigOutputReference.getBooleanAttribute">GetBooleanAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.sagemakerModelPackage.SagemakerModelPackageSecurityConfigOutputReference.getBooleanMapAttribute">GetBooleanMapAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.sagemakerModelPackage.SagemakerModelPackageSecurityConfigOutputReference.getListAttribute">GetListAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.sagemakerModelPackage.SagemakerModelPackageSecurityConfigOutputReference.getNumberAttribute">GetNumberAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.sagemakerModelPackage.SagemakerModelPackageSecurityConfigOutputReference.getNumberListAttribute">GetNumberListAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.sagemakerModelPackage.SagemakerModelPackageSecurityConfigOutputReference.getNumberMapAttribute">GetNumberMapAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.sagemakerModelPackage.SagemakerModelPackageSecurityConfigOutputReference.getStringAttribute">GetStringAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.sagemakerModelPackage.SagemakerModelPackageSecurityConfigOutputReference.getStringMapAttribute">GetStringMapAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.sagemakerModelPackage.SagemakerModelPackageSecurityConfigOutputReference.interpolationForAttribute">InterpolationForAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.sagemakerModelPackage.SagemakerModelPackageSecurityConfigOutputReference.resolve">Resolve</a></code> | Produce the Token's value at resolution time. |
| <code><a href="#@cdktn/provider-awscc.sagemakerModelPackage.SagemakerModelPackageSecurityConfigOutputReference.toString">ToString</a></code> | Return a string representation of this resolvable object. |
| <code><a href="#@cdktn/provider-awscc.sagemakerModelPackage.SagemakerModelPackageSecurityConfigOutputReference.resetKmsKeyId">ResetKmsKeyId</a></code> | *No description.* |

---

##### `ComputeFqn` <a name="ComputeFqn" id="@cdktn/provider-awscc.sagemakerModelPackage.SagemakerModelPackageSecurityConfigOutputReference.computeFqn"></a>

```go
func ComputeFqn() *string
```

##### `GetAnyMapAttribute` <a name="GetAnyMapAttribute" id="@cdktn/provider-awscc.sagemakerModelPackage.SagemakerModelPackageSecurityConfigOutputReference.getAnyMapAttribute"></a>

```go
func GetAnyMapAttribute(terraformAttribute *string) *map[string]interface{}
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-awscc.sagemakerModelPackage.SagemakerModelPackageSecurityConfigOutputReference.getAnyMapAttribute.parameter.terraformAttribute"></a>

- *Type:* *string

---

##### `GetBooleanAttribute` <a name="GetBooleanAttribute" id="@cdktn/provider-awscc.sagemakerModelPackage.SagemakerModelPackageSecurityConfigOutputReference.getBooleanAttribute"></a>

```go
func GetBooleanAttribute(terraformAttribute *string) IResolvable
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-awscc.sagemakerModelPackage.SagemakerModelPackageSecurityConfigOutputReference.getBooleanAttribute.parameter.terraformAttribute"></a>

- *Type:* *string

---

##### `GetBooleanMapAttribute` <a name="GetBooleanMapAttribute" id="@cdktn/provider-awscc.sagemakerModelPackage.SagemakerModelPackageSecurityConfigOutputReference.getBooleanMapAttribute"></a>

```go
func GetBooleanMapAttribute(terraformAttribute *string) *map[string]*bool
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-awscc.sagemakerModelPackage.SagemakerModelPackageSecurityConfigOutputReference.getBooleanMapAttribute.parameter.terraformAttribute"></a>

- *Type:* *string

---

##### `GetListAttribute` <a name="GetListAttribute" id="@cdktn/provider-awscc.sagemakerModelPackage.SagemakerModelPackageSecurityConfigOutputReference.getListAttribute"></a>

```go
func GetListAttribute(terraformAttribute *string) *[]*string
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-awscc.sagemakerModelPackage.SagemakerModelPackageSecurityConfigOutputReference.getListAttribute.parameter.terraformAttribute"></a>

- *Type:* *string

---

##### `GetNumberAttribute` <a name="GetNumberAttribute" id="@cdktn/provider-awscc.sagemakerModelPackage.SagemakerModelPackageSecurityConfigOutputReference.getNumberAttribute"></a>

```go
func GetNumberAttribute(terraformAttribute *string) *f64
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-awscc.sagemakerModelPackage.SagemakerModelPackageSecurityConfigOutputReference.getNumberAttribute.parameter.terraformAttribute"></a>

- *Type:* *string

---

##### `GetNumberListAttribute` <a name="GetNumberListAttribute" id="@cdktn/provider-awscc.sagemakerModelPackage.SagemakerModelPackageSecurityConfigOutputReference.getNumberListAttribute"></a>

```go
func GetNumberListAttribute(terraformAttribute *string) *[]*f64
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-awscc.sagemakerModelPackage.SagemakerModelPackageSecurityConfigOutputReference.getNumberListAttribute.parameter.terraformAttribute"></a>

- *Type:* *string

---

##### `GetNumberMapAttribute` <a name="GetNumberMapAttribute" id="@cdktn/provider-awscc.sagemakerModelPackage.SagemakerModelPackageSecurityConfigOutputReference.getNumberMapAttribute"></a>

```go
func GetNumberMapAttribute(terraformAttribute *string) *map[string]*f64
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-awscc.sagemakerModelPackage.SagemakerModelPackageSecurityConfigOutputReference.getNumberMapAttribute.parameter.terraformAttribute"></a>

- *Type:* *string

---

##### `GetStringAttribute` <a name="GetStringAttribute" id="@cdktn/provider-awscc.sagemakerModelPackage.SagemakerModelPackageSecurityConfigOutputReference.getStringAttribute"></a>

```go
func GetStringAttribute(terraformAttribute *string) *string
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-awscc.sagemakerModelPackage.SagemakerModelPackageSecurityConfigOutputReference.getStringAttribute.parameter.terraformAttribute"></a>

- *Type:* *string

---

##### `GetStringMapAttribute` <a name="GetStringMapAttribute" id="@cdktn/provider-awscc.sagemakerModelPackage.SagemakerModelPackageSecurityConfigOutputReference.getStringMapAttribute"></a>

```go
func GetStringMapAttribute(terraformAttribute *string) *map[string]*string
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-awscc.sagemakerModelPackage.SagemakerModelPackageSecurityConfigOutputReference.getStringMapAttribute.parameter.terraformAttribute"></a>

- *Type:* *string

---

##### `InterpolationForAttribute` <a name="InterpolationForAttribute" id="@cdktn/provider-awscc.sagemakerModelPackage.SagemakerModelPackageSecurityConfigOutputReference.interpolationForAttribute"></a>

```go
func InterpolationForAttribute(property *string) IResolvable
```

###### `property`<sup>Required</sup> <a name="property" id="@cdktn/provider-awscc.sagemakerModelPackage.SagemakerModelPackageSecurityConfigOutputReference.interpolationForAttribute.parameter.property"></a>

- *Type:* *string

---

##### `Resolve` <a name="Resolve" id="@cdktn/provider-awscc.sagemakerModelPackage.SagemakerModelPackageSecurityConfigOutputReference.resolve"></a>

```go
func Resolve(_context IResolveContext) interface{}
```

Produce the Token's value at resolution time.

###### `_context`<sup>Required</sup> <a name="_context" id="@cdktn/provider-awscc.sagemakerModelPackage.SagemakerModelPackageSecurityConfigOutputReference.resolve.parameter._context"></a>

- *Type:* github.com/open-constructs/cdk-terrain-go/cdktn.IResolveContext

---

##### `ToString` <a name="ToString" id="@cdktn/provider-awscc.sagemakerModelPackage.SagemakerModelPackageSecurityConfigOutputReference.toString"></a>

```go
func ToString() *string
```

Return a string representation of this resolvable object.

Returns a reversible string representation.

##### `ResetKmsKeyId` <a name="ResetKmsKeyId" id="@cdktn/provider-awscc.sagemakerModelPackage.SagemakerModelPackageSecurityConfigOutputReference.resetKmsKeyId"></a>

```go
func ResetKmsKeyId()
```


#### Properties <a name="Properties" id="Properties"></a>

| **Name** | **Type** | **Description** |
| --- | --- | --- |
| <code><a href="#@cdktn/provider-awscc.sagemakerModelPackage.SagemakerModelPackageSecurityConfigOutputReference.property.creationStack">CreationStack</a></code> | <code>*[]*string</code> | The creation stack of this resolvable which will be appended to errors thrown during resolution. |
| <code><a href="#@cdktn/provider-awscc.sagemakerModelPackage.SagemakerModelPackageSecurityConfigOutputReference.property.fqn">Fqn</a></code> | <code>*string</code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.sagemakerModelPackage.SagemakerModelPackageSecurityConfigOutputReference.property.kmsKeyIdInput">KmsKeyIdInput</a></code> | <code>*string</code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.sagemakerModelPackage.SagemakerModelPackageSecurityConfigOutputReference.property.kmsKeyId">KmsKeyId</a></code> | <code>*string</code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.sagemakerModelPackage.SagemakerModelPackageSecurityConfigOutputReference.property.internalValue">InternalValue</a></code> | <code>interface{}</code> | *No description.* |

---

##### `CreationStack`<sup>Required</sup> <a name="CreationStack" id="@cdktn/provider-awscc.sagemakerModelPackage.SagemakerModelPackageSecurityConfigOutputReference.property.creationStack"></a>

```go
func CreationStack() *[]*string
```

- *Type:* *[]*string

The creation stack of this resolvable which will be appended to errors thrown during resolution.

If this returns an empty array the stack will not be attached.

---

##### `Fqn`<sup>Required</sup> <a name="Fqn" id="@cdktn/provider-awscc.sagemakerModelPackage.SagemakerModelPackageSecurityConfigOutputReference.property.fqn"></a>

```go
func Fqn() *string
```

- *Type:* *string

---

##### `KmsKeyIdInput`<sup>Optional</sup> <a name="KmsKeyIdInput" id="@cdktn/provider-awscc.sagemakerModelPackage.SagemakerModelPackageSecurityConfigOutputReference.property.kmsKeyIdInput"></a>

```go
func KmsKeyIdInput() *string
```

- *Type:* *string

---

##### `KmsKeyId`<sup>Required</sup> <a name="KmsKeyId" id="@cdktn/provider-awscc.sagemakerModelPackage.SagemakerModelPackageSecurityConfigOutputReference.property.kmsKeyId"></a>

```go
func KmsKeyId() *string
```

- *Type:* *string

---

##### `InternalValue`<sup>Optional</sup> <a name="InternalValue" id="@cdktn/provider-awscc.sagemakerModelPackage.SagemakerModelPackageSecurityConfigOutputReference.property.internalValue"></a>

```go
func InternalValue() interface{}
```

- *Type:* interface{}

---


### SagemakerModelPackageSourceAlgorithmSpecificationOutputReference <a name="SagemakerModelPackageSourceAlgorithmSpecificationOutputReference" id="@cdktn/provider-awscc.sagemakerModelPackage.SagemakerModelPackageSourceAlgorithmSpecificationOutputReference"></a>

#### Initializers <a name="Initializers" id="@cdktn/provider-awscc.sagemakerModelPackage.SagemakerModelPackageSourceAlgorithmSpecificationOutputReference.Initializer"></a>

```go
import "github.com/cdktn-io/cdktn-provider-awscc-go/sagemaker/v3/sagemakermodelpackage"

sagemakermodelpackage.NewSagemakerModelPackageSourceAlgorithmSpecificationOutputReference(terraformResource IInterpolatingParent, terraformAttribute *string) SagemakerModelPackageSourceAlgorithmSpecificationOutputReference
```

| **Name** | **Type** | **Description** |
| --- | --- | --- |
| <code><a href="#@cdktn/provider-awscc.sagemakerModelPackage.SagemakerModelPackageSourceAlgorithmSpecificationOutputReference.Initializer.parameter.terraformResource">terraformResource</a></code> | <code>github.com/open-constructs/cdk-terrain-go/cdktn.IInterpolatingParent</code> | The parent resource. |
| <code><a href="#@cdktn/provider-awscc.sagemakerModelPackage.SagemakerModelPackageSourceAlgorithmSpecificationOutputReference.Initializer.parameter.terraformAttribute">terraformAttribute</a></code> | <code>*string</code> | The attribute on the parent resource this class is referencing. |

---

##### `terraformResource`<sup>Required</sup> <a name="terraformResource" id="@cdktn/provider-awscc.sagemakerModelPackage.SagemakerModelPackageSourceAlgorithmSpecificationOutputReference.Initializer.parameter.terraformResource"></a>

- *Type:* github.com/open-constructs/cdk-terrain-go/cdktn.IInterpolatingParent

The parent resource.

---

##### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-awscc.sagemakerModelPackage.SagemakerModelPackageSourceAlgorithmSpecificationOutputReference.Initializer.parameter.terraformAttribute"></a>

- *Type:* *string

The attribute on the parent resource this class is referencing.

---

#### Methods <a name="Methods" id="Methods"></a>

| **Name** | **Description** |
| --- | --- |
| <code><a href="#@cdktn/provider-awscc.sagemakerModelPackage.SagemakerModelPackageSourceAlgorithmSpecificationOutputReference.computeFqn">ComputeFqn</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.sagemakerModelPackage.SagemakerModelPackageSourceAlgorithmSpecificationOutputReference.getAnyMapAttribute">GetAnyMapAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.sagemakerModelPackage.SagemakerModelPackageSourceAlgorithmSpecificationOutputReference.getBooleanAttribute">GetBooleanAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.sagemakerModelPackage.SagemakerModelPackageSourceAlgorithmSpecificationOutputReference.getBooleanMapAttribute">GetBooleanMapAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.sagemakerModelPackage.SagemakerModelPackageSourceAlgorithmSpecificationOutputReference.getListAttribute">GetListAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.sagemakerModelPackage.SagemakerModelPackageSourceAlgorithmSpecificationOutputReference.getNumberAttribute">GetNumberAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.sagemakerModelPackage.SagemakerModelPackageSourceAlgorithmSpecificationOutputReference.getNumberListAttribute">GetNumberListAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.sagemakerModelPackage.SagemakerModelPackageSourceAlgorithmSpecificationOutputReference.getNumberMapAttribute">GetNumberMapAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.sagemakerModelPackage.SagemakerModelPackageSourceAlgorithmSpecificationOutputReference.getStringAttribute">GetStringAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.sagemakerModelPackage.SagemakerModelPackageSourceAlgorithmSpecificationOutputReference.getStringMapAttribute">GetStringMapAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.sagemakerModelPackage.SagemakerModelPackageSourceAlgorithmSpecificationOutputReference.interpolationForAttribute">InterpolationForAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.sagemakerModelPackage.SagemakerModelPackageSourceAlgorithmSpecificationOutputReference.resolve">Resolve</a></code> | Produce the Token's value at resolution time. |
| <code><a href="#@cdktn/provider-awscc.sagemakerModelPackage.SagemakerModelPackageSourceAlgorithmSpecificationOutputReference.toString">ToString</a></code> | Return a string representation of this resolvable object. |
| <code><a href="#@cdktn/provider-awscc.sagemakerModelPackage.SagemakerModelPackageSourceAlgorithmSpecificationOutputReference.putSourceAlgorithms">PutSourceAlgorithms</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.sagemakerModelPackage.SagemakerModelPackageSourceAlgorithmSpecificationOutputReference.resetSourceAlgorithms">ResetSourceAlgorithms</a></code> | *No description.* |

---

##### `ComputeFqn` <a name="ComputeFqn" id="@cdktn/provider-awscc.sagemakerModelPackage.SagemakerModelPackageSourceAlgorithmSpecificationOutputReference.computeFqn"></a>

```go
func ComputeFqn() *string
```

##### `GetAnyMapAttribute` <a name="GetAnyMapAttribute" id="@cdktn/provider-awscc.sagemakerModelPackage.SagemakerModelPackageSourceAlgorithmSpecificationOutputReference.getAnyMapAttribute"></a>

```go
func GetAnyMapAttribute(terraformAttribute *string) *map[string]interface{}
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-awscc.sagemakerModelPackage.SagemakerModelPackageSourceAlgorithmSpecificationOutputReference.getAnyMapAttribute.parameter.terraformAttribute"></a>

- *Type:* *string

---

##### `GetBooleanAttribute` <a name="GetBooleanAttribute" id="@cdktn/provider-awscc.sagemakerModelPackage.SagemakerModelPackageSourceAlgorithmSpecificationOutputReference.getBooleanAttribute"></a>

```go
func GetBooleanAttribute(terraformAttribute *string) IResolvable
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-awscc.sagemakerModelPackage.SagemakerModelPackageSourceAlgorithmSpecificationOutputReference.getBooleanAttribute.parameter.terraformAttribute"></a>

- *Type:* *string

---

##### `GetBooleanMapAttribute` <a name="GetBooleanMapAttribute" id="@cdktn/provider-awscc.sagemakerModelPackage.SagemakerModelPackageSourceAlgorithmSpecificationOutputReference.getBooleanMapAttribute"></a>

```go
func GetBooleanMapAttribute(terraformAttribute *string) *map[string]*bool
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-awscc.sagemakerModelPackage.SagemakerModelPackageSourceAlgorithmSpecificationOutputReference.getBooleanMapAttribute.parameter.terraformAttribute"></a>

- *Type:* *string

---

##### `GetListAttribute` <a name="GetListAttribute" id="@cdktn/provider-awscc.sagemakerModelPackage.SagemakerModelPackageSourceAlgorithmSpecificationOutputReference.getListAttribute"></a>

```go
func GetListAttribute(terraformAttribute *string) *[]*string
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-awscc.sagemakerModelPackage.SagemakerModelPackageSourceAlgorithmSpecificationOutputReference.getListAttribute.parameter.terraformAttribute"></a>

- *Type:* *string

---

##### `GetNumberAttribute` <a name="GetNumberAttribute" id="@cdktn/provider-awscc.sagemakerModelPackage.SagemakerModelPackageSourceAlgorithmSpecificationOutputReference.getNumberAttribute"></a>

```go
func GetNumberAttribute(terraformAttribute *string) *f64
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-awscc.sagemakerModelPackage.SagemakerModelPackageSourceAlgorithmSpecificationOutputReference.getNumberAttribute.parameter.terraformAttribute"></a>

- *Type:* *string

---

##### `GetNumberListAttribute` <a name="GetNumberListAttribute" id="@cdktn/provider-awscc.sagemakerModelPackage.SagemakerModelPackageSourceAlgorithmSpecificationOutputReference.getNumberListAttribute"></a>

```go
func GetNumberListAttribute(terraformAttribute *string) *[]*f64
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-awscc.sagemakerModelPackage.SagemakerModelPackageSourceAlgorithmSpecificationOutputReference.getNumberListAttribute.parameter.terraformAttribute"></a>

- *Type:* *string

---

##### `GetNumberMapAttribute` <a name="GetNumberMapAttribute" id="@cdktn/provider-awscc.sagemakerModelPackage.SagemakerModelPackageSourceAlgorithmSpecificationOutputReference.getNumberMapAttribute"></a>

```go
func GetNumberMapAttribute(terraformAttribute *string) *map[string]*f64
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-awscc.sagemakerModelPackage.SagemakerModelPackageSourceAlgorithmSpecificationOutputReference.getNumberMapAttribute.parameter.terraformAttribute"></a>

- *Type:* *string

---

##### `GetStringAttribute` <a name="GetStringAttribute" id="@cdktn/provider-awscc.sagemakerModelPackage.SagemakerModelPackageSourceAlgorithmSpecificationOutputReference.getStringAttribute"></a>

```go
func GetStringAttribute(terraformAttribute *string) *string
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-awscc.sagemakerModelPackage.SagemakerModelPackageSourceAlgorithmSpecificationOutputReference.getStringAttribute.parameter.terraformAttribute"></a>

- *Type:* *string

---

##### `GetStringMapAttribute` <a name="GetStringMapAttribute" id="@cdktn/provider-awscc.sagemakerModelPackage.SagemakerModelPackageSourceAlgorithmSpecificationOutputReference.getStringMapAttribute"></a>

```go
func GetStringMapAttribute(terraformAttribute *string) *map[string]*string
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-awscc.sagemakerModelPackage.SagemakerModelPackageSourceAlgorithmSpecificationOutputReference.getStringMapAttribute.parameter.terraformAttribute"></a>

- *Type:* *string

---

##### `InterpolationForAttribute` <a name="InterpolationForAttribute" id="@cdktn/provider-awscc.sagemakerModelPackage.SagemakerModelPackageSourceAlgorithmSpecificationOutputReference.interpolationForAttribute"></a>

```go
func InterpolationForAttribute(property *string) IResolvable
```

###### `property`<sup>Required</sup> <a name="property" id="@cdktn/provider-awscc.sagemakerModelPackage.SagemakerModelPackageSourceAlgorithmSpecificationOutputReference.interpolationForAttribute.parameter.property"></a>

- *Type:* *string

---

##### `Resolve` <a name="Resolve" id="@cdktn/provider-awscc.sagemakerModelPackage.SagemakerModelPackageSourceAlgorithmSpecificationOutputReference.resolve"></a>

```go
func Resolve(_context IResolveContext) interface{}
```

Produce the Token's value at resolution time.

###### `_context`<sup>Required</sup> <a name="_context" id="@cdktn/provider-awscc.sagemakerModelPackage.SagemakerModelPackageSourceAlgorithmSpecificationOutputReference.resolve.parameter._context"></a>

- *Type:* github.com/open-constructs/cdk-terrain-go/cdktn.IResolveContext

---

##### `ToString` <a name="ToString" id="@cdktn/provider-awscc.sagemakerModelPackage.SagemakerModelPackageSourceAlgorithmSpecificationOutputReference.toString"></a>

```go
func ToString() *string
```

Return a string representation of this resolvable object.

Returns a reversible string representation.

##### `PutSourceAlgorithms` <a name="PutSourceAlgorithms" id="@cdktn/provider-awscc.sagemakerModelPackage.SagemakerModelPackageSourceAlgorithmSpecificationOutputReference.putSourceAlgorithms"></a>

```go
func PutSourceAlgorithms(value interface{})
```

###### `value`<sup>Required</sup> <a name="value" id="@cdktn/provider-awscc.sagemakerModelPackage.SagemakerModelPackageSourceAlgorithmSpecificationOutputReference.putSourceAlgorithms.parameter.value"></a>

- *Type:* interface{}

---

##### `ResetSourceAlgorithms` <a name="ResetSourceAlgorithms" id="@cdktn/provider-awscc.sagemakerModelPackage.SagemakerModelPackageSourceAlgorithmSpecificationOutputReference.resetSourceAlgorithms"></a>

```go
func ResetSourceAlgorithms()
```


#### Properties <a name="Properties" id="Properties"></a>

| **Name** | **Type** | **Description** |
| --- | --- | --- |
| <code><a href="#@cdktn/provider-awscc.sagemakerModelPackage.SagemakerModelPackageSourceAlgorithmSpecificationOutputReference.property.creationStack">CreationStack</a></code> | <code>*[]*string</code> | The creation stack of this resolvable which will be appended to errors thrown during resolution. |
| <code><a href="#@cdktn/provider-awscc.sagemakerModelPackage.SagemakerModelPackageSourceAlgorithmSpecificationOutputReference.property.fqn">Fqn</a></code> | <code>*string</code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.sagemakerModelPackage.SagemakerModelPackageSourceAlgorithmSpecificationOutputReference.property.sourceAlgorithms">SourceAlgorithms</a></code> | <code><a href="#@cdktn/provider-awscc.sagemakerModelPackage.SagemakerModelPackageSourceAlgorithmSpecificationSourceAlgorithmsList">SagemakerModelPackageSourceAlgorithmSpecificationSourceAlgorithmsList</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.sagemakerModelPackage.SagemakerModelPackageSourceAlgorithmSpecificationOutputReference.property.sourceAlgorithmsInput">SourceAlgorithmsInput</a></code> | <code>interface{}</code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.sagemakerModelPackage.SagemakerModelPackageSourceAlgorithmSpecificationOutputReference.property.internalValue">InternalValue</a></code> | <code>interface{}</code> | *No description.* |

---

##### `CreationStack`<sup>Required</sup> <a name="CreationStack" id="@cdktn/provider-awscc.sagemakerModelPackage.SagemakerModelPackageSourceAlgorithmSpecificationOutputReference.property.creationStack"></a>

```go
func CreationStack() *[]*string
```

- *Type:* *[]*string

The creation stack of this resolvable which will be appended to errors thrown during resolution.

If this returns an empty array the stack will not be attached.

---

##### `Fqn`<sup>Required</sup> <a name="Fqn" id="@cdktn/provider-awscc.sagemakerModelPackage.SagemakerModelPackageSourceAlgorithmSpecificationOutputReference.property.fqn"></a>

```go
func Fqn() *string
```

- *Type:* *string

---

##### `SourceAlgorithms`<sup>Required</sup> <a name="SourceAlgorithms" id="@cdktn/provider-awscc.sagemakerModelPackage.SagemakerModelPackageSourceAlgorithmSpecificationOutputReference.property.sourceAlgorithms"></a>

```go
func SourceAlgorithms() SagemakerModelPackageSourceAlgorithmSpecificationSourceAlgorithmsList
```

- *Type:* <a href="#@cdktn/provider-awscc.sagemakerModelPackage.SagemakerModelPackageSourceAlgorithmSpecificationSourceAlgorithmsList">SagemakerModelPackageSourceAlgorithmSpecificationSourceAlgorithmsList</a>

---

##### `SourceAlgorithmsInput`<sup>Optional</sup> <a name="SourceAlgorithmsInput" id="@cdktn/provider-awscc.sagemakerModelPackage.SagemakerModelPackageSourceAlgorithmSpecificationOutputReference.property.sourceAlgorithmsInput"></a>

```go
func SourceAlgorithmsInput() interface{}
```

- *Type:* interface{}

---

##### `InternalValue`<sup>Optional</sup> <a name="InternalValue" id="@cdktn/provider-awscc.sagemakerModelPackage.SagemakerModelPackageSourceAlgorithmSpecificationOutputReference.property.internalValue"></a>

```go
func InternalValue() interface{}
```

- *Type:* interface{}

---


### SagemakerModelPackageSourceAlgorithmSpecificationSourceAlgorithmsList <a name="SagemakerModelPackageSourceAlgorithmSpecificationSourceAlgorithmsList" id="@cdktn/provider-awscc.sagemakerModelPackage.SagemakerModelPackageSourceAlgorithmSpecificationSourceAlgorithmsList"></a>

#### Initializers <a name="Initializers" id="@cdktn/provider-awscc.sagemakerModelPackage.SagemakerModelPackageSourceAlgorithmSpecificationSourceAlgorithmsList.Initializer"></a>

```go
import "github.com/cdktn-io/cdktn-provider-awscc-go/sagemaker/v3/sagemakermodelpackage"

sagemakermodelpackage.NewSagemakerModelPackageSourceAlgorithmSpecificationSourceAlgorithmsList(terraformResource IInterpolatingParent, terraformAttribute *string, wrapsSet *bool) SagemakerModelPackageSourceAlgorithmSpecificationSourceAlgorithmsList
```

| **Name** | **Type** | **Description** |
| --- | --- | --- |
| <code><a href="#@cdktn/provider-awscc.sagemakerModelPackage.SagemakerModelPackageSourceAlgorithmSpecificationSourceAlgorithmsList.Initializer.parameter.terraformResource">terraformResource</a></code> | <code>github.com/open-constructs/cdk-terrain-go/cdktn.IInterpolatingParent</code> | The parent resource. |
| <code><a href="#@cdktn/provider-awscc.sagemakerModelPackage.SagemakerModelPackageSourceAlgorithmSpecificationSourceAlgorithmsList.Initializer.parameter.terraformAttribute">terraformAttribute</a></code> | <code>*string</code> | The attribute on the parent resource this class is referencing. |
| <code><a href="#@cdktn/provider-awscc.sagemakerModelPackage.SagemakerModelPackageSourceAlgorithmSpecificationSourceAlgorithmsList.Initializer.parameter.wrapsSet">wrapsSet</a></code> | <code>*bool</code> | whether the list is wrapping a set (will add tolist() to be able to access an item via an index). |

---

##### `terraformResource`<sup>Required</sup> <a name="terraformResource" id="@cdktn/provider-awscc.sagemakerModelPackage.SagemakerModelPackageSourceAlgorithmSpecificationSourceAlgorithmsList.Initializer.parameter.terraformResource"></a>

- *Type:* github.com/open-constructs/cdk-terrain-go/cdktn.IInterpolatingParent

The parent resource.

---

##### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-awscc.sagemakerModelPackage.SagemakerModelPackageSourceAlgorithmSpecificationSourceAlgorithmsList.Initializer.parameter.terraformAttribute"></a>

- *Type:* *string

The attribute on the parent resource this class is referencing.

---

##### `wrapsSet`<sup>Required</sup> <a name="wrapsSet" id="@cdktn/provider-awscc.sagemakerModelPackage.SagemakerModelPackageSourceAlgorithmSpecificationSourceAlgorithmsList.Initializer.parameter.wrapsSet"></a>

- *Type:* *bool

whether the list is wrapping a set (will add tolist() to be able to access an item via an index).

---

#### Methods <a name="Methods" id="Methods"></a>

| **Name** | **Description** |
| --- | --- |
| <code><a href="#@cdktn/provider-awscc.sagemakerModelPackage.SagemakerModelPackageSourceAlgorithmSpecificationSourceAlgorithmsList.allWithMapKey">AllWithMapKey</a></code> | Creating an iterator for this complex list. |
| <code><a href="#@cdktn/provider-awscc.sagemakerModelPackage.SagemakerModelPackageSourceAlgorithmSpecificationSourceAlgorithmsList.computeFqn">ComputeFqn</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.sagemakerModelPackage.SagemakerModelPackageSourceAlgorithmSpecificationSourceAlgorithmsList.resolve">Resolve</a></code> | Produce the Token's value at resolution time. |
| <code><a href="#@cdktn/provider-awscc.sagemakerModelPackage.SagemakerModelPackageSourceAlgorithmSpecificationSourceAlgorithmsList.toString">ToString</a></code> | Return a string representation of this resolvable object. |
| <code><a href="#@cdktn/provider-awscc.sagemakerModelPackage.SagemakerModelPackageSourceAlgorithmSpecificationSourceAlgorithmsList.get">Get</a></code> | *No description.* |

---

##### `AllWithMapKey` <a name="AllWithMapKey" id="@cdktn/provider-awscc.sagemakerModelPackage.SagemakerModelPackageSourceAlgorithmSpecificationSourceAlgorithmsList.allWithMapKey"></a>

```go
func AllWithMapKey(mapKeyAttributeName *string) DynamicListTerraformIterator
```

Creating an iterator for this complex list.

The list will be converted into a map with the mapKeyAttributeName as the key.

###### `mapKeyAttributeName`<sup>Required</sup> <a name="mapKeyAttributeName" id="@cdktn/provider-awscc.sagemakerModelPackage.SagemakerModelPackageSourceAlgorithmSpecificationSourceAlgorithmsList.allWithMapKey.parameter.mapKeyAttributeName"></a>

- *Type:* *string

---

##### `ComputeFqn` <a name="ComputeFqn" id="@cdktn/provider-awscc.sagemakerModelPackage.SagemakerModelPackageSourceAlgorithmSpecificationSourceAlgorithmsList.computeFqn"></a>

```go
func ComputeFqn() *string
```

##### `Resolve` <a name="Resolve" id="@cdktn/provider-awscc.sagemakerModelPackage.SagemakerModelPackageSourceAlgorithmSpecificationSourceAlgorithmsList.resolve"></a>

```go
func Resolve(_context IResolveContext) interface{}
```

Produce the Token's value at resolution time.

###### `_context`<sup>Required</sup> <a name="_context" id="@cdktn/provider-awscc.sagemakerModelPackage.SagemakerModelPackageSourceAlgorithmSpecificationSourceAlgorithmsList.resolve.parameter._context"></a>

- *Type:* github.com/open-constructs/cdk-terrain-go/cdktn.IResolveContext

---

##### `ToString` <a name="ToString" id="@cdktn/provider-awscc.sagemakerModelPackage.SagemakerModelPackageSourceAlgorithmSpecificationSourceAlgorithmsList.toString"></a>

```go
func ToString() *string
```

Return a string representation of this resolvable object.

Returns a reversible string representation.

##### `Get` <a name="Get" id="@cdktn/provider-awscc.sagemakerModelPackage.SagemakerModelPackageSourceAlgorithmSpecificationSourceAlgorithmsList.get"></a>

```go
func Get(index *f64) SagemakerModelPackageSourceAlgorithmSpecificationSourceAlgorithmsOutputReference
```

###### `index`<sup>Required</sup> <a name="index" id="@cdktn/provider-awscc.sagemakerModelPackage.SagemakerModelPackageSourceAlgorithmSpecificationSourceAlgorithmsList.get.parameter.index"></a>

- *Type:* *f64

the index of the item to return.

---


#### Properties <a name="Properties" id="Properties"></a>

| **Name** | **Type** | **Description** |
| --- | --- | --- |
| <code><a href="#@cdktn/provider-awscc.sagemakerModelPackage.SagemakerModelPackageSourceAlgorithmSpecificationSourceAlgorithmsList.property.creationStack">CreationStack</a></code> | <code>*[]*string</code> | The creation stack of this resolvable which will be appended to errors thrown during resolution. |
| <code><a href="#@cdktn/provider-awscc.sagemakerModelPackage.SagemakerModelPackageSourceAlgorithmSpecificationSourceAlgorithmsList.property.fqn">Fqn</a></code> | <code>*string</code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.sagemakerModelPackage.SagemakerModelPackageSourceAlgorithmSpecificationSourceAlgorithmsList.property.internalValue">InternalValue</a></code> | <code>interface{}</code> | *No description.* |

---

##### `CreationStack`<sup>Required</sup> <a name="CreationStack" id="@cdktn/provider-awscc.sagemakerModelPackage.SagemakerModelPackageSourceAlgorithmSpecificationSourceAlgorithmsList.property.creationStack"></a>

```go
func CreationStack() *[]*string
```

- *Type:* *[]*string

The creation stack of this resolvable which will be appended to errors thrown during resolution.

If this returns an empty array the stack will not be attached.

---

##### `Fqn`<sup>Required</sup> <a name="Fqn" id="@cdktn/provider-awscc.sagemakerModelPackage.SagemakerModelPackageSourceAlgorithmSpecificationSourceAlgorithmsList.property.fqn"></a>

```go
func Fqn() *string
```

- *Type:* *string

---

##### `InternalValue`<sup>Optional</sup> <a name="InternalValue" id="@cdktn/provider-awscc.sagemakerModelPackage.SagemakerModelPackageSourceAlgorithmSpecificationSourceAlgorithmsList.property.internalValue"></a>

```go
func InternalValue() interface{}
```

- *Type:* interface{}

---


### SagemakerModelPackageSourceAlgorithmSpecificationSourceAlgorithmsOutputReference <a name="SagemakerModelPackageSourceAlgorithmSpecificationSourceAlgorithmsOutputReference" id="@cdktn/provider-awscc.sagemakerModelPackage.SagemakerModelPackageSourceAlgorithmSpecificationSourceAlgorithmsOutputReference"></a>

#### Initializers <a name="Initializers" id="@cdktn/provider-awscc.sagemakerModelPackage.SagemakerModelPackageSourceAlgorithmSpecificationSourceAlgorithmsOutputReference.Initializer"></a>

```go
import "github.com/cdktn-io/cdktn-provider-awscc-go/sagemaker/v3/sagemakermodelpackage"

sagemakermodelpackage.NewSagemakerModelPackageSourceAlgorithmSpecificationSourceAlgorithmsOutputReference(terraformResource IInterpolatingParent, terraformAttribute *string, complexObjectIndex *f64, complexObjectIsFromSet *bool) SagemakerModelPackageSourceAlgorithmSpecificationSourceAlgorithmsOutputReference
```

| **Name** | **Type** | **Description** |
| --- | --- | --- |
| <code><a href="#@cdktn/provider-awscc.sagemakerModelPackage.SagemakerModelPackageSourceAlgorithmSpecificationSourceAlgorithmsOutputReference.Initializer.parameter.terraformResource">terraformResource</a></code> | <code>github.com/open-constructs/cdk-terrain-go/cdktn.IInterpolatingParent</code> | The parent resource. |
| <code><a href="#@cdktn/provider-awscc.sagemakerModelPackage.SagemakerModelPackageSourceAlgorithmSpecificationSourceAlgorithmsOutputReference.Initializer.parameter.terraformAttribute">terraformAttribute</a></code> | <code>*string</code> | The attribute on the parent resource this class is referencing. |
| <code><a href="#@cdktn/provider-awscc.sagemakerModelPackage.SagemakerModelPackageSourceAlgorithmSpecificationSourceAlgorithmsOutputReference.Initializer.parameter.complexObjectIndex">complexObjectIndex</a></code> | <code>*f64</code> | the index of this item in the list. |
| <code><a href="#@cdktn/provider-awscc.sagemakerModelPackage.SagemakerModelPackageSourceAlgorithmSpecificationSourceAlgorithmsOutputReference.Initializer.parameter.complexObjectIsFromSet">complexObjectIsFromSet</a></code> | <code>*bool</code> | whether the list is wrapping a set (will add tolist() to be able to access an item via an index). |

---

##### `terraformResource`<sup>Required</sup> <a name="terraformResource" id="@cdktn/provider-awscc.sagemakerModelPackage.SagemakerModelPackageSourceAlgorithmSpecificationSourceAlgorithmsOutputReference.Initializer.parameter.terraformResource"></a>

- *Type:* github.com/open-constructs/cdk-terrain-go/cdktn.IInterpolatingParent

The parent resource.

---

##### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-awscc.sagemakerModelPackage.SagemakerModelPackageSourceAlgorithmSpecificationSourceAlgorithmsOutputReference.Initializer.parameter.terraformAttribute"></a>

- *Type:* *string

The attribute on the parent resource this class is referencing.

---

##### `complexObjectIndex`<sup>Required</sup> <a name="complexObjectIndex" id="@cdktn/provider-awscc.sagemakerModelPackage.SagemakerModelPackageSourceAlgorithmSpecificationSourceAlgorithmsOutputReference.Initializer.parameter.complexObjectIndex"></a>

- *Type:* *f64

the index of this item in the list.

---

##### `complexObjectIsFromSet`<sup>Required</sup> <a name="complexObjectIsFromSet" id="@cdktn/provider-awscc.sagemakerModelPackage.SagemakerModelPackageSourceAlgorithmSpecificationSourceAlgorithmsOutputReference.Initializer.parameter.complexObjectIsFromSet"></a>

- *Type:* *bool

whether the list is wrapping a set (will add tolist() to be able to access an item via an index).

---

#### Methods <a name="Methods" id="Methods"></a>

| **Name** | **Description** |
| --- | --- |
| <code><a href="#@cdktn/provider-awscc.sagemakerModelPackage.SagemakerModelPackageSourceAlgorithmSpecificationSourceAlgorithmsOutputReference.computeFqn">ComputeFqn</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.sagemakerModelPackage.SagemakerModelPackageSourceAlgorithmSpecificationSourceAlgorithmsOutputReference.getAnyMapAttribute">GetAnyMapAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.sagemakerModelPackage.SagemakerModelPackageSourceAlgorithmSpecificationSourceAlgorithmsOutputReference.getBooleanAttribute">GetBooleanAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.sagemakerModelPackage.SagemakerModelPackageSourceAlgorithmSpecificationSourceAlgorithmsOutputReference.getBooleanMapAttribute">GetBooleanMapAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.sagemakerModelPackage.SagemakerModelPackageSourceAlgorithmSpecificationSourceAlgorithmsOutputReference.getListAttribute">GetListAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.sagemakerModelPackage.SagemakerModelPackageSourceAlgorithmSpecificationSourceAlgorithmsOutputReference.getNumberAttribute">GetNumberAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.sagemakerModelPackage.SagemakerModelPackageSourceAlgorithmSpecificationSourceAlgorithmsOutputReference.getNumberListAttribute">GetNumberListAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.sagemakerModelPackage.SagemakerModelPackageSourceAlgorithmSpecificationSourceAlgorithmsOutputReference.getNumberMapAttribute">GetNumberMapAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.sagemakerModelPackage.SagemakerModelPackageSourceAlgorithmSpecificationSourceAlgorithmsOutputReference.getStringAttribute">GetStringAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.sagemakerModelPackage.SagemakerModelPackageSourceAlgorithmSpecificationSourceAlgorithmsOutputReference.getStringMapAttribute">GetStringMapAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.sagemakerModelPackage.SagemakerModelPackageSourceAlgorithmSpecificationSourceAlgorithmsOutputReference.interpolationForAttribute">InterpolationForAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.sagemakerModelPackage.SagemakerModelPackageSourceAlgorithmSpecificationSourceAlgorithmsOutputReference.resolve">Resolve</a></code> | Produce the Token's value at resolution time. |
| <code><a href="#@cdktn/provider-awscc.sagemakerModelPackage.SagemakerModelPackageSourceAlgorithmSpecificationSourceAlgorithmsOutputReference.toString">ToString</a></code> | Return a string representation of this resolvable object. |
| <code><a href="#@cdktn/provider-awscc.sagemakerModelPackage.SagemakerModelPackageSourceAlgorithmSpecificationSourceAlgorithmsOutputReference.resetAlgorithmName">ResetAlgorithmName</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.sagemakerModelPackage.SagemakerModelPackageSourceAlgorithmSpecificationSourceAlgorithmsOutputReference.resetModelDataUrl">ResetModelDataUrl</a></code> | *No description.* |

---

##### `ComputeFqn` <a name="ComputeFqn" id="@cdktn/provider-awscc.sagemakerModelPackage.SagemakerModelPackageSourceAlgorithmSpecificationSourceAlgorithmsOutputReference.computeFqn"></a>

```go
func ComputeFqn() *string
```

##### `GetAnyMapAttribute` <a name="GetAnyMapAttribute" id="@cdktn/provider-awscc.sagemakerModelPackage.SagemakerModelPackageSourceAlgorithmSpecificationSourceAlgorithmsOutputReference.getAnyMapAttribute"></a>

```go
func GetAnyMapAttribute(terraformAttribute *string) *map[string]interface{}
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-awscc.sagemakerModelPackage.SagemakerModelPackageSourceAlgorithmSpecificationSourceAlgorithmsOutputReference.getAnyMapAttribute.parameter.terraformAttribute"></a>

- *Type:* *string

---

##### `GetBooleanAttribute` <a name="GetBooleanAttribute" id="@cdktn/provider-awscc.sagemakerModelPackage.SagemakerModelPackageSourceAlgorithmSpecificationSourceAlgorithmsOutputReference.getBooleanAttribute"></a>

```go
func GetBooleanAttribute(terraformAttribute *string) IResolvable
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-awscc.sagemakerModelPackage.SagemakerModelPackageSourceAlgorithmSpecificationSourceAlgorithmsOutputReference.getBooleanAttribute.parameter.terraformAttribute"></a>

- *Type:* *string

---

##### `GetBooleanMapAttribute` <a name="GetBooleanMapAttribute" id="@cdktn/provider-awscc.sagemakerModelPackage.SagemakerModelPackageSourceAlgorithmSpecificationSourceAlgorithmsOutputReference.getBooleanMapAttribute"></a>

```go
func GetBooleanMapAttribute(terraformAttribute *string) *map[string]*bool
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-awscc.sagemakerModelPackage.SagemakerModelPackageSourceAlgorithmSpecificationSourceAlgorithmsOutputReference.getBooleanMapAttribute.parameter.terraformAttribute"></a>

- *Type:* *string

---

##### `GetListAttribute` <a name="GetListAttribute" id="@cdktn/provider-awscc.sagemakerModelPackage.SagemakerModelPackageSourceAlgorithmSpecificationSourceAlgorithmsOutputReference.getListAttribute"></a>

```go
func GetListAttribute(terraformAttribute *string) *[]*string
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-awscc.sagemakerModelPackage.SagemakerModelPackageSourceAlgorithmSpecificationSourceAlgorithmsOutputReference.getListAttribute.parameter.terraformAttribute"></a>

- *Type:* *string

---

##### `GetNumberAttribute` <a name="GetNumberAttribute" id="@cdktn/provider-awscc.sagemakerModelPackage.SagemakerModelPackageSourceAlgorithmSpecificationSourceAlgorithmsOutputReference.getNumberAttribute"></a>

```go
func GetNumberAttribute(terraformAttribute *string) *f64
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-awscc.sagemakerModelPackage.SagemakerModelPackageSourceAlgorithmSpecificationSourceAlgorithmsOutputReference.getNumberAttribute.parameter.terraformAttribute"></a>

- *Type:* *string

---

##### `GetNumberListAttribute` <a name="GetNumberListAttribute" id="@cdktn/provider-awscc.sagemakerModelPackage.SagemakerModelPackageSourceAlgorithmSpecificationSourceAlgorithmsOutputReference.getNumberListAttribute"></a>

```go
func GetNumberListAttribute(terraformAttribute *string) *[]*f64
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-awscc.sagemakerModelPackage.SagemakerModelPackageSourceAlgorithmSpecificationSourceAlgorithmsOutputReference.getNumberListAttribute.parameter.terraformAttribute"></a>

- *Type:* *string

---

##### `GetNumberMapAttribute` <a name="GetNumberMapAttribute" id="@cdktn/provider-awscc.sagemakerModelPackage.SagemakerModelPackageSourceAlgorithmSpecificationSourceAlgorithmsOutputReference.getNumberMapAttribute"></a>

```go
func GetNumberMapAttribute(terraformAttribute *string) *map[string]*f64
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-awscc.sagemakerModelPackage.SagemakerModelPackageSourceAlgorithmSpecificationSourceAlgorithmsOutputReference.getNumberMapAttribute.parameter.terraformAttribute"></a>

- *Type:* *string

---

##### `GetStringAttribute` <a name="GetStringAttribute" id="@cdktn/provider-awscc.sagemakerModelPackage.SagemakerModelPackageSourceAlgorithmSpecificationSourceAlgorithmsOutputReference.getStringAttribute"></a>

```go
func GetStringAttribute(terraformAttribute *string) *string
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-awscc.sagemakerModelPackage.SagemakerModelPackageSourceAlgorithmSpecificationSourceAlgorithmsOutputReference.getStringAttribute.parameter.terraformAttribute"></a>

- *Type:* *string

---

##### `GetStringMapAttribute` <a name="GetStringMapAttribute" id="@cdktn/provider-awscc.sagemakerModelPackage.SagemakerModelPackageSourceAlgorithmSpecificationSourceAlgorithmsOutputReference.getStringMapAttribute"></a>

```go
func GetStringMapAttribute(terraformAttribute *string) *map[string]*string
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-awscc.sagemakerModelPackage.SagemakerModelPackageSourceAlgorithmSpecificationSourceAlgorithmsOutputReference.getStringMapAttribute.parameter.terraformAttribute"></a>

- *Type:* *string

---

##### `InterpolationForAttribute` <a name="InterpolationForAttribute" id="@cdktn/provider-awscc.sagemakerModelPackage.SagemakerModelPackageSourceAlgorithmSpecificationSourceAlgorithmsOutputReference.interpolationForAttribute"></a>

```go
func InterpolationForAttribute(property *string) IResolvable
```

###### `property`<sup>Required</sup> <a name="property" id="@cdktn/provider-awscc.sagemakerModelPackage.SagemakerModelPackageSourceAlgorithmSpecificationSourceAlgorithmsOutputReference.interpolationForAttribute.parameter.property"></a>

- *Type:* *string

---

##### `Resolve` <a name="Resolve" id="@cdktn/provider-awscc.sagemakerModelPackage.SagemakerModelPackageSourceAlgorithmSpecificationSourceAlgorithmsOutputReference.resolve"></a>

```go
func Resolve(_context IResolveContext) interface{}
```

Produce the Token's value at resolution time.

###### `_context`<sup>Required</sup> <a name="_context" id="@cdktn/provider-awscc.sagemakerModelPackage.SagemakerModelPackageSourceAlgorithmSpecificationSourceAlgorithmsOutputReference.resolve.parameter._context"></a>

- *Type:* github.com/open-constructs/cdk-terrain-go/cdktn.IResolveContext

---

##### `ToString` <a name="ToString" id="@cdktn/provider-awscc.sagemakerModelPackage.SagemakerModelPackageSourceAlgorithmSpecificationSourceAlgorithmsOutputReference.toString"></a>

```go
func ToString() *string
```

Return a string representation of this resolvable object.

Returns a reversible string representation.

##### `ResetAlgorithmName` <a name="ResetAlgorithmName" id="@cdktn/provider-awscc.sagemakerModelPackage.SagemakerModelPackageSourceAlgorithmSpecificationSourceAlgorithmsOutputReference.resetAlgorithmName"></a>

```go
func ResetAlgorithmName()
```

##### `ResetModelDataUrl` <a name="ResetModelDataUrl" id="@cdktn/provider-awscc.sagemakerModelPackage.SagemakerModelPackageSourceAlgorithmSpecificationSourceAlgorithmsOutputReference.resetModelDataUrl"></a>

```go
func ResetModelDataUrl()
```


#### Properties <a name="Properties" id="Properties"></a>

| **Name** | **Type** | **Description** |
| --- | --- | --- |
| <code><a href="#@cdktn/provider-awscc.sagemakerModelPackage.SagemakerModelPackageSourceAlgorithmSpecificationSourceAlgorithmsOutputReference.property.creationStack">CreationStack</a></code> | <code>*[]*string</code> | The creation stack of this resolvable which will be appended to errors thrown during resolution. |
| <code><a href="#@cdktn/provider-awscc.sagemakerModelPackage.SagemakerModelPackageSourceAlgorithmSpecificationSourceAlgorithmsOutputReference.property.fqn">Fqn</a></code> | <code>*string</code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.sagemakerModelPackage.SagemakerModelPackageSourceAlgorithmSpecificationSourceAlgorithmsOutputReference.property.algorithmNameInput">AlgorithmNameInput</a></code> | <code>*string</code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.sagemakerModelPackage.SagemakerModelPackageSourceAlgorithmSpecificationSourceAlgorithmsOutputReference.property.modelDataUrlInput">ModelDataUrlInput</a></code> | <code>*string</code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.sagemakerModelPackage.SagemakerModelPackageSourceAlgorithmSpecificationSourceAlgorithmsOutputReference.property.algorithmName">AlgorithmName</a></code> | <code>*string</code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.sagemakerModelPackage.SagemakerModelPackageSourceAlgorithmSpecificationSourceAlgorithmsOutputReference.property.modelDataUrl">ModelDataUrl</a></code> | <code>*string</code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.sagemakerModelPackage.SagemakerModelPackageSourceAlgorithmSpecificationSourceAlgorithmsOutputReference.property.internalValue">InternalValue</a></code> | <code>interface{}</code> | *No description.* |

---

##### `CreationStack`<sup>Required</sup> <a name="CreationStack" id="@cdktn/provider-awscc.sagemakerModelPackage.SagemakerModelPackageSourceAlgorithmSpecificationSourceAlgorithmsOutputReference.property.creationStack"></a>

```go
func CreationStack() *[]*string
```

- *Type:* *[]*string

The creation stack of this resolvable which will be appended to errors thrown during resolution.

If this returns an empty array the stack will not be attached.

---

##### `Fqn`<sup>Required</sup> <a name="Fqn" id="@cdktn/provider-awscc.sagemakerModelPackage.SagemakerModelPackageSourceAlgorithmSpecificationSourceAlgorithmsOutputReference.property.fqn"></a>

```go
func Fqn() *string
```

- *Type:* *string

---

##### `AlgorithmNameInput`<sup>Optional</sup> <a name="AlgorithmNameInput" id="@cdktn/provider-awscc.sagemakerModelPackage.SagemakerModelPackageSourceAlgorithmSpecificationSourceAlgorithmsOutputReference.property.algorithmNameInput"></a>

```go
func AlgorithmNameInput() *string
```

- *Type:* *string

---

##### `ModelDataUrlInput`<sup>Optional</sup> <a name="ModelDataUrlInput" id="@cdktn/provider-awscc.sagemakerModelPackage.SagemakerModelPackageSourceAlgorithmSpecificationSourceAlgorithmsOutputReference.property.modelDataUrlInput"></a>

```go
func ModelDataUrlInput() *string
```

- *Type:* *string

---

##### `AlgorithmName`<sup>Required</sup> <a name="AlgorithmName" id="@cdktn/provider-awscc.sagemakerModelPackage.SagemakerModelPackageSourceAlgorithmSpecificationSourceAlgorithmsOutputReference.property.algorithmName"></a>

```go
func AlgorithmName() *string
```

- *Type:* *string

---

##### `ModelDataUrl`<sup>Required</sup> <a name="ModelDataUrl" id="@cdktn/provider-awscc.sagemakerModelPackage.SagemakerModelPackageSourceAlgorithmSpecificationSourceAlgorithmsOutputReference.property.modelDataUrl"></a>

```go
func ModelDataUrl() *string
```

- *Type:* *string

---

##### `InternalValue`<sup>Optional</sup> <a name="InternalValue" id="@cdktn/provider-awscc.sagemakerModelPackage.SagemakerModelPackageSourceAlgorithmSpecificationSourceAlgorithmsOutputReference.property.internalValue"></a>

```go
func InternalValue() interface{}
```

- *Type:* interface{}

---


### SagemakerModelPackageTagsList <a name="SagemakerModelPackageTagsList" id="@cdktn/provider-awscc.sagemakerModelPackage.SagemakerModelPackageTagsList"></a>

#### Initializers <a name="Initializers" id="@cdktn/provider-awscc.sagemakerModelPackage.SagemakerModelPackageTagsList.Initializer"></a>

```go
import "github.com/cdktn-io/cdktn-provider-awscc-go/sagemaker/v3/sagemakermodelpackage"

sagemakermodelpackage.NewSagemakerModelPackageTagsList(terraformResource IInterpolatingParent, terraformAttribute *string, wrapsSet *bool) SagemakerModelPackageTagsList
```

| **Name** | **Type** | **Description** |
| --- | --- | --- |
| <code><a href="#@cdktn/provider-awscc.sagemakerModelPackage.SagemakerModelPackageTagsList.Initializer.parameter.terraformResource">terraformResource</a></code> | <code>github.com/open-constructs/cdk-terrain-go/cdktn.IInterpolatingParent</code> | The parent resource. |
| <code><a href="#@cdktn/provider-awscc.sagemakerModelPackage.SagemakerModelPackageTagsList.Initializer.parameter.terraformAttribute">terraformAttribute</a></code> | <code>*string</code> | The attribute on the parent resource this class is referencing. |
| <code><a href="#@cdktn/provider-awscc.sagemakerModelPackage.SagemakerModelPackageTagsList.Initializer.parameter.wrapsSet">wrapsSet</a></code> | <code>*bool</code> | whether the list is wrapping a set (will add tolist() to be able to access an item via an index). |

---

##### `terraformResource`<sup>Required</sup> <a name="terraformResource" id="@cdktn/provider-awscc.sagemakerModelPackage.SagemakerModelPackageTagsList.Initializer.parameter.terraformResource"></a>

- *Type:* github.com/open-constructs/cdk-terrain-go/cdktn.IInterpolatingParent

The parent resource.

---

##### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-awscc.sagemakerModelPackage.SagemakerModelPackageTagsList.Initializer.parameter.terraformAttribute"></a>

- *Type:* *string

The attribute on the parent resource this class is referencing.

---

##### `wrapsSet`<sup>Required</sup> <a name="wrapsSet" id="@cdktn/provider-awscc.sagemakerModelPackage.SagemakerModelPackageTagsList.Initializer.parameter.wrapsSet"></a>

- *Type:* *bool

whether the list is wrapping a set (will add tolist() to be able to access an item via an index).

---

#### Methods <a name="Methods" id="Methods"></a>

| **Name** | **Description** |
| --- | --- |
| <code><a href="#@cdktn/provider-awscc.sagemakerModelPackage.SagemakerModelPackageTagsList.allWithMapKey">AllWithMapKey</a></code> | Creating an iterator for this complex list. |
| <code><a href="#@cdktn/provider-awscc.sagemakerModelPackage.SagemakerModelPackageTagsList.computeFqn">ComputeFqn</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.sagemakerModelPackage.SagemakerModelPackageTagsList.resolve">Resolve</a></code> | Produce the Token's value at resolution time. |
| <code><a href="#@cdktn/provider-awscc.sagemakerModelPackage.SagemakerModelPackageTagsList.toString">ToString</a></code> | Return a string representation of this resolvable object. |
| <code><a href="#@cdktn/provider-awscc.sagemakerModelPackage.SagemakerModelPackageTagsList.get">Get</a></code> | *No description.* |

---

##### `AllWithMapKey` <a name="AllWithMapKey" id="@cdktn/provider-awscc.sagemakerModelPackage.SagemakerModelPackageTagsList.allWithMapKey"></a>

```go
func AllWithMapKey(mapKeyAttributeName *string) DynamicListTerraformIterator
```

Creating an iterator for this complex list.

The list will be converted into a map with the mapKeyAttributeName as the key.

###### `mapKeyAttributeName`<sup>Required</sup> <a name="mapKeyAttributeName" id="@cdktn/provider-awscc.sagemakerModelPackage.SagemakerModelPackageTagsList.allWithMapKey.parameter.mapKeyAttributeName"></a>

- *Type:* *string

---

##### `ComputeFqn` <a name="ComputeFqn" id="@cdktn/provider-awscc.sagemakerModelPackage.SagemakerModelPackageTagsList.computeFqn"></a>

```go
func ComputeFqn() *string
```

##### `Resolve` <a name="Resolve" id="@cdktn/provider-awscc.sagemakerModelPackage.SagemakerModelPackageTagsList.resolve"></a>

```go
func Resolve(_context IResolveContext) interface{}
```

Produce the Token's value at resolution time.

###### `_context`<sup>Required</sup> <a name="_context" id="@cdktn/provider-awscc.sagemakerModelPackage.SagemakerModelPackageTagsList.resolve.parameter._context"></a>

- *Type:* github.com/open-constructs/cdk-terrain-go/cdktn.IResolveContext

---

##### `ToString` <a name="ToString" id="@cdktn/provider-awscc.sagemakerModelPackage.SagemakerModelPackageTagsList.toString"></a>

```go
func ToString() *string
```

Return a string representation of this resolvable object.

Returns a reversible string representation.

##### `Get` <a name="Get" id="@cdktn/provider-awscc.sagemakerModelPackage.SagemakerModelPackageTagsList.get"></a>

```go
func Get(index *f64) SagemakerModelPackageTagsOutputReference
```

###### `index`<sup>Required</sup> <a name="index" id="@cdktn/provider-awscc.sagemakerModelPackage.SagemakerModelPackageTagsList.get.parameter.index"></a>

- *Type:* *f64

the index of the item to return.

---


#### Properties <a name="Properties" id="Properties"></a>

| **Name** | **Type** | **Description** |
| --- | --- | --- |
| <code><a href="#@cdktn/provider-awscc.sagemakerModelPackage.SagemakerModelPackageTagsList.property.creationStack">CreationStack</a></code> | <code>*[]*string</code> | The creation stack of this resolvable which will be appended to errors thrown during resolution. |
| <code><a href="#@cdktn/provider-awscc.sagemakerModelPackage.SagemakerModelPackageTagsList.property.fqn">Fqn</a></code> | <code>*string</code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.sagemakerModelPackage.SagemakerModelPackageTagsList.property.internalValue">InternalValue</a></code> | <code>interface{}</code> | *No description.* |

---

##### `CreationStack`<sup>Required</sup> <a name="CreationStack" id="@cdktn/provider-awscc.sagemakerModelPackage.SagemakerModelPackageTagsList.property.creationStack"></a>

```go
func CreationStack() *[]*string
```

- *Type:* *[]*string

The creation stack of this resolvable which will be appended to errors thrown during resolution.

If this returns an empty array the stack will not be attached.

---

##### `Fqn`<sup>Required</sup> <a name="Fqn" id="@cdktn/provider-awscc.sagemakerModelPackage.SagemakerModelPackageTagsList.property.fqn"></a>

```go
func Fqn() *string
```

- *Type:* *string

---

##### `InternalValue`<sup>Optional</sup> <a name="InternalValue" id="@cdktn/provider-awscc.sagemakerModelPackage.SagemakerModelPackageTagsList.property.internalValue"></a>

```go
func InternalValue() interface{}
```

- *Type:* interface{}

---


### SagemakerModelPackageTagsOutputReference <a name="SagemakerModelPackageTagsOutputReference" id="@cdktn/provider-awscc.sagemakerModelPackage.SagemakerModelPackageTagsOutputReference"></a>

#### Initializers <a name="Initializers" id="@cdktn/provider-awscc.sagemakerModelPackage.SagemakerModelPackageTagsOutputReference.Initializer"></a>

```go
import "github.com/cdktn-io/cdktn-provider-awscc-go/sagemaker/v3/sagemakermodelpackage"

sagemakermodelpackage.NewSagemakerModelPackageTagsOutputReference(terraformResource IInterpolatingParent, terraformAttribute *string, complexObjectIndex *f64, complexObjectIsFromSet *bool) SagemakerModelPackageTagsOutputReference
```

| **Name** | **Type** | **Description** |
| --- | --- | --- |
| <code><a href="#@cdktn/provider-awscc.sagemakerModelPackage.SagemakerModelPackageTagsOutputReference.Initializer.parameter.terraformResource">terraformResource</a></code> | <code>github.com/open-constructs/cdk-terrain-go/cdktn.IInterpolatingParent</code> | The parent resource. |
| <code><a href="#@cdktn/provider-awscc.sagemakerModelPackage.SagemakerModelPackageTagsOutputReference.Initializer.parameter.terraformAttribute">terraformAttribute</a></code> | <code>*string</code> | The attribute on the parent resource this class is referencing. |
| <code><a href="#@cdktn/provider-awscc.sagemakerModelPackage.SagemakerModelPackageTagsOutputReference.Initializer.parameter.complexObjectIndex">complexObjectIndex</a></code> | <code>*f64</code> | the index of this item in the list. |
| <code><a href="#@cdktn/provider-awscc.sagemakerModelPackage.SagemakerModelPackageTagsOutputReference.Initializer.parameter.complexObjectIsFromSet">complexObjectIsFromSet</a></code> | <code>*bool</code> | whether the list is wrapping a set (will add tolist() to be able to access an item via an index). |

---

##### `terraformResource`<sup>Required</sup> <a name="terraformResource" id="@cdktn/provider-awscc.sagemakerModelPackage.SagemakerModelPackageTagsOutputReference.Initializer.parameter.terraformResource"></a>

- *Type:* github.com/open-constructs/cdk-terrain-go/cdktn.IInterpolatingParent

The parent resource.

---

##### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-awscc.sagemakerModelPackage.SagemakerModelPackageTagsOutputReference.Initializer.parameter.terraformAttribute"></a>

- *Type:* *string

The attribute on the parent resource this class is referencing.

---

##### `complexObjectIndex`<sup>Required</sup> <a name="complexObjectIndex" id="@cdktn/provider-awscc.sagemakerModelPackage.SagemakerModelPackageTagsOutputReference.Initializer.parameter.complexObjectIndex"></a>

- *Type:* *f64

the index of this item in the list.

---

##### `complexObjectIsFromSet`<sup>Required</sup> <a name="complexObjectIsFromSet" id="@cdktn/provider-awscc.sagemakerModelPackage.SagemakerModelPackageTagsOutputReference.Initializer.parameter.complexObjectIsFromSet"></a>

- *Type:* *bool

whether the list is wrapping a set (will add tolist() to be able to access an item via an index).

---

#### Methods <a name="Methods" id="Methods"></a>

| **Name** | **Description** |
| --- | --- |
| <code><a href="#@cdktn/provider-awscc.sagemakerModelPackage.SagemakerModelPackageTagsOutputReference.computeFqn">ComputeFqn</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.sagemakerModelPackage.SagemakerModelPackageTagsOutputReference.getAnyMapAttribute">GetAnyMapAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.sagemakerModelPackage.SagemakerModelPackageTagsOutputReference.getBooleanAttribute">GetBooleanAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.sagemakerModelPackage.SagemakerModelPackageTagsOutputReference.getBooleanMapAttribute">GetBooleanMapAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.sagemakerModelPackage.SagemakerModelPackageTagsOutputReference.getListAttribute">GetListAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.sagemakerModelPackage.SagemakerModelPackageTagsOutputReference.getNumberAttribute">GetNumberAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.sagemakerModelPackage.SagemakerModelPackageTagsOutputReference.getNumberListAttribute">GetNumberListAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.sagemakerModelPackage.SagemakerModelPackageTagsOutputReference.getNumberMapAttribute">GetNumberMapAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.sagemakerModelPackage.SagemakerModelPackageTagsOutputReference.getStringAttribute">GetStringAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.sagemakerModelPackage.SagemakerModelPackageTagsOutputReference.getStringMapAttribute">GetStringMapAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.sagemakerModelPackage.SagemakerModelPackageTagsOutputReference.interpolationForAttribute">InterpolationForAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.sagemakerModelPackage.SagemakerModelPackageTagsOutputReference.resolve">Resolve</a></code> | Produce the Token's value at resolution time. |
| <code><a href="#@cdktn/provider-awscc.sagemakerModelPackage.SagemakerModelPackageTagsOutputReference.toString">ToString</a></code> | Return a string representation of this resolvable object. |
| <code><a href="#@cdktn/provider-awscc.sagemakerModelPackage.SagemakerModelPackageTagsOutputReference.resetKey">ResetKey</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.sagemakerModelPackage.SagemakerModelPackageTagsOutputReference.resetValue">ResetValue</a></code> | *No description.* |

---

##### `ComputeFqn` <a name="ComputeFqn" id="@cdktn/provider-awscc.sagemakerModelPackage.SagemakerModelPackageTagsOutputReference.computeFqn"></a>

```go
func ComputeFqn() *string
```

##### `GetAnyMapAttribute` <a name="GetAnyMapAttribute" id="@cdktn/provider-awscc.sagemakerModelPackage.SagemakerModelPackageTagsOutputReference.getAnyMapAttribute"></a>

```go
func GetAnyMapAttribute(terraformAttribute *string) *map[string]interface{}
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-awscc.sagemakerModelPackage.SagemakerModelPackageTagsOutputReference.getAnyMapAttribute.parameter.terraformAttribute"></a>

- *Type:* *string

---

##### `GetBooleanAttribute` <a name="GetBooleanAttribute" id="@cdktn/provider-awscc.sagemakerModelPackage.SagemakerModelPackageTagsOutputReference.getBooleanAttribute"></a>

```go
func GetBooleanAttribute(terraformAttribute *string) IResolvable
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-awscc.sagemakerModelPackage.SagemakerModelPackageTagsOutputReference.getBooleanAttribute.parameter.terraformAttribute"></a>

- *Type:* *string

---

##### `GetBooleanMapAttribute` <a name="GetBooleanMapAttribute" id="@cdktn/provider-awscc.sagemakerModelPackage.SagemakerModelPackageTagsOutputReference.getBooleanMapAttribute"></a>

```go
func GetBooleanMapAttribute(terraformAttribute *string) *map[string]*bool
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-awscc.sagemakerModelPackage.SagemakerModelPackageTagsOutputReference.getBooleanMapAttribute.parameter.terraformAttribute"></a>

- *Type:* *string

---

##### `GetListAttribute` <a name="GetListAttribute" id="@cdktn/provider-awscc.sagemakerModelPackage.SagemakerModelPackageTagsOutputReference.getListAttribute"></a>

```go
func GetListAttribute(terraformAttribute *string) *[]*string
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-awscc.sagemakerModelPackage.SagemakerModelPackageTagsOutputReference.getListAttribute.parameter.terraformAttribute"></a>

- *Type:* *string

---

##### `GetNumberAttribute` <a name="GetNumberAttribute" id="@cdktn/provider-awscc.sagemakerModelPackage.SagemakerModelPackageTagsOutputReference.getNumberAttribute"></a>

```go
func GetNumberAttribute(terraformAttribute *string) *f64
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-awscc.sagemakerModelPackage.SagemakerModelPackageTagsOutputReference.getNumberAttribute.parameter.terraformAttribute"></a>

- *Type:* *string

---

##### `GetNumberListAttribute` <a name="GetNumberListAttribute" id="@cdktn/provider-awscc.sagemakerModelPackage.SagemakerModelPackageTagsOutputReference.getNumberListAttribute"></a>

```go
func GetNumberListAttribute(terraformAttribute *string) *[]*f64
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-awscc.sagemakerModelPackage.SagemakerModelPackageTagsOutputReference.getNumberListAttribute.parameter.terraformAttribute"></a>

- *Type:* *string

---

##### `GetNumberMapAttribute` <a name="GetNumberMapAttribute" id="@cdktn/provider-awscc.sagemakerModelPackage.SagemakerModelPackageTagsOutputReference.getNumberMapAttribute"></a>

```go
func GetNumberMapAttribute(terraformAttribute *string) *map[string]*f64
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-awscc.sagemakerModelPackage.SagemakerModelPackageTagsOutputReference.getNumberMapAttribute.parameter.terraformAttribute"></a>

- *Type:* *string

---

##### `GetStringAttribute` <a name="GetStringAttribute" id="@cdktn/provider-awscc.sagemakerModelPackage.SagemakerModelPackageTagsOutputReference.getStringAttribute"></a>

```go
func GetStringAttribute(terraformAttribute *string) *string
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-awscc.sagemakerModelPackage.SagemakerModelPackageTagsOutputReference.getStringAttribute.parameter.terraformAttribute"></a>

- *Type:* *string

---

##### `GetStringMapAttribute` <a name="GetStringMapAttribute" id="@cdktn/provider-awscc.sagemakerModelPackage.SagemakerModelPackageTagsOutputReference.getStringMapAttribute"></a>

```go
func GetStringMapAttribute(terraformAttribute *string) *map[string]*string
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-awscc.sagemakerModelPackage.SagemakerModelPackageTagsOutputReference.getStringMapAttribute.parameter.terraformAttribute"></a>

- *Type:* *string

---

##### `InterpolationForAttribute` <a name="InterpolationForAttribute" id="@cdktn/provider-awscc.sagemakerModelPackage.SagemakerModelPackageTagsOutputReference.interpolationForAttribute"></a>

```go
func InterpolationForAttribute(property *string) IResolvable
```

###### `property`<sup>Required</sup> <a name="property" id="@cdktn/provider-awscc.sagemakerModelPackage.SagemakerModelPackageTagsOutputReference.interpolationForAttribute.parameter.property"></a>

- *Type:* *string

---

##### `Resolve` <a name="Resolve" id="@cdktn/provider-awscc.sagemakerModelPackage.SagemakerModelPackageTagsOutputReference.resolve"></a>

```go
func Resolve(_context IResolveContext) interface{}
```

Produce the Token's value at resolution time.

###### `_context`<sup>Required</sup> <a name="_context" id="@cdktn/provider-awscc.sagemakerModelPackage.SagemakerModelPackageTagsOutputReference.resolve.parameter._context"></a>

- *Type:* github.com/open-constructs/cdk-terrain-go/cdktn.IResolveContext

---

##### `ToString` <a name="ToString" id="@cdktn/provider-awscc.sagemakerModelPackage.SagemakerModelPackageTagsOutputReference.toString"></a>

```go
func ToString() *string
```

Return a string representation of this resolvable object.

Returns a reversible string representation.

##### `ResetKey` <a name="ResetKey" id="@cdktn/provider-awscc.sagemakerModelPackage.SagemakerModelPackageTagsOutputReference.resetKey"></a>

```go
func ResetKey()
```

##### `ResetValue` <a name="ResetValue" id="@cdktn/provider-awscc.sagemakerModelPackage.SagemakerModelPackageTagsOutputReference.resetValue"></a>

```go
func ResetValue()
```


#### Properties <a name="Properties" id="Properties"></a>

| **Name** | **Type** | **Description** |
| --- | --- | --- |
| <code><a href="#@cdktn/provider-awscc.sagemakerModelPackage.SagemakerModelPackageTagsOutputReference.property.creationStack">CreationStack</a></code> | <code>*[]*string</code> | The creation stack of this resolvable which will be appended to errors thrown during resolution. |
| <code><a href="#@cdktn/provider-awscc.sagemakerModelPackage.SagemakerModelPackageTagsOutputReference.property.fqn">Fqn</a></code> | <code>*string</code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.sagemakerModelPackage.SagemakerModelPackageTagsOutputReference.property.keyInput">KeyInput</a></code> | <code>*string</code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.sagemakerModelPackage.SagemakerModelPackageTagsOutputReference.property.valueInput">ValueInput</a></code> | <code>*string</code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.sagemakerModelPackage.SagemakerModelPackageTagsOutputReference.property.key">Key</a></code> | <code>*string</code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.sagemakerModelPackage.SagemakerModelPackageTagsOutputReference.property.value">Value</a></code> | <code>*string</code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.sagemakerModelPackage.SagemakerModelPackageTagsOutputReference.property.internalValue">InternalValue</a></code> | <code>interface{}</code> | *No description.* |

---

##### `CreationStack`<sup>Required</sup> <a name="CreationStack" id="@cdktn/provider-awscc.sagemakerModelPackage.SagemakerModelPackageTagsOutputReference.property.creationStack"></a>

```go
func CreationStack() *[]*string
```

- *Type:* *[]*string

The creation stack of this resolvable which will be appended to errors thrown during resolution.

If this returns an empty array the stack will not be attached.

---

##### `Fqn`<sup>Required</sup> <a name="Fqn" id="@cdktn/provider-awscc.sagemakerModelPackage.SagemakerModelPackageTagsOutputReference.property.fqn"></a>

```go
func Fqn() *string
```

- *Type:* *string

---

##### `KeyInput`<sup>Optional</sup> <a name="KeyInput" id="@cdktn/provider-awscc.sagemakerModelPackage.SagemakerModelPackageTagsOutputReference.property.keyInput"></a>

```go
func KeyInput() *string
```

- *Type:* *string

---

##### `ValueInput`<sup>Optional</sup> <a name="ValueInput" id="@cdktn/provider-awscc.sagemakerModelPackage.SagemakerModelPackageTagsOutputReference.property.valueInput"></a>

```go
func ValueInput() *string
```

- *Type:* *string

---

##### `Key`<sup>Required</sup> <a name="Key" id="@cdktn/provider-awscc.sagemakerModelPackage.SagemakerModelPackageTagsOutputReference.property.key"></a>

```go
func Key() *string
```

- *Type:* *string

---

##### `Value`<sup>Required</sup> <a name="Value" id="@cdktn/provider-awscc.sagemakerModelPackage.SagemakerModelPackageTagsOutputReference.property.value"></a>

```go
func Value() *string
```

- *Type:* *string

---

##### `InternalValue`<sup>Optional</sup> <a name="InternalValue" id="@cdktn/provider-awscc.sagemakerModelPackage.SagemakerModelPackageTagsOutputReference.property.internalValue"></a>

```go
func InternalValue() interface{}
```

- *Type:* interface{}

---


### SagemakerModelPackageValidationSpecificationOutputReference <a name="SagemakerModelPackageValidationSpecificationOutputReference" id="@cdktn/provider-awscc.sagemakerModelPackage.SagemakerModelPackageValidationSpecificationOutputReference"></a>

#### Initializers <a name="Initializers" id="@cdktn/provider-awscc.sagemakerModelPackage.SagemakerModelPackageValidationSpecificationOutputReference.Initializer"></a>

```go
import "github.com/cdktn-io/cdktn-provider-awscc-go/sagemaker/v3/sagemakermodelpackage"

sagemakermodelpackage.NewSagemakerModelPackageValidationSpecificationOutputReference(terraformResource IInterpolatingParent, terraformAttribute *string) SagemakerModelPackageValidationSpecificationOutputReference
```

| **Name** | **Type** | **Description** |
| --- | --- | --- |
| <code><a href="#@cdktn/provider-awscc.sagemakerModelPackage.SagemakerModelPackageValidationSpecificationOutputReference.Initializer.parameter.terraformResource">terraformResource</a></code> | <code>github.com/open-constructs/cdk-terrain-go/cdktn.IInterpolatingParent</code> | The parent resource. |
| <code><a href="#@cdktn/provider-awscc.sagemakerModelPackage.SagemakerModelPackageValidationSpecificationOutputReference.Initializer.parameter.terraformAttribute">terraformAttribute</a></code> | <code>*string</code> | The attribute on the parent resource this class is referencing. |

---

##### `terraformResource`<sup>Required</sup> <a name="terraformResource" id="@cdktn/provider-awscc.sagemakerModelPackage.SagemakerModelPackageValidationSpecificationOutputReference.Initializer.parameter.terraformResource"></a>

- *Type:* github.com/open-constructs/cdk-terrain-go/cdktn.IInterpolatingParent

The parent resource.

---

##### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-awscc.sagemakerModelPackage.SagemakerModelPackageValidationSpecificationOutputReference.Initializer.parameter.terraformAttribute"></a>

- *Type:* *string

The attribute on the parent resource this class is referencing.

---

#### Methods <a name="Methods" id="Methods"></a>

| **Name** | **Description** |
| --- | --- |
| <code><a href="#@cdktn/provider-awscc.sagemakerModelPackage.SagemakerModelPackageValidationSpecificationOutputReference.computeFqn">ComputeFqn</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.sagemakerModelPackage.SagemakerModelPackageValidationSpecificationOutputReference.getAnyMapAttribute">GetAnyMapAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.sagemakerModelPackage.SagemakerModelPackageValidationSpecificationOutputReference.getBooleanAttribute">GetBooleanAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.sagemakerModelPackage.SagemakerModelPackageValidationSpecificationOutputReference.getBooleanMapAttribute">GetBooleanMapAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.sagemakerModelPackage.SagemakerModelPackageValidationSpecificationOutputReference.getListAttribute">GetListAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.sagemakerModelPackage.SagemakerModelPackageValidationSpecificationOutputReference.getNumberAttribute">GetNumberAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.sagemakerModelPackage.SagemakerModelPackageValidationSpecificationOutputReference.getNumberListAttribute">GetNumberListAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.sagemakerModelPackage.SagemakerModelPackageValidationSpecificationOutputReference.getNumberMapAttribute">GetNumberMapAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.sagemakerModelPackage.SagemakerModelPackageValidationSpecificationOutputReference.getStringAttribute">GetStringAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.sagemakerModelPackage.SagemakerModelPackageValidationSpecificationOutputReference.getStringMapAttribute">GetStringMapAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.sagemakerModelPackage.SagemakerModelPackageValidationSpecificationOutputReference.interpolationForAttribute">InterpolationForAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.sagemakerModelPackage.SagemakerModelPackageValidationSpecificationOutputReference.resolve">Resolve</a></code> | Produce the Token's value at resolution time. |
| <code><a href="#@cdktn/provider-awscc.sagemakerModelPackage.SagemakerModelPackageValidationSpecificationOutputReference.toString">ToString</a></code> | Return a string representation of this resolvable object. |
| <code><a href="#@cdktn/provider-awscc.sagemakerModelPackage.SagemakerModelPackageValidationSpecificationOutputReference.putValidationProfiles">PutValidationProfiles</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.sagemakerModelPackage.SagemakerModelPackageValidationSpecificationOutputReference.resetValidationProfiles">ResetValidationProfiles</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.sagemakerModelPackage.SagemakerModelPackageValidationSpecificationOutputReference.resetValidationRole">ResetValidationRole</a></code> | *No description.* |

---

##### `ComputeFqn` <a name="ComputeFqn" id="@cdktn/provider-awscc.sagemakerModelPackage.SagemakerModelPackageValidationSpecificationOutputReference.computeFqn"></a>

```go
func ComputeFqn() *string
```

##### `GetAnyMapAttribute` <a name="GetAnyMapAttribute" id="@cdktn/provider-awscc.sagemakerModelPackage.SagemakerModelPackageValidationSpecificationOutputReference.getAnyMapAttribute"></a>

```go
func GetAnyMapAttribute(terraformAttribute *string) *map[string]interface{}
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-awscc.sagemakerModelPackage.SagemakerModelPackageValidationSpecificationOutputReference.getAnyMapAttribute.parameter.terraformAttribute"></a>

- *Type:* *string

---

##### `GetBooleanAttribute` <a name="GetBooleanAttribute" id="@cdktn/provider-awscc.sagemakerModelPackage.SagemakerModelPackageValidationSpecificationOutputReference.getBooleanAttribute"></a>

```go
func GetBooleanAttribute(terraformAttribute *string) IResolvable
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-awscc.sagemakerModelPackage.SagemakerModelPackageValidationSpecificationOutputReference.getBooleanAttribute.parameter.terraformAttribute"></a>

- *Type:* *string

---

##### `GetBooleanMapAttribute` <a name="GetBooleanMapAttribute" id="@cdktn/provider-awscc.sagemakerModelPackage.SagemakerModelPackageValidationSpecificationOutputReference.getBooleanMapAttribute"></a>

```go
func GetBooleanMapAttribute(terraformAttribute *string) *map[string]*bool
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-awscc.sagemakerModelPackage.SagemakerModelPackageValidationSpecificationOutputReference.getBooleanMapAttribute.parameter.terraformAttribute"></a>

- *Type:* *string

---

##### `GetListAttribute` <a name="GetListAttribute" id="@cdktn/provider-awscc.sagemakerModelPackage.SagemakerModelPackageValidationSpecificationOutputReference.getListAttribute"></a>

```go
func GetListAttribute(terraformAttribute *string) *[]*string
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-awscc.sagemakerModelPackage.SagemakerModelPackageValidationSpecificationOutputReference.getListAttribute.parameter.terraformAttribute"></a>

- *Type:* *string

---

##### `GetNumberAttribute` <a name="GetNumberAttribute" id="@cdktn/provider-awscc.sagemakerModelPackage.SagemakerModelPackageValidationSpecificationOutputReference.getNumberAttribute"></a>

```go
func GetNumberAttribute(terraformAttribute *string) *f64
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-awscc.sagemakerModelPackage.SagemakerModelPackageValidationSpecificationOutputReference.getNumberAttribute.parameter.terraformAttribute"></a>

- *Type:* *string

---

##### `GetNumberListAttribute` <a name="GetNumberListAttribute" id="@cdktn/provider-awscc.sagemakerModelPackage.SagemakerModelPackageValidationSpecificationOutputReference.getNumberListAttribute"></a>

```go
func GetNumberListAttribute(terraformAttribute *string) *[]*f64
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-awscc.sagemakerModelPackage.SagemakerModelPackageValidationSpecificationOutputReference.getNumberListAttribute.parameter.terraformAttribute"></a>

- *Type:* *string

---

##### `GetNumberMapAttribute` <a name="GetNumberMapAttribute" id="@cdktn/provider-awscc.sagemakerModelPackage.SagemakerModelPackageValidationSpecificationOutputReference.getNumberMapAttribute"></a>

```go
func GetNumberMapAttribute(terraformAttribute *string) *map[string]*f64
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-awscc.sagemakerModelPackage.SagemakerModelPackageValidationSpecificationOutputReference.getNumberMapAttribute.parameter.terraformAttribute"></a>

- *Type:* *string

---

##### `GetStringAttribute` <a name="GetStringAttribute" id="@cdktn/provider-awscc.sagemakerModelPackage.SagemakerModelPackageValidationSpecificationOutputReference.getStringAttribute"></a>

```go
func GetStringAttribute(terraformAttribute *string) *string
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-awscc.sagemakerModelPackage.SagemakerModelPackageValidationSpecificationOutputReference.getStringAttribute.parameter.terraformAttribute"></a>

- *Type:* *string

---

##### `GetStringMapAttribute` <a name="GetStringMapAttribute" id="@cdktn/provider-awscc.sagemakerModelPackage.SagemakerModelPackageValidationSpecificationOutputReference.getStringMapAttribute"></a>

```go
func GetStringMapAttribute(terraformAttribute *string) *map[string]*string
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-awscc.sagemakerModelPackage.SagemakerModelPackageValidationSpecificationOutputReference.getStringMapAttribute.parameter.terraformAttribute"></a>

- *Type:* *string

---

##### `InterpolationForAttribute` <a name="InterpolationForAttribute" id="@cdktn/provider-awscc.sagemakerModelPackage.SagemakerModelPackageValidationSpecificationOutputReference.interpolationForAttribute"></a>

```go
func InterpolationForAttribute(property *string) IResolvable
```

###### `property`<sup>Required</sup> <a name="property" id="@cdktn/provider-awscc.sagemakerModelPackage.SagemakerModelPackageValidationSpecificationOutputReference.interpolationForAttribute.parameter.property"></a>

- *Type:* *string

---

##### `Resolve` <a name="Resolve" id="@cdktn/provider-awscc.sagemakerModelPackage.SagemakerModelPackageValidationSpecificationOutputReference.resolve"></a>

```go
func Resolve(_context IResolveContext) interface{}
```

Produce the Token's value at resolution time.

###### `_context`<sup>Required</sup> <a name="_context" id="@cdktn/provider-awscc.sagemakerModelPackage.SagemakerModelPackageValidationSpecificationOutputReference.resolve.parameter._context"></a>

- *Type:* github.com/open-constructs/cdk-terrain-go/cdktn.IResolveContext

---

##### `ToString` <a name="ToString" id="@cdktn/provider-awscc.sagemakerModelPackage.SagemakerModelPackageValidationSpecificationOutputReference.toString"></a>

```go
func ToString() *string
```

Return a string representation of this resolvable object.

Returns a reversible string representation.

##### `PutValidationProfiles` <a name="PutValidationProfiles" id="@cdktn/provider-awscc.sagemakerModelPackage.SagemakerModelPackageValidationSpecificationOutputReference.putValidationProfiles"></a>

```go
func PutValidationProfiles(value interface{})
```

###### `value`<sup>Required</sup> <a name="value" id="@cdktn/provider-awscc.sagemakerModelPackage.SagemakerModelPackageValidationSpecificationOutputReference.putValidationProfiles.parameter.value"></a>

- *Type:* interface{}

---

##### `ResetValidationProfiles` <a name="ResetValidationProfiles" id="@cdktn/provider-awscc.sagemakerModelPackage.SagemakerModelPackageValidationSpecificationOutputReference.resetValidationProfiles"></a>

```go
func ResetValidationProfiles()
```

##### `ResetValidationRole` <a name="ResetValidationRole" id="@cdktn/provider-awscc.sagemakerModelPackage.SagemakerModelPackageValidationSpecificationOutputReference.resetValidationRole"></a>

```go
func ResetValidationRole()
```


#### Properties <a name="Properties" id="Properties"></a>

| **Name** | **Type** | **Description** |
| --- | --- | --- |
| <code><a href="#@cdktn/provider-awscc.sagemakerModelPackage.SagemakerModelPackageValidationSpecificationOutputReference.property.creationStack">CreationStack</a></code> | <code>*[]*string</code> | The creation stack of this resolvable which will be appended to errors thrown during resolution. |
| <code><a href="#@cdktn/provider-awscc.sagemakerModelPackage.SagemakerModelPackageValidationSpecificationOutputReference.property.fqn">Fqn</a></code> | <code>*string</code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.sagemakerModelPackage.SagemakerModelPackageValidationSpecificationOutputReference.property.validationProfiles">ValidationProfiles</a></code> | <code><a href="#@cdktn/provider-awscc.sagemakerModelPackage.SagemakerModelPackageValidationSpecificationValidationProfilesList">SagemakerModelPackageValidationSpecificationValidationProfilesList</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.sagemakerModelPackage.SagemakerModelPackageValidationSpecificationOutputReference.property.validationProfilesInput">ValidationProfilesInput</a></code> | <code>interface{}</code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.sagemakerModelPackage.SagemakerModelPackageValidationSpecificationOutputReference.property.validationRoleInput">ValidationRoleInput</a></code> | <code>*string</code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.sagemakerModelPackage.SagemakerModelPackageValidationSpecificationOutputReference.property.validationRole">ValidationRole</a></code> | <code>*string</code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.sagemakerModelPackage.SagemakerModelPackageValidationSpecificationOutputReference.property.internalValue">InternalValue</a></code> | <code>interface{}</code> | *No description.* |

---

##### `CreationStack`<sup>Required</sup> <a name="CreationStack" id="@cdktn/provider-awscc.sagemakerModelPackage.SagemakerModelPackageValidationSpecificationOutputReference.property.creationStack"></a>

```go
func CreationStack() *[]*string
```

- *Type:* *[]*string

The creation stack of this resolvable which will be appended to errors thrown during resolution.

If this returns an empty array the stack will not be attached.

---

##### `Fqn`<sup>Required</sup> <a name="Fqn" id="@cdktn/provider-awscc.sagemakerModelPackage.SagemakerModelPackageValidationSpecificationOutputReference.property.fqn"></a>

```go
func Fqn() *string
```

- *Type:* *string

---

##### `ValidationProfiles`<sup>Required</sup> <a name="ValidationProfiles" id="@cdktn/provider-awscc.sagemakerModelPackage.SagemakerModelPackageValidationSpecificationOutputReference.property.validationProfiles"></a>

```go
func ValidationProfiles() SagemakerModelPackageValidationSpecificationValidationProfilesList
```

- *Type:* <a href="#@cdktn/provider-awscc.sagemakerModelPackage.SagemakerModelPackageValidationSpecificationValidationProfilesList">SagemakerModelPackageValidationSpecificationValidationProfilesList</a>

---

##### `ValidationProfilesInput`<sup>Optional</sup> <a name="ValidationProfilesInput" id="@cdktn/provider-awscc.sagemakerModelPackage.SagemakerModelPackageValidationSpecificationOutputReference.property.validationProfilesInput"></a>

```go
func ValidationProfilesInput() interface{}
```

- *Type:* interface{}

---

##### `ValidationRoleInput`<sup>Optional</sup> <a name="ValidationRoleInput" id="@cdktn/provider-awscc.sagemakerModelPackage.SagemakerModelPackageValidationSpecificationOutputReference.property.validationRoleInput"></a>

```go
func ValidationRoleInput() *string
```

- *Type:* *string

---

##### `ValidationRole`<sup>Required</sup> <a name="ValidationRole" id="@cdktn/provider-awscc.sagemakerModelPackage.SagemakerModelPackageValidationSpecificationOutputReference.property.validationRole"></a>

```go
func ValidationRole() *string
```

- *Type:* *string

---

##### `InternalValue`<sup>Optional</sup> <a name="InternalValue" id="@cdktn/provider-awscc.sagemakerModelPackage.SagemakerModelPackageValidationSpecificationOutputReference.property.internalValue"></a>

```go
func InternalValue() interface{}
```

- *Type:* interface{}

---


### SagemakerModelPackageValidationSpecificationValidationProfilesList <a name="SagemakerModelPackageValidationSpecificationValidationProfilesList" id="@cdktn/provider-awscc.sagemakerModelPackage.SagemakerModelPackageValidationSpecificationValidationProfilesList"></a>

#### Initializers <a name="Initializers" id="@cdktn/provider-awscc.sagemakerModelPackage.SagemakerModelPackageValidationSpecificationValidationProfilesList.Initializer"></a>

```go
import "github.com/cdktn-io/cdktn-provider-awscc-go/sagemaker/v3/sagemakermodelpackage"

sagemakermodelpackage.NewSagemakerModelPackageValidationSpecificationValidationProfilesList(terraformResource IInterpolatingParent, terraformAttribute *string, wrapsSet *bool) SagemakerModelPackageValidationSpecificationValidationProfilesList
```

| **Name** | **Type** | **Description** |
| --- | --- | --- |
| <code><a href="#@cdktn/provider-awscc.sagemakerModelPackage.SagemakerModelPackageValidationSpecificationValidationProfilesList.Initializer.parameter.terraformResource">terraformResource</a></code> | <code>github.com/open-constructs/cdk-terrain-go/cdktn.IInterpolatingParent</code> | The parent resource. |
| <code><a href="#@cdktn/provider-awscc.sagemakerModelPackage.SagemakerModelPackageValidationSpecificationValidationProfilesList.Initializer.parameter.terraformAttribute">terraformAttribute</a></code> | <code>*string</code> | The attribute on the parent resource this class is referencing. |
| <code><a href="#@cdktn/provider-awscc.sagemakerModelPackage.SagemakerModelPackageValidationSpecificationValidationProfilesList.Initializer.parameter.wrapsSet">wrapsSet</a></code> | <code>*bool</code> | whether the list is wrapping a set (will add tolist() to be able to access an item via an index). |

---

##### `terraformResource`<sup>Required</sup> <a name="terraformResource" id="@cdktn/provider-awscc.sagemakerModelPackage.SagemakerModelPackageValidationSpecificationValidationProfilesList.Initializer.parameter.terraformResource"></a>

- *Type:* github.com/open-constructs/cdk-terrain-go/cdktn.IInterpolatingParent

The parent resource.

---

##### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-awscc.sagemakerModelPackage.SagemakerModelPackageValidationSpecificationValidationProfilesList.Initializer.parameter.terraformAttribute"></a>

- *Type:* *string

The attribute on the parent resource this class is referencing.

---

##### `wrapsSet`<sup>Required</sup> <a name="wrapsSet" id="@cdktn/provider-awscc.sagemakerModelPackage.SagemakerModelPackageValidationSpecificationValidationProfilesList.Initializer.parameter.wrapsSet"></a>

- *Type:* *bool

whether the list is wrapping a set (will add tolist() to be able to access an item via an index).

---

#### Methods <a name="Methods" id="Methods"></a>

| **Name** | **Description** |
| --- | --- |
| <code><a href="#@cdktn/provider-awscc.sagemakerModelPackage.SagemakerModelPackageValidationSpecificationValidationProfilesList.allWithMapKey">AllWithMapKey</a></code> | Creating an iterator for this complex list. |
| <code><a href="#@cdktn/provider-awscc.sagemakerModelPackage.SagemakerModelPackageValidationSpecificationValidationProfilesList.computeFqn">ComputeFqn</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.sagemakerModelPackage.SagemakerModelPackageValidationSpecificationValidationProfilesList.resolve">Resolve</a></code> | Produce the Token's value at resolution time. |
| <code><a href="#@cdktn/provider-awscc.sagemakerModelPackage.SagemakerModelPackageValidationSpecificationValidationProfilesList.toString">ToString</a></code> | Return a string representation of this resolvable object. |
| <code><a href="#@cdktn/provider-awscc.sagemakerModelPackage.SagemakerModelPackageValidationSpecificationValidationProfilesList.get">Get</a></code> | *No description.* |

---

##### `AllWithMapKey` <a name="AllWithMapKey" id="@cdktn/provider-awscc.sagemakerModelPackage.SagemakerModelPackageValidationSpecificationValidationProfilesList.allWithMapKey"></a>

```go
func AllWithMapKey(mapKeyAttributeName *string) DynamicListTerraformIterator
```

Creating an iterator for this complex list.

The list will be converted into a map with the mapKeyAttributeName as the key.

###### `mapKeyAttributeName`<sup>Required</sup> <a name="mapKeyAttributeName" id="@cdktn/provider-awscc.sagemakerModelPackage.SagemakerModelPackageValidationSpecificationValidationProfilesList.allWithMapKey.parameter.mapKeyAttributeName"></a>

- *Type:* *string

---

##### `ComputeFqn` <a name="ComputeFqn" id="@cdktn/provider-awscc.sagemakerModelPackage.SagemakerModelPackageValidationSpecificationValidationProfilesList.computeFqn"></a>

```go
func ComputeFqn() *string
```

##### `Resolve` <a name="Resolve" id="@cdktn/provider-awscc.sagemakerModelPackage.SagemakerModelPackageValidationSpecificationValidationProfilesList.resolve"></a>

```go
func Resolve(_context IResolveContext) interface{}
```

Produce the Token's value at resolution time.

###### `_context`<sup>Required</sup> <a name="_context" id="@cdktn/provider-awscc.sagemakerModelPackage.SagemakerModelPackageValidationSpecificationValidationProfilesList.resolve.parameter._context"></a>

- *Type:* github.com/open-constructs/cdk-terrain-go/cdktn.IResolveContext

---

##### `ToString` <a name="ToString" id="@cdktn/provider-awscc.sagemakerModelPackage.SagemakerModelPackageValidationSpecificationValidationProfilesList.toString"></a>

```go
func ToString() *string
```

Return a string representation of this resolvable object.

Returns a reversible string representation.

##### `Get` <a name="Get" id="@cdktn/provider-awscc.sagemakerModelPackage.SagemakerModelPackageValidationSpecificationValidationProfilesList.get"></a>

```go
func Get(index *f64) SagemakerModelPackageValidationSpecificationValidationProfilesOutputReference
```

###### `index`<sup>Required</sup> <a name="index" id="@cdktn/provider-awscc.sagemakerModelPackage.SagemakerModelPackageValidationSpecificationValidationProfilesList.get.parameter.index"></a>

- *Type:* *f64

the index of the item to return.

---


#### Properties <a name="Properties" id="Properties"></a>

| **Name** | **Type** | **Description** |
| --- | --- | --- |
| <code><a href="#@cdktn/provider-awscc.sagemakerModelPackage.SagemakerModelPackageValidationSpecificationValidationProfilesList.property.creationStack">CreationStack</a></code> | <code>*[]*string</code> | The creation stack of this resolvable which will be appended to errors thrown during resolution. |
| <code><a href="#@cdktn/provider-awscc.sagemakerModelPackage.SagemakerModelPackageValidationSpecificationValidationProfilesList.property.fqn">Fqn</a></code> | <code>*string</code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.sagemakerModelPackage.SagemakerModelPackageValidationSpecificationValidationProfilesList.property.internalValue">InternalValue</a></code> | <code>interface{}</code> | *No description.* |

---

##### `CreationStack`<sup>Required</sup> <a name="CreationStack" id="@cdktn/provider-awscc.sagemakerModelPackage.SagemakerModelPackageValidationSpecificationValidationProfilesList.property.creationStack"></a>

```go
func CreationStack() *[]*string
```

- *Type:* *[]*string

The creation stack of this resolvable which will be appended to errors thrown during resolution.

If this returns an empty array the stack will not be attached.

---

##### `Fqn`<sup>Required</sup> <a name="Fqn" id="@cdktn/provider-awscc.sagemakerModelPackage.SagemakerModelPackageValidationSpecificationValidationProfilesList.property.fqn"></a>

```go
func Fqn() *string
```

- *Type:* *string

---

##### `InternalValue`<sup>Optional</sup> <a name="InternalValue" id="@cdktn/provider-awscc.sagemakerModelPackage.SagemakerModelPackageValidationSpecificationValidationProfilesList.property.internalValue"></a>

```go
func InternalValue() interface{}
```

- *Type:* interface{}

---


### SagemakerModelPackageValidationSpecificationValidationProfilesOutputReference <a name="SagemakerModelPackageValidationSpecificationValidationProfilesOutputReference" id="@cdktn/provider-awscc.sagemakerModelPackage.SagemakerModelPackageValidationSpecificationValidationProfilesOutputReference"></a>

#### Initializers <a name="Initializers" id="@cdktn/provider-awscc.sagemakerModelPackage.SagemakerModelPackageValidationSpecificationValidationProfilesOutputReference.Initializer"></a>

```go
import "github.com/cdktn-io/cdktn-provider-awscc-go/sagemaker/v3/sagemakermodelpackage"

sagemakermodelpackage.NewSagemakerModelPackageValidationSpecificationValidationProfilesOutputReference(terraformResource IInterpolatingParent, terraformAttribute *string, complexObjectIndex *f64, complexObjectIsFromSet *bool) SagemakerModelPackageValidationSpecificationValidationProfilesOutputReference
```

| **Name** | **Type** | **Description** |
| --- | --- | --- |
| <code><a href="#@cdktn/provider-awscc.sagemakerModelPackage.SagemakerModelPackageValidationSpecificationValidationProfilesOutputReference.Initializer.parameter.terraformResource">terraformResource</a></code> | <code>github.com/open-constructs/cdk-terrain-go/cdktn.IInterpolatingParent</code> | The parent resource. |
| <code><a href="#@cdktn/provider-awscc.sagemakerModelPackage.SagemakerModelPackageValidationSpecificationValidationProfilesOutputReference.Initializer.parameter.terraformAttribute">terraformAttribute</a></code> | <code>*string</code> | The attribute on the parent resource this class is referencing. |
| <code><a href="#@cdktn/provider-awscc.sagemakerModelPackage.SagemakerModelPackageValidationSpecificationValidationProfilesOutputReference.Initializer.parameter.complexObjectIndex">complexObjectIndex</a></code> | <code>*f64</code> | the index of this item in the list. |
| <code><a href="#@cdktn/provider-awscc.sagemakerModelPackage.SagemakerModelPackageValidationSpecificationValidationProfilesOutputReference.Initializer.parameter.complexObjectIsFromSet">complexObjectIsFromSet</a></code> | <code>*bool</code> | whether the list is wrapping a set (will add tolist() to be able to access an item via an index). |

---

##### `terraformResource`<sup>Required</sup> <a name="terraformResource" id="@cdktn/provider-awscc.sagemakerModelPackage.SagemakerModelPackageValidationSpecificationValidationProfilesOutputReference.Initializer.parameter.terraformResource"></a>

- *Type:* github.com/open-constructs/cdk-terrain-go/cdktn.IInterpolatingParent

The parent resource.

---

##### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-awscc.sagemakerModelPackage.SagemakerModelPackageValidationSpecificationValidationProfilesOutputReference.Initializer.parameter.terraformAttribute"></a>

- *Type:* *string

The attribute on the parent resource this class is referencing.

---

##### `complexObjectIndex`<sup>Required</sup> <a name="complexObjectIndex" id="@cdktn/provider-awscc.sagemakerModelPackage.SagemakerModelPackageValidationSpecificationValidationProfilesOutputReference.Initializer.parameter.complexObjectIndex"></a>

- *Type:* *f64

the index of this item in the list.

---

##### `complexObjectIsFromSet`<sup>Required</sup> <a name="complexObjectIsFromSet" id="@cdktn/provider-awscc.sagemakerModelPackage.SagemakerModelPackageValidationSpecificationValidationProfilesOutputReference.Initializer.parameter.complexObjectIsFromSet"></a>

- *Type:* *bool

whether the list is wrapping a set (will add tolist() to be able to access an item via an index).

---

#### Methods <a name="Methods" id="Methods"></a>

| **Name** | **Description** |
| --- | --- |
| <code><a href="#@cdktn/provider-awscc.sagemakerModelPackage.SagemakerModelPackageValidationSpecificationValidationProfilesOutputReference.computeFqn">ComputeFqn</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.sagemakerModelPackage.SagemakerModelPackageValidationSpecificationValidationProfilesOutputReference.getAnyMapAttribute">GetAnyMapAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.sagemakerModelPackage.SagemakerModelPackageValidationSpecificationValidationProfilesOutputReference.getBooleanAttribute">GetBooleanAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.sagemakerModelPackage.SagemakerModelPackageValidationSpecificationValidationProfilesOutputReference.getBooleanMapAttribute">GetBooleanMapAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.sagemakerModelPackage.SagemakerModelPackageValidationSpecificationValidationProfilesOutputReference.getListAttribute">GetListAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.sagemakerModelPackage.SagemakerModelPackageValidationSpecificationValidationProfilesOutputReference.getNumberAttribute">GetNumberAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.sagemakerModelPackage.SagemakerModelPackageValidationSpecificationValidationProfilesOutputReference.getNumberListAttribute">GetNumberListAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.sagemakerModelPackage.SagemakerModelPackageValidationSpecificationValidationProfilesOutputReference.getNumberMapAttribute">GetNumberMapAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.sagemakerModelPackage.SagemakerModelPackageValidationSpecificationValidationProfilesOutputReference.getStringAttribute">GetStringAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.sagemakerModelPackage.SagemakerModelPackageValidationSpecificationValidationProfilesOutputReference.getStringMapAttribute">GetStringMapAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.sagemakerModelPackage.SagemakerModelPackageValidationSpecificationValidationProfilesOutputReference.interpolationForAttribute">InterpolationForAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.sagemakerModelPackage.SagemakerModelPackageValidationSpecificationValidationProfilesOutputReference.resolve">Resolve</a></code> | Produce the Token's value at resolution time. |
| <code><a href="#@cdktn/provider-awscc.sagemakerModelPackage.SagemakerModelPackageValidationSpecificationValidationProfilesOutputReference.toString">ToString</a></code> | Return a string representation of this resolvable object. |
| <code><a href="#@cdktn/provider-awscc.sagemakerModelPackage.SagemakerModelPackageValidationSpecificationValidationProfilesOutputReference.putTransformJobDefinition">PutTransformJobDefinition</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.sagemakerModelPackage.SagemakerModelPackageValidationSpecificationValidationProfilesOutputReference.resetProfileName">ResetProfileName</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.sagemakerModelPackage.SagemakerModelPackageValidationSpecificationValidationProfilesOutputReference.resetTransformJobDefinition">ResetTransformJobDefinition</a></code> | *No description.* |

---

##### `ComputeFqn` <a name="ComputeFqn" id="@cdktn/provider-awscc.sagemakerModelPackage.SagemakerModelPackageValidationSpecificationValidationProfilesOutputReference.computeFqn"></a>

```go
func ComputeFqn() *string
```

##### `GetAnyMapAttribute` <a name="GetAnyMapAttribute" id="@cdktn/provider-awscc.sagemakerModelPackage.SagemakerModelPackageValidationSpecificationValidationProfilesOutputReference.getAnyMapAttribute"></a>

```go
func GetAnyMapAttribute(terraformAttribute *string) *map[string]interface{}
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-awscc.sagemakerModelPackage.SagemakerModelPackageValidationSpecificationValidationProfilesOutputReference.getAnyMapAttribute.parameter.terraformAttribute"></a>

- *Type:* *string

---

##### `GetBooleanAttribute` <a name="GetBooleanAttribute" id="@cdktn/provider-awscc.sagemakerModelPackage.SagemakerModelPackageValidationSpecificationValidationProfilesOutputReference.getBooleanAttribute"></a>

```go
func GetBooleanAttribute(terraformAttribute *string) IResolvable
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-awscc.sagemakerModelPackage.SagemakerModelPackageValidationSpecificationValidationProfilesOutputReference.getBooleanAttribute.parameter.terraformAttribute"></a>

- *Type:* *string

---

##### `GetBooleanMapAttribute` <a name="GetBooleanMapAttribute" id="@cdktn/provider-awscc.sagemakerModelPackage.SagemakerModelPackageValidationSpecificationValidationProfilesOutputReference.getBooleanMapAttribute"></a>

```go
func GetBooleanMapAttribute(terraformAttribute *string) *map[string]*bool
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-awscc.sagemakerModelPackage.SagemakerModelPackageValidationSpecificationValidationProfilesOutputReference.getBooleanMapAttribute.parameter.terraformAttribute"></a>

- *Type:* *string

---

##### `GetListAttribute` <a name="GetListAttribute" id="@cdktn/provider-awscc.sagemakerModelPackage.SagemakerModelPackageValidationSpecificationValidationProfilesOutputReference.getListAttribute"></a>

```go
func GetListAttribute(terraformAttribute *string) *[]*string
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-awscc.sagemakerModelPackage.SagemakerModelPackageValidationSpecificationValidationProfilesOutputReference.getListAttribute.parameter.terraformAttribute"></a>

- *Type:* *string

---

##### `GetNumberAttribute` <a name="GetNumberAttribute" id="@cdktn/provider-awscc.sagemakerModelPackage.SagemakerModelPackageValidationSpecificationValidationProfilesOutputReference.getNumberAttribute"></a>

```go
func GetNumberAttribute(terraformAttribute *string) *f64
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-awscc.sagemakerModelPackage.SagemakerModelPackageValidationSpecificationValidationProfilesOutputReference.getNumberAttribute.parameter.terraformAttribute"></a>

- *Type:* *string

---

##### `GetNumberListAttribute` <a name="GetNumberListAttribute" id="@cdktn/provider-awscc.sagemakerModelPackage.SagemakerModelPackageValidationSpecificationValidationProfilesOutputReference.getNumberListAttribute"></a>

```go
func GetNumberListAttribute(terraformAttribute *string) *[]*f64
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-awscc.sagemakerModelPackage.SagemakerModelPackageValidationSpecificationValidationProfilesOutputReference.getNumberListAttribute.parameter.terraformAttribute"></a>

- *Type:* *string

---

##### `GetNumberMapAttribute` <a name="GetNumberMapAttribute" id="@cdktn/provider-awscc.sagemakerModelPackage.SagemakerModelPackageValidationSpecificationValidationProfilesOutputReference.getNumberMapAttribute"></a>

```go
func GetNumberMapAttribute(terraformAttribute *string) *map[string]*f64
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-awscc.sagemakerModelPackage.SagemakerModelPackageValidationSpecificationValidationProfilesOutputReference.getNumberMapAttribute.parameter.terraformAttribute"></a>

- *Type:* *string

---

##### `GetStringAttribute` <a name="GetStringAttribute" id="@cdktn/provider-awscc.sagemakerModelPackage.SagemakerModelPackageValidationSpecificationValidationProfilesOutputReference.getStringAttribute"></a>

```go
func GetStringAttribute(terraformAttribute *string) *string
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-awscc.sagemakerModelPackage.SagemakerModelPackageValidationSpecificationValidationProfilesOutputReference.getStringAttribute.parameter.terraformAttribute"></a>

- *Type:* *string

---

##### `GetStringMapAttribute` <a name="GetStringMapAttribute" id="@cdktn/provider-awscc.sagemakerModelPackage.SagemakerModelPackageValidationSpecificationValidationProfilesOutputReference.getStringMapAttribute"></a>

```go
func GetStringMapAttribute(terraformAttribute *string) *map[string]*string
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-awscc.sagemakerModelPackage.SagemakerModelPackageValidationSpecificationValidationProfilesOutputReference.getStringMapAttribute.parameter.terraformAttribute"></a>

- *Type:* *string

---

##### `InterpolationForAttribute` <a name="InterpolationForAttribute" id="@cdktn/provider-awscc.sagemakerModelPackage.SagemakerModelPackageValidationSpecificationValidationProfilesOutputReference.interpolationForAttribute"></a>

```go
func InterpolationForAttribute(property *string) IResolvable
```

###### `property`<sup>Required</sup> <a name="property" id="@cdktn/provider-awscc.sagemakerModelPackage.SagemakerModelPackageValidationSpecificationValidationProfilesOutputReference.interpolationForAttribute.parameter.property"></a>

- *Type:* *string

---

##### `Resolve` <a name="Resolve" id="@cdktn/provider-awscc.sagemakerModelPackage.SagemakerModelPackageValidationSpecificationValidationProfilesOutputReference.resolve"></a>

```go
func Resolve(_context IResolveContext) interface{}
```

Produce the Token's value at resolution time.

###### `_context`<sup>Required</sup> <a name="_context" id="@cdktn/provider-awscc.sagemakerModelPackage.SagemakerModelPackageValidationSpecificationValidationProfilesOutputReference.resolve.parameter._context"></a>

- *Type:* github.com/open-constructs/cdk-terrain-go/cdktn.IResolveContext

---

##### `ToString` <a name="ToString" id="@cdktn/provider-awscc.sagemakerModelPackage.SagemakerModelPackageValidationSpecificationValidationProfilesOutputReference.toString"></a>

```go
func ToString() *string
```

Return a string representation of this resolvable object.

Returns a reversible string representation.

##### `PutTransformJobDefinition` <a name="PutTransformJobDefinition" id="@cdktn/provider-awscc.sagemakerModelPackage.SagemakerModelPackageValidationSpecificationValidationProfilesOutputReference.putTransformJobDefinition"></a>

```go
func PutTransformJobDefinition(value SagemakerModelPackageValidationSpecificationValidationProfilesTransformJobDefinition)
```

###### `value`<sup>Required</sup> <a name="value" id="@cdktn/provider-awscc.sagemakerModelPackage.SagemakerModelPackageValidationSpecificationValidationProfilesOutputReference.putTransformJobDefinition.parameter.value"></a>

- *Type:* <a href="#@cdktn/provider-awscc.sagemakerModelPackage.SagemakerModelPackageValidationSpecificationValidationProfilesTransformJobDefinition">SagemakerModelPackageValidationSpecificationValidationProfilesTransformJobDefinition</a>

---

##### `ResetProfileName` <a name="ResetProfileName" id="@cdktn/provider-awscc.sagemakerModelPackage.SagemakerModelPackageValidationSpecificationValidationProfilesOutputReference.resetProfileName"></a>

```go
func ResetProfileName()
```

##### `ResetTransformJobDefinition` <a name="ResetTransformJobDefinition" id="@cdktn/provider-awscc.sagemakerModelPackage.SagemakerModelPackageValidationSpecificationValidationProfilesOutputReference.resetTransformJobDefinition"></a>

```go
func ResetTransformJobDefinition()
```


#### Properties <a name="Properties" id="Properties"></a>

| **Name** | **Type** | **Description** |
| --- | --- | --- |
| <code><a href="#@cdktn/provider-awscc.sagemakerModelPackage.SagemakerModelPackageValidationSpecificationValidationProfilesOutputReference.property.creationStack">CreationStack</a></code> | <code>*[]*string</code> | The creation stack of this resolvable which will be appended to errors thrown during resolution. |
| <code><a href="#@cdktn/provider-awscc.sagemakerModelPackage.SagemakerModelPackageValidationSpecificationValidationProfilesOutputReference.property.fqn">Fqn</a></code> | <code>*string</code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.sagemakerModelPackage.SagemakerModelPackageValidationSpecificationValidationProfilesOutputReference.property.transformJobDefinition">TransformJobDefinition</a></code> | <code><a href="#@cdktn/provider-awscc.sagemakerModelPackage.SagemakerModelPackageValidationSpecificationValidationProfilesTransformJobDefinitionOutputReference">SagemakerModelPackageValidationSpecificationValidationProfilesTransformJobDefinitionOutputReference</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.sagemakerModelPackage.SagemakerModelPackageValidationSpecificationValidationProfilesOutputReference.property.profileNameInput">ProfileNameInput</a></code> | <code>*string</code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.sagemakerModelPackage.SagemakerModelPackageValidationSpecificationValidationProfilesOutputReference.property.transformJobDefinitionInput">TransformJobDefinitionInput</a></code> | <code>interface{}</code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.sagemakerModelPackage.SagemakerModelPackageValidationSpecificationValidationProfilesOutputReference.property.profileName">ProfileName</a></code> | <code>*string</code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.sagemakerModelPackage.SagemakerModelPackageValidationSpecificationValidationProfilesOutputReference.property.internalValue">InternalValue</a></code> | <code>interface{}</code> | *No description.* |

---

##### `CreationStack`<sup>Required</sup> <a name="CreationStack" id="@cdktn/provider-awscc.sagemakerModelPackage.SagemakerModelPackageValidationSpecificationValidationProfilesOutputReference.property.creationStack"></a>

```go
func CreationStack() *[]*string
```

- *Type:* *[]*string

The creation stack of this resolvable which will be appended to errors thrown during resolution.

If this returns an empty array the stack will not be attached.

---

##### `Fqn`<sup>Required</sup> <a name="Fqn" id="@cdktn/provider-awscc.sagemakerModelPackage.SagemakerModelPackageValidationSpecificationValidationProfilesOutputReference.property.fqn"></a>

```go
func Fqn() *string
```

- *Type:* *string

---

##### `TransformJobDefinition`<sup>Required</sup> <a name="TransformJobDefinition" id="@cdktn/provider-awscc.sagemakerModelPackage.SagemakerModelPackageValidationSpecificationValidationProfilesOutputReference.property.transformJobDefinition"></a>

```go
func TransformJobDefinition() SagemakerModelPackageValidationSpecificationValidationProfilesTransformJobDefinitionOutputReference
```

- *Type:* <a href="#@cdktn/provider-awscc.sagemakerModelPackage.SagemakerModelPackageValidationSpecificationValidationProfilesTransformJobDefinitionOutputReference">SagemakerModelPackageValidationSpecificationValidationProfilesTransformJobDefinitionOutputReference</a>

---

##### `ProfileNameInput`<sup>Optional</sup> <a name="ProfileNameInput" id="@cdktn/provider-awscc.sagemakerModelPackage.SagemakerModelPackageValidationSpecificationValidationProfilesOutputReference.property.profileNameInput"></a>

```go
func ProfileNameInput() *string
```

- *Type:* *string

---

##### `TransformJobDefinitionInput`<sup>Optional</sup> <a name="TransformJobDefinitionInput" id="@cdktn/provider-awscc.sagemakerModelPackage.SagemakerModelPackageValidationSpecificationValidationProfilesOutputReference.property.transformJobDefinitionInput"></a>

```go
func TransformJobDefinitionInput() interface{}
```

- *Type:* interface{}

---

##### `ProfileName`<sup>Required</sup> <a name="ProfileName" id="@cdktn/provider-awscc.sagemakerModelPackage.SagemakerModelPackageValidationSpecificationValidationProfilesOutputReference.property.profileName"></a>

```go
func ProfileName() *string
```

- *Type:* *string

---

##### `InternalValue`<sup>Optional</sup> <a name="InternalValue" id="@cdktn/provider-awscc.sagemakerModelPackage.SagemakerModelPackageValidationSpecificationValidationProfilesOutputReference.property.internalValue"></a>

```go
func InternalValue() interface{}
```

- *Type:* interface{}

---


### SagemakerModelPackageValidationSpecificationValidationProfilesTransformJobDefinitionOutputReference <a name="SagemakerModelPackageValidationSpecificationValidationProfilesTransformJobDefinitionOutputReference" id="@cdktn/provider-awscc.sagemakerModelPackage.SagemakerModelPackageValidationSpecificationValidationProfilesTransformJobDefinitionOutputReference"></a>

#### Initializers <a name="Initializers" id="@cdktn/provider-awscc.sagemakerModelPackage.SagemakerModelPackageValidationSpecificationValidationProfilesTransformJobDefinitionOutputReference.Initializer"></a>

```go
import "github.com/cdktn-io/cdktn-provider-awscc-go/sagemaker/v3/sagemakermodelpackage"

sagemakermodelpackage.NewSagemakerModelPackageValidationSpecificationValidationProfilesTransformJobDefinitionOutputReference(terraformResource IInterpolatingParent, terraformAttribute *string) SagemakerModelPackageValidationSpecificationValidationProfilesTransformJobDefinitionOutputReference
```

| **Name** | **Type** | **Description** |
| --- | --- | --- |
| <code><a href="#@cdktn/provider-awscc.sagemakerModelPackage.SagemakerModelPackageValidationSpecificationValidationProfilesTransformJobDefinitionOutputReference.Initializer.parameter.terraformResource">terraformResource</a></code> | <code>github.com/open-constructs/cdk-terrain-go/cdktn.IInterpolatingParent</code> | The parent resource. |
| <code><a href="#@cdktn/provider-awscc.sagemakerModelPackage.SagemakerModelPackageValidationSpecificationValidationProfilesTransformJobDefinitionOutputReference.Initializer.parameter.terraformAttribute">terraformAttribute</a></code> | <code>*string</code> | The attribute on the parent resource this class is referencing. |

---

##### `terraformResource`<sup>Required</sup> <a name="terraformResource" id="@cdktn/provider-awscc.sagemakerModelPackage.SagemakerModelPackageValidationSpecificationValidationProfilesTransformJobDefinitionOutputReference.Initializer.parameter.terraformResource"></a>

- *Type:* github.com/open-constructs/cdk-terrain-go/cdktn.IInterpolatingParent

The parent resource.

---

##### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-awscc.sagemakerModelPackage.SagemakerModelPackageValidationSpecificationValidationProfilesTransformJobDefinitionOutputReference.Initializer.parameter.terraformAttribute"></a>

- *Type:* *string

The attribute on the parent resource this class is referencing.

---

#### Methods <a name="Methods" id="Methods"></a>

| **Name** | **Description** |
| --- | --- |
| <code><a href="#@cdktn/provider-awscc.sagemakerModelPackage.SagemakerModelPackageValidationSpecificationValidationProfilesTransformJobDefinitionOutputReference.computeFqn">ComputeFqn</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.sagemakerModelPackage.SagemakerModelPackageValidationSpecificationValidationProfilesTransformJobDefinitionOutputReference.getAnyMapAttribute">GetAnyMapAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.sagemakerModelPackage.SagemakerModelPackageValidationSpecificationValidationProfilesTransformJobDefinitionOutputReference.getBooleanAttribute">GetBooleanAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.sagemakerModelPackage.SagemakerModelPackageValidationSpecificationValidationProfilesTransformJobDefinitionOutputReference.getBooleanMapAttribute">GetBooleanMapAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.sagemakerModelPackage.SagemakerModelPackageValidationSpecificationValidationProfilesTransformJobDefinitionOutputReference.getListAttribute">GetListAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.sagemakerModelPackage.SagemakerModelPackageValidationSpecificationValidationProfilesTransformJobDefinitionOutputReference.getNumberAttribute">GetNumberAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.sagemakerModelPackage.SagemakerModelPackageValidationSpecificationValidationProfilesTransformJobDefinitionOutputReference.getNumberListAttribute">GetNumberListAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.sagemakerModelPackage.SagemakerModelPackageValidationSpecificationValidationProfilesTransformJobDefinitionOutputReference.getNumberMapAttribute">GetNumberMapAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.sagemakerModelPackage.SagemakerModelPackageValidationSpecificationValidationProfilesTransformJobDefinitionOutputReference.getStringAttribute">GetStringAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.sagemakerModelPackage.SagemakerModelPackageValidationSpecificationValidationProfilesTransformJobDefinitionOutputReference.getStringMapAttribute">GetStringMapAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.sagemakerModelPackage.SagemakerModelPackageValidationSpecificationValidationProfilesTransformJobDefinitionOutputReference.interpolationForAttribute">InterpolationForAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.sagemakerModelPackage.SagemakerModelPackageValidationSpecificationValidationProfilesTransformJobDefinitionOutputReference.resolve">Resolve</a></code> | Produce the Token's value at resolution time. |
| <code><a href="#@cdktn/provider-awscc.sagemakerModelPackage.SagemakerModelPackageValidationSpecificationValidationProfilesTransformJobDefinitionOutputReference.toString">ToString</a></code> | Return a string representation of this resolvable object. |
| <code><a href="#@cdktn/provider-awscc.sagemakerModelPackage.SagemakerModelPackageValidationSpecificationValidationProfilesTransformJobDefinitionOutputReference.putTransformInput">PutTransformInput</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.sagemakerModelPackage.SagemakerModelPackageValidationSpecificationValidationProfilesTransformJobDefinitionOutputReference.putTransformOutput">PutTransformOutput</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.sagemakerModelPackage.SagemakerModelPackageValidationSpecificationValidationProfilesTransformJobDefinitionOutputReference.putTransformResources">PutTransformResources</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.sagemakerModelPackage.SagemakerModelPackageValidationSpecificationValidationProfilesTransformJobDefinitionOutputReference.resetBatchStrategy">ResetBatchStrategy</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.sagemakerModelPackage.SagemakerModelPackageValidationSpecificationValidationProfilesTransformJobDefinitionOutputReference.resetEnvironment">ResetEnvironment</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.sagemakerModelPackage.SagemakerModelPackageValidationSpecificationValidationProfilesTransformJobDefinitionOutputReference.resetMaxConcurrentTransforms">ResetMaxConcurrentTransforms</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.sagemakerModelPackage.SagemakerModelPackageValidationSpecificationValidationProfilesTransformJobDefinitionOutputReference.resetMaxPayloadInMb">ResetMaxPayloadInMb</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.sagemakerModelPackage.SagemakerModelPackageValidationSpecificationValidationProfilesTransformJobDefinitionOutputReference.resetTransformInput">ResetTransformInput</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.sagemakerModelPackage.SagemakerModelPackageValidationSpecificationValidationProfilesTransformJobDefinitionOutputReference.resetTransformOutput">ResetTransformOutput</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.sagemakerModelPackage.SagemakerModelPackageValidationSpecificationValidationProfilesTransformJobDefinitionOutputReference.resetTransformResources">ResetTransformResources</a></code> | *No description.* |

---

##### `ComputeFqn` <a name="ComputeFqn" id="@cdktn/provider-awscc.sagemakerModelPackage.SagemakerModelPackageValidationSpecificationValidationProfilesTransformJobDefinitionOutputReference.computeFqn"></a>

```go
func ComputeFqn() *string
```

##### `GetAnyMapAttribute` <a name="GetAnyMapAttribute" id="@cdktn/provider-awscc.sagemakerModelPackage.SagemakerModelPackageValidationSpecificationValidationProfilesTransformJobDefinitionOutputReference.getAnyMapAttribute"></a>

```go
func GetAnyMapAttribute(terraformAttribute *string) *map[string]interface{}
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-awscc.sagemakerModelPackage.SagemakerModelPackageValidationSpecificationValidationProfilesTransformJobDefinitionOutputReference.getAnyMapAttribute.parameter.terraformAttribute"></a>

- *Type:* *string

---

##### `GetBooleanAttribute` <a name="GetBooleanAttribute" id="@cdktn/provider-awscc.sagemakerModelPackage.SagemakerModelPackageValidationSpecificationValidationProfilesTransformJobDefinitionOutputReference.getBooleanAttribute"></a>

```go
func GetBooleanAttribute(terraformAttribute *string) IResolvable
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-awscc.sagemakerModelPackage.SagemakerModelPackageValidationSpecificationValidationProfilesTransformJobDefinitionOutputReference.getBooleanAttribute.parameter.terraformAttribute"></a>

- *Type:* *string

---

##### `GetBooleanMapAttribute` <a name="GetBooleanMapAttribute" id="@cdktn/provider-awscc.sagemakerModelPackage.SagemakerModelPackageValidationSpecificationValidationProfilesTransformJobDefinitionOutputReference.getBooleanMapAttribute"></a>

```go
func GetBooleanMapAttribute(terraformAttribute *string) *map[string]*bool
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-awscc.sagemakerModelPackage.SagemakerModelPackageValidationSpecificationValidationProfilesTransformJobDefinitionOutputReference.getBooleanMapAttribute.parameter.terraformAttribute"></a>

- *Type:* *string

---

##### `GetListAttribute` <a name="GetListAttribute" id="@cdktn/provider-awscc.sagemakerModelPackage.SagemakerModelPackageValidationSpecificationValidationProfilesTransformJobDefinitionOutputReference.getListAttribute"></a>

```go
func GetListAttribute(terraformAttribute *string) *[]*string
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-awscc.sagemakerModelPackage.SagemakerModelPackageValidationSpecificationValidationProfilesTransformJobDefinitionOutputReference.getListAttribute.parameter.terraformAttribute"></a>

- *Type:* *string

---

##### `GetNumberAttribute` <a name="GetNumberAttribute" id="@cdktn/provider-awscc.sagemakerModelPackage.SagemakerModelPackageValidationSpecificationValidationProfilesTransformJobDefinitionOutputReference.getNumberAttribute"></a>

```go
func GetNumberAttribute(terraformAttribute *string) *f64
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-awscc.sagemakerModelPackage.SagemakerModelPackageValidationSpecificationValidationProfilesTransformJobDefinitionOutputReference.getNumberAttribute.parameter.terraformAttribute"></a>

- *Type:* *string

---

##### `GetNumberListAttribute` <a name="GetNumberListAttribute" id="@cdktn/provider-awscc.sagemakerModelPackage.SagemakerModelPackageValidationSpecificationValidationProfilesTransformJobDefinitionOutputReference.getNumberListAttribute"></a>

```go
func GetNumberListAttribute(terraformAttribute *string) *[]*f64
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-awscc.sagemakerModelPackage.SagemakerModelPackageValidationSpecificationValidationProfilesTransformJobDefinitionOutputReference.getNumberListAttribute.parameter.terraformAttribute"></a>

- *Type:* *string

---

##### `GetNumberMapAttribute` <a name="GetNumberMapAttribute" id="@cdktn/provider-awscc.sagemakerModelPackage.SagemakerModelPackageValidationSpecificationValidationProfilesTransformJobDefinitionOutputReference.getNumberMapAttribute"></a>

```go
func GetNumberMapAttribute(terraformAttribute *string) *map[string]*f64
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-awscc.sagemakerModelPackage.SagemakerModelPackageValidationSpecificationValidationProfilesTransformJobDefinitionOutputReference.getNumberMapAttribute.parameter.terraformAttribute"></a>

- *Type:* *string

---

##### `GetStringAttribute` <a name="GetStringAttribute" id="@cdktn/provider-awscc.sagemakerModelPackage.SagemakerModelPackageValidationSpecificationValidationProfilesTransformJobDefinitionOutputReference.getStringAttribute"></a>

```go
func GetStringAttribute(terraformAttribute *string) *string
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-awscc.sagemakerModelPackage.SagemakerModelPackageValidationSpecificationValidationProfilesTransformJobDefinitionOutputReference.getStringAttribute.parameter.terraformAttribute"></a>

- *Type:* *string

---

##### `GetStringMapAttribute` <a name="GetStringMapAttribute" id="@cdktn/provider-awscc.sagemakerModelPackage.SagemakerModelPackageValidationSpecificationValidationProfilesTransformJobDefinitionOutputReference.getStringMapAttribute"></a>

```go
func GetStringMapAttribute(terraformAttribute *string) *map[string]*string
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-awscc.sagemakerModelPackage.SagemakerModelPackageValidationSpecificationValidationProfilesTransformJobDefinitionOutputReference.getStringMapAttribute.parameter.terraformAttribute"></a>

- *Type:* *string

---

##### `InterpolationForAttribute` <a name="InterpolationForAttribute" id="@cdktn/provider-awscc.sagemakerModelPackage.SagemakerModelPackageValidationSpecificationValidationProfilesTransformJobDefinitionOutputReference.interpolationForAttribute"></a>

```go
func InterpolationForAttribute(property *string) IResolvable
```

###### `property`<sup>Required</sup> <a name="property" id="@cdktn/provider-awscc.sagemakerModelPackage.SagemakerModelPackageValidationSpecificationValidationProfilesTransformJobDefinitionOutputReference.interpolationForAttribute.parameter.property"></a>

- *Type:* *string

---

##### `Resolve` <a name="Resolve" id="@cdktn/provider-awscc.sagemakerModelPackage.SagemakerModelPackageValidationSpecificationValidationProfilesTransformJobDefinitionOutputReference.resolve"></a>

```go
func Resolve(_context IResolveContext) interface{}
```

Produce the Token's value at resolution time.

###### `_context`<sup>Required</sup> <a name="_context" id="@cdktn/provider-awscc.sagemakerModelPackage.SagemakerModelPackageValidationSpecificationValidationProfilesTransformJobDefinitionOutputReference.resolve.parameter._context"></a>

- *Type:* github.com/open-constructs/cdk-terrain-go/cdktn.IResolveContext

---

##### `ToString` <a name="ToString" id="@cdktn/provider-awscc.sagemakerModelPackage.SagemakerModelPackageValidationSpecificationValidationProfilesTransformJobDefinitionOutputReference.toString"></a>

```go
func ToString() *string
```

Return a string representation of this resolvable object.

Returns a reversible string representation.

##### `PutTransformInput` <a name="PutTransformInput" id="@cdktn/provider-awscc.sagemakerModelPackage.SagemakerModelPackageValidationSpecificationValidationProfilesTransformJobDefinitionOutputReference.putTransformInput"></a>

```go
func PutTransformInput(value SagemakerModelPackageValidationSpecificationValidationProfilesTransformJobDefinitionTransformInput)
```

###### `value`<sup>Required</sup> <a name="value" id="@cdktn/provider-awscc.sagemakerModelPackage.SagemakerModelPackageValidationSpecificationValidationProfilesTransformJobDefinitionOutputReference.putTransformInput.parameter.value"></a>

- *Type:* <a href="#@cdktn/provider-awscc.sagemakerModelPackage.SagemakerModelPackageValidationSpecificationValidationProfilesTransformJobDefinitionTransformInput">SagemakerModelPackageValidationSpecificationValidationProfilesTransformJobDefinitionTransformInput</a>

---

##### `PutTransformOutput` <a name="PutTransformOutput" id="@cdktn/provider-awscc.sagemakerModelPackage.SagemakerModelPackageValidationSpecificationValidationProfilesTransformJobDefinitionOutputReference.putTransformOutput"></a>

```go
func PutTransformOutput(value SagemakerModelPackageValidationSpecificationValidationProfilesTransformJobDefinitionTransformOutput)
```

###### `value`<sup>Required</sup> <a name="value" id="@cdktn/provider-awscc.sagemakerModelPackage.SagemakerModelPackageValidationSpecificationValidationProfilesTransformJobDefinitionOutputReference.putTransformOutput.parameter.value"></a>

- *Type:* <a href="#@cdktn/provider-awscc.sagemakerModelPackage.SagemakerModelPackageValidationSpecificationValidationProfilesTransformJobDefinitionTransformOutput">SagemakerModelPackageValidationSpecificationValidationProfilesTransformJobDefinitionTransformOutput</a>

---

##### `PutTransformResources` <a name="PutTransformResources" id="@cdktn/provider-awscc.sagemakerModelPackage.SagemakerModelPackageValidationSpecificationValidationProfilesTransformJobDefinitionOutputReference.putTransformResources"></a>

```go
func PutTransformResources(value SagemakerModelPackageValidationSpecificationValidationProfilesTransformJobDefinitionTransformResources)
```

###### `value`<sup>Required</sup> <a name="value" id="@cdktn/provider-awscc.sagemakerModelPackage.SagemakerModelPackageValidationSpecificationValidationProfilesTransformJobDefinitionOutputReference.putTransformResources.parameter.value"></a>

- *Type:* <a href="#@cdktn/provider-awscc.sagemakerModelPackage.SagemakerModelPackageValidationSpecificationValidationProfilesTransformJobDefinitionTransformResources">SagemakerModelPackageValidationSpecificationValidationProfilesTransformJobDefinitionTransformResources</a>

---

##### `ResetBatchStrategy` <a name="ResetBatchStrategy" id="@cdktn/provider-awscc.sagemakerModelPackage.SagemakerModelPackageValidationSpecificationValidationProfilesTransformJobDefinitionOutputReference.resetBatchStrategy"></a>

```go
func ResetBatchStrategy()
```

##### `ResetEnvironment` <a name="ResetEnvironment" id="@cdktn/provider-awscc.sagemakerModelPackage.SagemakerModelPackageValidationSpecificationValidationProfilesTransformJobDefinitionOutputReference.resetEnvironment"></a>

```go
func ResetEnvironment()
```

##### `ResetMaxConcurrentTransforms` <a name="ResetMaxConcurrentTransforms" id="@cdktn/provider-awscc.sagemakerModelPackage.SagemakerModelPackageValidationSpecificationValidationProfilesTransformJobDefinitionOutputReference.resetMaxConcurrentTransforms"></a>

```go
func ResetMaxConcurrentTransforms()
```

##### `ResetMaxPayloadInMb` <a name="ResetMaxPayloadInMb" id="@cdktn/provider-awscc.sagemakerModelPackage.SagemakerModelPackageValidationSpecificationValidationProfilesTransformJobDefinitionOutputReference.resetMaxPayloadInMb"></a>

```go
func ResetMaxPayloadInMb()
```

##### `ResetTransformInput` <a name="ResetTransformInput" id="@cdktn/provider-awscc.sagemakerModelPackage.SagemakerModelPackageValidationSpecificationValidationProfilesTransformJobDefinitionOutputReference.resetTransformInput"></a>

```go
func ResetTransformInput()
```

##### `ResetTransformOutput` <a name="ResetTransformOutput" id="@cdktn/provider-awscc.sagemakerModelPackage.SagemakerModelPackageValidationSpecificationValidationProfilesTransformJobDefinitionOutputReference.resetTransformOutput"></a>

```go
func ResetTransformOutput()
```

##### `ResetTransformResources` <a name="ResetTransformResources" id="@cdktn/provider-awscc.sagemakerModelPackage.SagemakerModelPackageValidationSpecificationValidationProfilesTransformJobDefinitionOutputReference.resetTransformResources"></a>

```go
func ResetTransformResources()
```


#### Properties <a name="Properties" id="Properties"></a>

| **Name** | **Type** | **Description** |
| --- | --- | --- |
| <code><a href="#@cdktn/provider-awscc.sagemakerModelPackage.SagemakerModelPackageValidationSpecificationValidationProfilesTransformJobDefinitionOutputReference.property.creationStack">CreationStack</a></code> | <code>*[]*string</code> | The creation stack of this resolvable which will be appended to errors thrown during resolution. |
| <code><a href="#@cdktn/provider-awscc.sagemakerModelPackage.SagemakerModelPackageValidationSpecificationValidationProfilesTransformJobDefinitionOutputReference.property.fqn">Fqn</a></code> | <code>*string</code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.sagemakerModelPackage.SagemakerModelPackageValidationSpecificationValidationProfilesTransformJobDefinitionOutputReference.property.transformInput">TransformInput</a></code> | <code><a href="#@cdktn/provider-awscc.sagemakerModelPackage.SagemakerModelPackageValidationSpecificationValidationProfilesTransformJobDefinitionTransformInputOutputReference">SagemakerModelPackageValidationSpecificationValidationProfilesTransformJobDefinitionTransformInputOutputReference</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.sagemakerModelPackage.SagemakerModelPackageValidationSpecificationValidationProfilesTransformJobDefinitionOutputReference.property.transformOutput">TransformOutput</a></code> | <code><a href="#@cdktn/provider-awscc.sagemakerModelPackage.SagemakerModelPackageValidationSpecificationValidationProfilesTransformJobDefinitionTransformOutputOutputReference">SagemakerModelPackageValidationSpecificationValidationProfilesTransformJobDefinitionTransformOutputOutputReference</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.sagemakerModelPackage.SagemakerModelPackageValidationSpecificationValidationProfilesTransformJobDefinitionOutputReference.property.transformResources">TransformResources</a></code> | <code><a href="#@cdktn/provider-awscc.sagemakerModelPackage.SagemakerModelPackageValidationSpecificationValidationProfilesTransformJobDefinitionTransformResourcesOutputReference">SagemakerModelPackageValidationSpecificationValidationProfilesTransformJobDefinitionTransformResourcesOutputReference</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.sagemakerModelPackage.SagemakerModelPackageValidationSpecificationValidationProfilesTransformJobDefinitionOutputReference.property.batchStrategyInput">BatchStrategyInput</a></code> | <code>*string</code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.sagemakerModelPackage.SagemakerModelPackageValidationSpecificationValidationProfilesTransformJobDefinitionOutputReference.property.environmentInput">EnvironmentInput</a></code> | <code>*map[string]*string</code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.sagemakerModelPackage.SagemakerModelPackageValidationSpecificationValidationProfilesTransformJobDefinitionOutputReference.property.maxConcurrentTransformsInput">MaxConcurrentTransformsInput</a></code> | <code>*f64</code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.sagemakerModelPackage.SagemakerModelPackageValidationSpecificationValidationProfilesTransformJobDefinitionOutputReference.property.maxPayloadInMbInput">MaxPayloadInMbInput</a></code> | <code>*f64</code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.sagemakerModelPackage.SagemakerModelPackageValidationSpecificationValidationProfilesTransformJobDefinitionOutputReference.property.transformInputInput">TransformInputInput</a></code> | <code>interface{}</code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.sagemakerModelPackage.SagemakerModelPackageValidationSpecificationValidationProfilesTransformJobDefinitionOutputReference.property.transformOutputInput">TransformOutputInput</a></code> | <code>interface{}</code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.sagemakerModelPackage.SagemakerModelPackageValidationSpecificationValidationProfilesTransformJobDefinitionOutputReference.property.transformResourcesInput">TransformResourcesInput</a></code> | <code>interface{}</code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.sagemakerModelPackage.SagemakerModelPackageValidationSpecificationValidationProfilesTransformJobDefinitionOutputReference.property.batchStrategy">BatchStrategy</a></code> | <code>*string</code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.sagemakerModelPackage.SagemakerModelPackageValidationSpecificationValidationProfilesTransformJobDefinitionOutputReference.property.environment">Environment</a></code> | <code>*map[string]*string</code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.sagemakerModelPackage.SagemakerModelPackageValidationSpecificationValidationProfilesTransformJobDefinitionOutputReference.property.maxConcurrentTransforms">MaxConcurrentTransforms</a></code> | <code>*f64</code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.sagemakerModelPackage.SagemakerModelPackageValidationSpecificationValidationProfilesTransformJobDefinitionOutputReference.property.maxPayloadInMb">MaxPayloadInMb</a></code> | <code>*f64</code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.sagemakerModelPackage.SagemakerModelPackageValidationSpecificationValidationProfilesTransformJobDefinitionOutputReference.property.internalValue">InternalValue</a></code> | <code>interface{}</code> | *No description.* |

---

##### `CreationStack`<sup>Required</sup> <a name="CreationStack" id="@cdktn/provider-awscc.sagemakerModelPackage.SagemakerModelPackageValidationSpecificationValidationProfilesTransformJobDefinitionOutputReference.property.creationStack"></a>

```go
func CreationStack() *[]*string
```

- *Type:* *[]*string

The creation stack of this resolvable which will be appended to errors thrown during resolution.

If this returns an empty array the stack will not be attached.

---

##### `Fqn`<sup>Required</sup> <a name="Fqn" id="@cdktn/provider-awscc.sagemakerModelPackage.SagemakerModelPackageValidationSpecificationValidationProfilesTransformJobDefinitionOutputReference.property.fqn"></a>

```go
func Fqn() *string
```

- *Type:* *string

---

##### `TransformInput`<sup>Required</sup> <a name="TransformInput" id="@cdktn/provider-awscc.sagemakerModelPackage.SagemakerModelPackageValidationSpecificationValidationProfilesTransformJobDefinitionOutputReference.property.transformInput"></a>

```go
func TransformInput() SagemakerModelPackageValidationSpecificationValidationProfilesTransformJobDefinitionTransformInputOutputReference
```

- *Type:* <a href="#@cdktn/provider-awscc.sagemakerModelPackage.SagemakerModelPackageValidationSpecificationValidationProfilesTransformJobDefinitionTransformInputOutputReference">SagemakerModelPackageValidationSpecificationValidationProfilesTransformJobDefinitionTransformInputOutputReference</a>

---

##### `TransformOutput`<sup>Required</sup> <a name="TransformOutput" id="@cdktn/provider-awscc.sagemakerModelPackage.SagemakerModelPackageValidationSpecificationValidationProfilesTransformJobDefinitionOutputReference.property.transformOutput"></a>

```go
func TransformOutput() SagemakerModelPackageValidationSpecificationValidationProfilesTransformJobDefinitionTransformOutputOutputReference
```

- *Type:* <a href="#@cdktn/provider-awscc.sagemakerModelPackage.SagemakerModelPackageValidationSpecificationValidationProfilesTransformJobDefinitionTransformOutputOutputReference">SagemakerModelPackageValidationSpecificationValidationProfilesTransformJobDefinitionTransformOutputOutputReference</a>

---

##### `TransformResources`<sup>Required</sup> <a name="TransformResources" id="@cdktn/provider-awscc.sagemakerModelPackage.SagemakerModelPackageValidationSpecificationValidationProfilesTransformJobDefinitionOutputReference.property.transformResources"></a>

```go
func TransformResources() SagemakerModelPackageValidationSpecificationValidationProfilesTransformJobDefinitionTransformResourcesOutputReference
```

- *Type:* <a href="#@cdktn/provider-awscc.sagemakerModelPackage.SagemakerModelPackageValidationSpecificationValidationProfilesTransformJobDefinitionTransformResourcesOutputReference">SagemakerModelPackageValidationSpecificationValidationProfilesTransformJobDefinitionTransformResourcesOutputReference</a>

---

##### `BatchStrategyInput`<sup>Optional</sup> <a name="BatchStrategyInput" id="@cdktn/provider-awscc.sagemakerModelPackage.SagemakerModelPackageValidationSpecificationValidationProfilesTransformJobDefinitionOutputReference.property.batchStrategyInput"></a>

```go
func BatchStrategyInput() *string
```

- *Type:* *string

---

##### `EnvironmentInput`<sup>Optional</sup> <a name="EnvironmentInput" id="@cdktn/provider-awscc.sagemakerModelPackage.SagemakerModelPackageValidationSpecificationValidationProfilesTransformJobDefinitionOutputReference.property.environmentInput"></a>

```go
func EnvironmentInput() *map[string]*string
```

- *Type:* *map[string]*string

---

##### `MaxConcurrentTransformsInput`<sup>Optional</sup> <a name="MaxConcurrentTransformsInput" id="@cdktn/provider-awscc.sagemakerModelPackage.SagemakerModelPackageValidationSpecificationValidationProfilesTransformJobDefinitionOutputReference.property.maxConcurrentTransformsInput"></a>

```go
func MaxConcurrentTransformsInput() *f64
```

- *Type:* *f64

---

##### `MaxPayloadInMbInput`<sup>Optional</sup> <a name="MaxPayloadInMbInput" id="@cdktn/provider-awscc.sagemakerModelPackage.SagemakerModelPackageValidationSpecificationValidationProfilesTransformJobDefinitionOutputReference.property.maxPayloadInMbInput"></a>

```go
func MaxPayloadInMbInput() *f64
```

- *Type:* *f64

---

##### `TransformInputInput`<sup>Optional</sup> <a name="TransformInputInput" id="@cdktn/provider-awscc.sagemakerModelPackage.SagemakerModelPackageValidationSpecificationValidationProfilesTransformJobDefinitionOutputReference.property.transformInputInput"></a>

```go
func TransformInputInput() interface{}
```

- *Type:* interface{}

---

##### `TransformOutputInput`<sup>Optional</sup> <a name="TransformOutputInput" id="@cdktn/provider-awscc.sagemakerModelPackage.SagemakerModelPackageValidationSpecificationValidationProfilesTransformJobDefinitionOutputReference.property.transformOutputInput"></a>

```go
func TransformOutputInput() interface{}
```

- *Type:* interface{}

---

##### `TransformResourcesInput`<sup>Optional</sup> <a name="TransformResourcesInput" id="@cdktn/provider-awscc.sagemakerModelPackage.SagemakerModelPackageValidationSpecificationValidationProfilesTransformJobDefinitionOutputReference.property.transformResourcesInput"></a>

```go
func TransformResourcesInput() interface{}
```

- *Type:* interface{}

---

##### `BatchStrategy`<sup>Required</sup> <a name="BatchStrategy" id="@cdktn/provider-awscc.sagemakerModelPackage.SagemakerModelPackageValidationSpecificationValidationProfilesTransformJobDefinitionOutputReference.property.batchStrategy"></a>

```go
func BatchStrategy() *string
```

- *Type:* *string

---

##### `Environment`<sup>Required</sup> <a name="Environment" id="@cdktn/provider-awscc.sagemakerModelPackage.SagemakerModelPackageValidationSpecificationValidationProfilesTransformJobDefinitionOutputReference.property.environment"></a>

```go
func Environment() *map[string]*string
```

- *Type:* *map[string]*string

---

##### `MaxConcurrentTransforms`<sup>Required</sup> <a name="MaxConcurrentTransforms" id="@cdktn/provider-awscc.sagemakerModelPackage.SagemakerModelPackageValidationSpecificationValidationProfilesTransformJobDefinitionOutputReference.property.maxConcurrentTransforms"></a>

```go
func MaxConcurrentTransforms() *f64
```

- *Type:* *f64

---

##### `MaxPayloadInMb`<sup>Required</sup> <a name="MaxPayloadInMb" id="@cdktn/provider-awscc.sagemakerModelPackage.SagemakerModelPackageValidationSpecificationValidationProfilesTransformJobDefinitionOutputReference.property.maxPayloadInMb"></a>

```go
func MaxPayloadInMb() *f64
```

- *Type:* *f64

---

##### `InternalValue`<sup>Optional</sup> <a name="InternalValue" id="@cdktn/provider-awscc.sagemakerModelPackage.SagemakerModelPackageValidationSpecificationValidationProfilesTransformJobDefinitionOutputReference.property.internalValue"></a>

```go
func InternalValue() interface{}
```

- *Type:* interface{}

---


### SagemakerModelPackageValidationSpecificationValidationProfilesTransformJobDefinitionTransformInputDataSourceOutputReference <a name="SagemakerModelPackageValidationSpecificationValidationProfilesTransformJobDefinitionTransformInputDataSourceOutputReference" id="@cdktn/provider-awscc.sagemakerModelPackage.SagemakerModelPackageValidationSpecificationValidationProfilesTransformJobDefinitionTransformInputDataSourceOutputReference"></a>

#### Initializers <a name="Initializers" id="@cdktn/provider-awscc.sagemakerModelPackage.SagemakerModelPackageValidationSpecificationValidationProfilesTransformJobDefinitionTransformInputDataSourceOutputReference.Initializer"></a>

```go
import "github.com/cdktn-io/cdktn-provider-awscc-go/sagemaker/v3/sagemakermodelpackage"

sagemakermodelpackage.NewSagemakerModelPackageValidationSpecificationValidationProfilesTransformJobDefinitionTransformInputDataSourceOutputReference(terraformResource IInterpolatingParent, terraformAttribute *string) SagemakerModelPackageValidationSpecificationValidationProfilesTransformJobDefinitionTransformInputDataSourceOutputReference
```

| **Name** | **Type** | **Description** |
| --- | --- | --- |
| <code><a href="#@cdktn/provider-awscc.sagemakerModelPackage.SagemakerModelPackageValidationSpecificationValidationProfilesTransformJobDefinitionTransformInputDataSourceOutputReference.Initializer.parameter.terraformResource">terraformResource</a></code> | <code>github.com/open-constructs/cdk-terrain-go/cdktn.IInterpolatingParent</code> | The parent resource. |
| <code><a href="#@cdktn/provider-awscc.sagemakerModelPackage.SagemakerModelPackageValidationSpecificationValidationProfilesTransformJobDefinitionTransformInputDataSourceOutputReference.Initializer.parameter.terraformAttribute">terraformAttribute</a></code> | <code>*string</code> | The attribute on the parent resource this class is referencing. |

---

##### `terraformResource`<sup>Required</sup> <a name="terraformResource" id="@cdktn/provider-awscc.sagemakerModelPackage.SagemakerModelPackageValidationSpecificationValidationProfilesTransformJobDefinitionTransformInputDataSourceOutputReference.Initializer.parameter.terraformResource"></a>

- *Type:* github.com/open-constructs/cdk-terrain-go/cdktn.IInterpolatingParent

The parent resource.

---

##### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-awscc.sagemakerModelPackage.SagemakerModelPackageValidationSpecificationValidationProfilesTransformJobDefinitionTransformInputDataSourceOutputReference.Initializer.parameter.terraformAttribute"></a>

- *Type:* *string

The attribute on the parent resource this class is referencing.

---

#### Methods <a name="Methods" id="Methods"></a>

| **Name** | **Description** |
| --- | --- |
| <code><a href="#@cdktn/provider-awscc.sagemakerModelPackage.SagemakerModelPackageValidationSpecificationValidationProfilesTransformJobDefinitionTransformInputDataSourceOutputReference.computeFqn">ComputeFqn</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.sagemakerModelPackage.SagemakerModelPackageValidationSpecificationValidationProfilesTransformJobDefinitionTransformInputDataSourceOutputReference.getAnyMapAttribute">GetAnyMapAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.sagemakerModelPackage.SagemakerModelPackageValidationSpecificationValidationProfilesTransformJobDefinitionTransformInputDataSourceOutputReference.getBooleanAttribute">GetBooleanAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.sagemakerModelPackage.SagemakerModelPackageValidationSpecificationValidationProfilesTransformJobDefinitionTransformInputDataSourceOutputReference.getBooleanMapAttribute">GetBooleanMapAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.sagemakerModelPackage.SagemakerModelPackageValidationSpecificationValidationProfilesTransformJobDefinitionTransformInputDataSourceOutputReference.getListAttribute">GetListAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.sagemakerModelPackage.SagemakerModelPackageValidationSpecificationValidationProfilesTransformJobDefinitionTransformInputDataSourceOutputReference.getNumberAttribute">GetNumberAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.sagemakerModelPackage.SagemakerModelPackageValidationSpecificationValidationProfilesTransformJobDefinitionTransformInputDataSourceOutputReference.getNumberListAttribute">GetNumberListAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.sagemakerModelPackage.SagemakerModelPackageValidationSpecificationValidationProfilesTransformJobDefinitionTransformInputDataSourceOutputReference.getNumberMapAttribute">GetNumberMapAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.sagemakerModelPackage.SagemakerModelPackageValidationSpecificationValidationProfilesTransformJobDefinitionTransformInputDataSourceOutputReference.getStringAttribute">GetStringAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.sagemakerModelPackage.SagemakerModelPackageValidationSpecificationValidationProfilesTransformJobDefinitionTransformInputDataSourceOutputReference.getStringMapAttribute">GetStringMapAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.sagemakerModelPackage.SagemakerModelPackageValidationSpecificationValidationProfilesTransformJobDefinitionTransformInputDataSourceOutputReference.interpolationForAttribute">InterpolationForAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.sagemakerModelPackage.SagemakerModelPackageValidationSpecificationValidationProfilesTransformJobDefinitionTransformInputDataSourceOutputReference.resolve">Resolve</a></code> | Produce the Token's value at resolution time. |
| <code><a href="#@cdktn/provider-awscc.sagemakerModelPackage.SagemakerModelPackageValidationSpecificationValidationProfilesTransformJobDefinitionTransformInputDataSourceOutputReference.toString">ToString</a></code> | Return a string representation of this resolvable object. |
| <code><a href="#@cdktn/provider-awscc.sagemakerModelPackage.SagemakerModelPackageValidationSpecificationValidationProfilesTransformJobDefinitionTransformInputDataSourceOutputReference.putS3DataSource">PutS3DataSource</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.sagemakerModelPackage.SagemakerModelPackageValidationSpecificationValidationProfilesTransformJobDefinitionTransformInputDataSourceOutputReference.resetS3DataSource">ResetS3DataSource</a></code> | *No description.* |

---

##### `ComputeFqn` <a name="ComputeFqn" id="@cdktn/provider-awscc.sagemakerModelPackage.SagemakerModelPackageValidationSpecificationValidationProfilesTransformJobDefinitionTransformInputDataSourceOutputReference.computeFqn"></a>

```go
func ComputeFqn() *string
```

##### `GetAnyMapAttribute` <a name="GetAnyMapAttribute" id="@cdktn/provider-awscc.sagemakerModelPackage.SagemakerModelPackageValidationSpecificationValidationProfilesTransformJobDefinitionTransformInputDataSourceOutputReference.getAnyMapAttribute"></a>

```go
func GetAnyMapAttribute(terraformAttribute *string) *map[string]interface{}
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-awscc.sagemakerModelPackage.SagemakerModelPackageValidationSpecificationValidationProfilesTransformJobDefinitionTransformInputDataSourceOutputReference.getAnyMapAttribute.parameter.terraformAttribute"></a>

- *Type:* *string

---

##### `GetBooleanAttribute` <a name="GetBooleanAttribute" id="@cdktn/provider-awscc.sagemakerModelPackage.SagemakerModelPackageValidationSpecificationValidationProfilesTransformJobDefinitionTransformInputDataSourceOutputReference.getBooleanAttribute"></a>

```go
func GetBooleanAttribute(terraformAttribute *string) IResolvable
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-awscc.sagemakerModelPackage.SagemakerModelPackageValidationSpecificationValidationProfilesTransformJobDefinitionTransformInputDataSourceOutputReference.getBooleanAttribute.parameter.terraformAttribute"></a>

- *Type:* *string

---

##### `GetBooleanMapAttribute` <a name="GetBooleanMapAttribute" id="@cdktn/provider-awscc.sagemakerModelPackage.SagemakerModelPackageValidationSpecificationValidationProfilesTransformJobDefinitionTransformInputDataSourceOutputReference.getBooleanMapAttribute"></a>

```go
func GetBooleanMapAttribute(terraformAttribute *string) *map[string]*bool
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-awscc.sagemakerModelPackage.SagemakerModelPackageValidationSpecificationValidationProfilesTransformJobDefinitionTransformInputDataSourceOutputReference.getBooleanMapAttribute.parameter.terraformAttribute"></a>

- *Type:* *string

---

##### `GetListAttribute` <a name="GetListAttribute" id="@cdktn/provider-awscc.sagemakerModelPackage.SagemakerModelPackageValidationSpecificationValidationProfilesTransformJobDefinitionTransformInputDataSourceOutputReference.getListAttribute"></a>

```go
func GetListAttribute(terraformAttribute *string) *[]*string
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-awscc.sagemakerModelPackage.SagemakerModelPackageValidationSpecificationValidationProfilesTransformJobDefinitionTransformInputDataSourceOutputReference.getListAttribute.parameter.terraformAttribute"></a>

- *Type:* *string

---

##### `GetNumberAttribute` <a name="GetNumberAttribute" id="@cdktn/provider-awscc.sagemakerModelPackage.SagemakerModelPackageValidationSpecificationValidationProfilesTransformJobDefinitionTransformInputDataSourceOutputReference.getNumberAttribute"></a>

```go
func GetNumberAttribute(terraformAttribute *string) *f64
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-awscc.sagemakerModelPackage.SagemakerModelPackageValidationSpecificationValidationProfilesTransformJobDefinitionTransformInputDataSourceOutputReference.getNumberAttribute.parameter.terraformAttribute"></a>

- *Type:* *string

---

##### `GetNumberListAttribute` <a name="GetNumberListAttribute" id="@cdktn/provider-awscc.sagemakerModelPackage.SagemakerModelPackageValidationSpecificationValidationProfilesTransformJobDefinitionTransformInputDataSourceOutputReference.getNumberListAttribute"></a>

```go
func GetNumberListAttribute(terraformAttribute *string) *[]*f64
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-awscc.sagemakerModelPackage.SagemakerModelPackageValidationSpecificationValidationProfilesTransformJobDefinitionTransformInputDataSourceOutputReference.getNumberListAttribute.parameter.terraformAttribute"></a>

- *Type:* *string

---

##### `GetNumberMapAttribute` <a name="GetNumberMapAttribute" id="@cdktn/provider-awscc.sagemakerModelPackage.SagemakerModelPackageValidationSpecificationValidationProfilesTransformJobDefinitionTransformInputDataSourceOutputReference.getNumberMapAttribute"></a>

```go
func GetNumberMapAttribute(terraformAttribute *string) *map[string]*f64
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-awscc.sagemakerModelPackage.SagemakerModelPackageValidationSpecificationValidationProfilesTransformJobDefinitionTransformInputDataSourceOutputReference.getNumberMapAttribute.parameter.terraformAttribute"></a>

- *Type:* *string

---

##### `GetStringAttribute` <a name="GetStringAttribute" id="@cdktn/provider-awscc.sagemakerModelPackage.SagemakerModelPackageValidationSpecificationValidationProfilesTransformJobDefinitionTransformInputDataSourceOutputReference.getStringAttribute"></a>

```go
func GetStringAttribute(terraformAttribute *string) *string
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-awscc.sagemakerModelPackage.SagemakerModelPackageValidationSpecificationValidationProfilesTransformJobDefinitionTransformInputDataSourceOutputReference.getStringAttribute.parameter.terraformAttribute"></a>

- *Type:* *string

---

##### `GetStringMapAttribute` <a name="GetStringMapAttribute" id="@cdktn/provider-awscc.sagemakerModelPackage.SagemakerModelPackageValidationSpecificationValidationProfilesTransformJobDefinitionTransformInputDataSourceOutputReference.getStringMapAttribute"></a>

```go
func GetStringMapAttribute(terraformAttribute *string) *map[string]*string
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-awscc.sagemakerModelPackage.SagemakerModelPackageValidationSpecificationValidationProfilesTransformJobDefinitionTransformInputDataSourceOutputReference.getStringMapAttribute.parameter.terraformAttribute"></a>

- *Type:* *string

---

##### `InterpolationForAttribute` <a name="InterpolationForAttribute" id="@cdktn/provider-awscc.sagemakerModelPackage.SagemakerModelPackageValidationSpecificationValidationProfilesTransformJobDefinitionTransformInputDataSourceOutputReference.interpolationForAttribute"></a>

```go
func InterpolationForAttribute(property *string) IResolvable
```

###### `property`<sup>Required</sup> <a name="property" id="@cdktn/provider-awscc.sagemakerModelPackage.SagemakerModelPackageValidationSpecificationValidationProfilesTransformJobDefinitionTransformInputDataSourceOutputReference.interpolationForAttribute.parameter.property"></a>

- *Type:* *string

---

##### `Resolve` <a name="Resolve" id="@cdktn/provider-awscc.sagemakerModelPackage.SagemakerModelPackageValidationSpecificationValidationProfilesTransformJobDefinitionTransformInputDataSourceOutputReference.resolve"></a>

```go
func Resolve(_context IResolveContext) interface{}
```

Produce the Token's value at resolution time.

###### `_context`<sup>Required</sup> <a name="_context" id="@cdktn/provider-awscc.sagemakerModelPackage.SagemakerModelPackageValidationSpecificationValidationProfilesTransformJobDefinitionTransformInputDataSourceOutputReference.resolve.parameter._context"></a>

- *Type:* github.com/open-constructs/cdk-terrain-go/cdktn.IResolveContext

---

##### `ToString` <a name="ToString" id="@cdktn/provider-awscc.sagemakerModelPackage.SagemakerModelPackageValidationSpecificationValidationProfilesTransformJobDefinitionTransformInputDataSourceOutputReference.toString"></a>

```go
func ToString() *string
```

Return a string representation of this resolvable object.

Returns a reversible string representation.

##### `PutS3DataSource` <a name="PutS3DataSource" id="@cdktn/provider-awscc.sagemakerModelPackage.SagemakerModelPackageValidationSpecificationValidationProfilesTransformJobDefinitionTransformInputDataSourceOutputReference.putS3DataSource"></a>

```go
func PutS3DataSource(value SagemakerModelPackageValidationSpecificationValidationProfilesTransformJobDefinitionTransformInputDataSourceS3DataSource)
```

###### `value`<sup>Required</sup> <a name="value" id="@cdktn/provider-awscc.sagemakerModelPackage.SagemakerModelPackageValidationSpecificationValidationProfilesTransformJobDefinitionTransformInputDataSourceOutputReference.putS3DataSource.parameter.value"></a>

- *Type:* <a href="#@cdktn/provider-awscc.sagemakerModelPackage.SagemakerModelPackageValidationSpecificationValidationProfilesTransformJobDefinitionTransformInputDataSourceS3DataSource">SagemakerModelPackageValidationSpecificationValidationProfilesTransformJobDefinitionTransformInputDataSourceS3DataSource</a>

---

##### `ResetS3DataSource` <a name="ResetS3DataSource" id="@cdktn/provider-awscc.sagemakerModelPackage.SagemakerModelPackageValidationSpecificationValidationProfilesTransformJobDefinitionTransformInputDataSourceOutputReference.resetS3DataSource"></a>

```go
func ResetS3DataSource()
```


#### Properties <a name="Properties" id="Properties"></a>

| **Name** | **Type** | **Description** |
| --- | --- | --- |
| <code><a href="#@cdktn/provider-awscc.sagemakerModelPackage.SagemakerModelPackageValidationSpecificationValidationProfilesTransformJobDefinitionTransformInputDataSourceOutputReference.property.creationStack">CreationStack</a></code> | <code>*[]*string</code> | The creation stack of this resolvable which will be appended to errors thrown during resolution. |
| <code><a href="#@cdktn/provider-awscc.sagemakerModelPackage.SagemakerModelPackageValidationSpecificationValidationProfilesTransformJobDefinitionTransformInputDataSourceOutputReference.property.fqn">Fqn</a></code> | <code>*string</code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.sagemakerModelPackage.SagemakerModelPackageValidationSpecificationValidationProfilesTransformJobDefinitionTransformInputDataSourceOutputReference.property.s3DataSource">S3DataSource</a></code> | <code><a href="#@cdktn/provider-awscc.sagemakerModelPackage.SagemakerModelPackageValidationSpecificationValidationProfilesTransformJobDefinitionTransformInputDataSourceS3DataSourceOutputReference">SagemakerModelPackageValidationSpecificationValidationProfilesTransformJobDefinitionTransformInputDataSourceS3DataSourceOutputReference</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.sagemakerModelPackage.SagemakerModelPackageValidationSpecificationValidationProfilesTransformJobDefinitionTransformInputDataSourceOutputReference.property.s3DataSourceInput">S3DataSourceInput</a></code> | <code>interface{}</code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.sagemakerModelPackage.SagemakerModelPackageValidationSpecificationValidationProfilesTransformJobDefinitionTransformInputDataSourceOutputReference.property.internalValue">InternalValue</a></code> | <code>interface{}</code> | *No description.* |

---

##### `CreationStack`<sup>Required</sup> <a name="CreationStack" id="@cdktn/provider-awscc.sagemakerModelPackage.SagemakerModelPackageValidationSpecificationValidationProfilesTransformJobDefinitionTransformInputDataSourceOutputReference.property.creationStack"></a>

```go
func CreationStack() *[]*string
```

- *Type:* *[]*string

The creation stack of this resolvable which will be appended to errors thrown during resolution.

If this returns an empty array the stack will not be attached.

---

##### `Fqn`<sup>Required</sup> <a name="Fqn" id="@cdktn/provider-awscc.sagemakerModelPackage.SagemakerModelPackageValidationSpecificationValidationProfilesTransformJobDefinitionTransformInputDataSourceOutputReference.property.fqn"></a>

```go
func Fqn() *string
```

- *Type:* *string

---

##### `S3DataSource`<sup>Required</sup> <a name="S3DataSource" id="@cdktn/provider-awscc.sagemakerModelPackage.SagemakerModelPackageValidationSpecificationValidationProfilesTransformJobDefinitionTransformInputDataSourceOutputReference.property.s3DataSource"></a>

```go
func S3DataSource() SagemakerModelPackageValidationSpecificationValidationProfilesTransformJobDefinitionTransformInputDataSourceS3DataSourceOutputReference
```

- *Type:* <a href="#@cdktn/provider-awscc.sagemakerModelPackage.SagemakerModelPackageValidationSpecificationValidationProfilesTransformJobDefinitionTransformInputDataSourceS3DataSourceOutputReference">SagemakerModelPackageValidationSpecificationValidationProfilesTransformJobDefinitionTransformInputDataSourceS3DataSourceOutputReference</a>

---

##### `S3DataSourceInput`<sup>Optional</sup> <a name="S3DataSourceInput" id="@cdktn/provider-awscc.sagemakerModelPackage.SagemakerModelPackageValidationSpecificationValidationProfilesTransformJobDefinitionTransformInputDataSourceOutputReference.property.s3DataSourceInput"></a>

```go
func S3DataSourceInput() interface{}
```

- *Type:* interface{}

---

##### `InternalValue`<sup>Optional</sup> <a name="InternalValue" id="@cdktn/provider-awscc.sagemakerModelPackage.SagemakerModelPackageValidationSpecificationValidationProfilesTransformJobDefinitionTransformInputDataSourceOutputReference.property.internalValue"></a>

```go
func InternalValue() interface{}
```

- *Type:* interface{}

---


### SagemakerModelPackageValidationSpecificationValidationProfilesTransformJobDefinitionTransformInputDataSourceS3DataSourceOutputReference <a name="SagemakerModelPackageValidationSpecificationValidationProfilesTransformJobDefinitionTransformInputDataSourceS3DataSourceOutputReference" id="@cdktn/provider-awscc.sagemakerModelPackage.SagemakerModelPackageValidationSpecificationValidationProfilesTransformJobDefinitionTransformInputDataSourceS3DataSourceOutputReference"></a>

#### Initializers <a name="Initializers" id="@cdktn/provider-awscc.sagemakerModelPackage.SagemakerModelPackageValidationSpecificationValidationProfilesTransformJobDefinitionTransformInputDataSourceS3DataSourceOutputReference.Initializer"></a>

```go
import "github.com/cdktn-io/cdktn-provider-awscc-go/sagemaker/v3/sagemakermodelpackage"

sagemakermodelpackage.NewSagemakerModelPackageValidationSpecificationValidationProfilesTransformJobDefinitionTransformInputDataSourceS3DataSourceOutputReference(terraformResource IInterpolatingParent, terraformAttribute *string) SagemakerModelPackageValidationSpecificationValidationProfilesTransformJobDefinitionTransformInputDataSourceS3DataSourceOutputReference
```

| **Name** | **Type** | **Description** |
| --- | --- | --- |
| <code><a href="#@cdktn/provider-awscc.sagemakerModelPackage.SagemakerModelPackageValidationSpecificationValidationProfilesTransformJobDefinitionTransformInputDataSourceS3DataSourceOutputReference.Initializer.parameter.terraformResource">terraformResource</a></code> | <code>github.com/open-constructs/cdk-terrain-go/cdktn.IInterpolatingParent</code> | The parent resource. |
| <code><a href="#@cdktn/provider-awscc.sagemakerModelPackage.SagemakerModelPackageValidationSpecificationValidationProfilesTransformJobDefinitionTransformInputDataSourceS3DataSourceOutputReference.Initializer.parameter.terraformAttribute">terraformAttribute</a></code> | <code>*string</code> | The attribute on the parent resource this class is referencing. |

---

##### `terraformResource`<sup>Required</sup> <a name="terraformResource" id="@cdktn/provider-awscc.sagemakerModelPackage.SagemakerModelPackageValidationSpecificationValidationProfilesTransformJobDefinitionTransformInputDataSourceS3DataSourceOutputReference.Initializer.parameter.terraformResource"></a>

- *Type:* github.com/open-constructs/cdk-terrain-go/cdktn.IInterpolatingParent

The parent resource.

---

##### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-awscc.sagemakerModelPackage.SagemakerModelPackageValidationSpecificationValidationProfilesTransformJobDefinitionTransformInputDataSourceS3DataSourceOutputReference.Initializer.parameter.terraformAttribute"></a>

- *Type:* *string

The attribute on the parent resource this class is referencing.

---

#### Methods <a name="Methods" id="Methods"></a>

| **Name** | **Description** |
| --- | --- |
| <code><a href="#@cdktn/provider-awscc.sagemakerModelPackage.SagemakerModelPackageValidationSpecificationValidationProfilesTransformJobDefinitionTransformInputDataSourceS3DataSourceOutputReference.computeFqn">ComputeFqn</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.sagemakerModelPackage.SagemakerModelPackageValidationSpecificationValidationProfilesTransformJobDefinitionTransformInputDataSourceS3DataSourceOutputReference.getAnyMapAttribute">GetAnyMapAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.sagemakerModelPackage.SagemakerModelPackageValidationSpecificationValidationProfilesTransformJobDefinitionTransformInputDataSourceS3DataSourceOutputReference.getBooleanAttribute">GetBooleanAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.sagemakerModelPackage.SagemakerModelPackageValidationSpecificationValidationProfilesTransformJobDefinitionTransformInputDataSourceS3DataSourceOutputReference.getBooleanMapAttribute">GetBooleanMapAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.sagemakerModelPackage.SagemakerModelPackageValidationSpecificationValidationProfilesTransformJobDefinitionTransformInputDataSourceS3DataSourceOutputReference.getListAttribute">GetListAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.sagemakerModelPackage.SagemakerModelPackageValidationSpecificationValidationProfilesTransformJobDefinitionTransformInputDataSourceS3DataSourceOutputReference.getNumberAttribute">GetNumberAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.sagemakerModelPackage.SagemakerModelPackageValidationSpecificationValidationProfilesTransformJobDefinitionTransformInputDataSourceS3DataSourceOutputReference.getNumberListAttribute">GetNumberListAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.sagemakerModelPackage.SagemakerModelPackageValidationSpecificationValidationProfilesTransformJobDefinitionTransformInputDataSourceS3DataSourceOutputReference.getNumberMapAttribute">GetNumberMapAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.sagemakerModelPackage.SagemakerModelPackageValidationSpecificationValidationProfilesTransformJobDefinitionTransformInputDataSourceS3DataSourceOutputReference.getStringAttribute">GetStringAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.sagemakerModelPackage.SagemakerModelPackageValidationSpecificationValidationProfilesTransformJobDefinitionTransformInputDataSourceS3DataSourceOutputReference.getStringMapAttribute">GetStringMapAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.sagemakerModelPackage.SagemakerModelPackageValidationSpecificationValidationProfilesTransformJobDefinitionTransformInputDataSourceS3DataSourceOutputReference.interpolationForAttribute">InterpolationForAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.sagemakerModelPackage.SagemakerModelPackageValidationSpecificationValidationProfilesTransformJobDefinitionTransformInputDataSourceS3DataSourceOutputReference.resolve">Resolve</a></code> | Produce the Token's value at resolution time. |
| <code><a href="#@cdktn/provider-awscc.sagemakerModelPackage.SagemakerModelPackageValidationSpecificationValidationProfilesTransformJobDefinitionTransformInputDataSourceS3DataSourceOutputReference.toString">ToString</a></code> | Return a string representation of this resolvable object. |
| <code><a href="#@cdktn/provider-awscc.sagemakerModelPackage.SagemakerModelPackageValidationSpecificationValidationProfilesTransformJobDefinitionTransformInputDataSourceS3DataSourceOutputReference.resetS3DataType">ResetS3DataType</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.sagemakerModelPackage.SagemakerModelPackageValidationSpecificationValidationProfilesTransformJobDefinitionTransformInputDataSourceS3DataSourceOutputReference.resetS3Uri">ResetS3Uri</a></code> | *No description.* |

---

##### `ComputeFqn` <a name="ComputeFqn" id="@cdktn/provider-awscc.sagemakerModelPackage.SagemakerModelPackageValidationSpecificationValidationProfilesTransformJobDefinitionTransformInputDataSourceS3DataSourceOutputReference.computeFqn"></a>

```go
func ComputeFqn() *string
```

##### `GetAnyMapAttribute` <a name="GetAnyMapAttribute" id="@cdktn/provider-awscc.sagemakerModelPackage.SagemakerModelPackageValidationSpecificationValidationProfilesTransformJobDefinitionTransformInputDataSourceS3DataSourceOutputReference.getAnyMapAttribute"></a>

```go
func GetAnyMapAttribute(terraformAttribute *string) *map[string]interface{}
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-awscc.sagemakerModelPackage.SagemakerModelPackageValidationSpecificationValidationProfilesTransformJobDefinitionTransformInputDataSourceS3DataSourceOutputReference.getAnyMapAttribute.parameter.terraformAttribute"></a>

- *Type:* *string

---

##### `GetBooleanAttribute` <a name="GetBooleanAttribute" id="@cdktn/provider-awscc.sagemakerModelPackage.SagemakerModelPackageValidationSpecificationValidationProfilesTransformJobDefinitionTransformInputDataSourceS3DataSourceOutputReference.getBooleanAttribute"></a>

```go
func GetBooleanAttribute(terraformAttribute *string) IResolvable
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-awscc.sagemakerModelPackage.SagemakerModelPackageValidationSpecificationValidationProfilesTransformJobDefinitionTransformInputDataSourceS3DataSourceOutputReference.getBooleanAttribute.parameter.terraformAttribute"></a>

- *Type:* *string

---

##### `GetBooleanMapAttribute` <a name="GetBooleanMapAttribute" id="@cdktn/provider-awscc.sagemakerModelPackage.SagemakerModelPackageValidationSpecificationValidationProfilesTransformJobDefinitionTransformInputDataSourceS3DataSourceOutputReference.getBooleanMapAttribute"></a>

```go
func GetBooleanMapAttribute(terraformAttribute *string) *map[string]*bool
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-awscc.sagemakerModelPackage.SagemakerModelPackageValidationSpecificationValidationProfilesTransformJobDefinitionTransformInputDataSourceS3DataSourceOutputReference.getBooleanMapAttribute.parameter.terraformAttribute"></a>

- *Type:* *string

---

##### `GetListAttribute` <a name="GetListAttribute" id="@cdktn/provider-awscc.sagemakerModelPackage.SagemakerModelPackageValidationSpecificationValidationProfilesTransformJobDefinitionTransformInputDataSourceS3DataSourceOutputReference.getListAttribute"></a>

```go
func GetListAttribute(terraformAttribute *string) *[]*string
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-awscc.sagemakerModelPackage.SagemakerModelPackageValidationSpecificationValidationProfilesTransformJobDefinitionTransformInputDataSourceS3DataSourceOutputReference.getListAttribute.parameter.terraformAttribute"></a>

- *Type:* *string

---

##### `GetNumberAttribute` <a name="GetNumberAttribute" id="@cdktn/provider-awscc.sagemakerModelPackage.SagemakerModelPackageValidationSpecificationValidationProfilesTransformJobDefinitionTransformInputDataSourceS3DataSourceOutputReference.getNumberAttribute"></a>

```go
func GetNumberAttribute(terraformAttribute *string) *f64
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-awscc.sagemakerModelPackage.SagemakerModelPackageValidationSpecificationValidationProfilesTransformJobDefinitionTransformInputDataSourceS3DataSourceOutputReference.getNumberAttribute.parameter.terraformAttribute"></a>

- *Type:* *string

---

##### `GetNumberListAttribute` <a name="GetNumberListAttribute" id="@cdktn/provider-awscc.sagemakerModelPackage.SagemakerModelPackageValidationSpecificationValidationProfilesTransformJobDefinitionTransformInputDataSourceS3DataSourceOutputReference.getNumberListAttribute"></a>

```go
func GetNumberListAttribute(terraformAttribute *string) *[]*f64
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-awscc.sagemakerModelPackage.SagemakerModelPackageValidationSpecificationValidationProfilesTransformJobDefinitionTransformInputDataSourceS3DataSourceOutputReference.getNumberListAttribute.parameter.terraformAttribute"></a>

- *Type:* *string

---

##### `GetNumberMapAttribute` <a name="GetNumberMapAttribute" id="@cdktn/provider-awscc.sagemakerModelPackage.SagemakerModelPackageValidationSpecificationValidationProfilesTransformJobDefinitionTransformInputDataSourceS3DataSourceOutputReference.getNumberMapAttribute"></a>

```go
func GetNumberMapAttribute(terraformAttribute *string) *map[string]*f64
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-awscc.sagemakerModelPackage.SagemakerModelPackageValidationSpecificationValidationProfilesTransformJobDefinitionTransformInputDataSourceS3DataSourceOutputReference.getNumberMapAttribute.parameter.terraformAttribute"></a>

- *Type:* *string

---

##### `GetStringAttribute` <a name="GetStringAttribute" id="@cdktn/provider-awscc.sagemakerModelPackage.SagemakerModelPackageValidationSpecificationValidationProfilesTransformJobDefinitionTransformInputDataSourceS3DataSourceOutputReference.getStringAttribute"></a>

```go
func GetStringAttribute(terraformAttribute *string) *string
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-awscc.sagemakerModelPackage.SagemakerModelPackageValidationSpecificationValidationProfilesTransformJobDefinitionTransformInputDataSourceS3DataSourceOutputReference.getStringAttribute.parameter.terraformAttribute"></a>

- *Type:* *string

---

##### `GetStringMapAttribute` <a name="GetStringMapAttribute" id="@cdktn/provider-awscc.sagemakerModelPackage.SagemakerModelPackageValidationSpecificationValidationProfilesTransformJobDefinitionTransformInputDataSourceS3DataSourceOutputReference.getStringMapAttribute"></a>

```go
func GetStringMapAttribute(terraformAttribute *string) *map[string]*string
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-awscc.sagemakerModelPackage.SagemakerModelPackageValidationSpecificationValidationProfilesTransformJobDefinitionTransformInputDataSourceS3DataSourceOutputReference.getStringMapAttribute.parameter.terraformAttribute"></a>

- *Type:* *string

---

##### `InterpolationForAttribute` <a name="InterpolationForAttribute" id="@cdktn/provider-awscc.sagemakerModelPackage.SagemakerModelPackageValidationSpecificationValidationProfilesTransformJobDefinitionTransformInputDataSourceS3DataSourceOutputReference.interpolationForAttribute"></a>

```go
func InterpolationForAttribute(property *string) IResolvable
```

###### `property`<sup>Required</sup> <a name="property" id="@cdktn/provider-awscc.sagemakerModelPackage.SagemakerModelPackageValidationSpecificationValidationProfilesTransformJobDefinitionTransformInputDataSourceS3DataSourceOutputReference.interpolationForAttribute.parameter.property"></a>

- *Type:* *string

---

##### `Resolve` <a name="Resolve" id="@cdktn/provider-awscc.sagemakerModelPackage.SagemakerModelPackageValidationSpecificationValidationProfilesTransformJobDefinitionTransformInputDataSourceS3DataSourceOutputReference.resolve"></a>

```go
func Resolve(_context IResolveContext) interface{}
```

Produce the Token's value at resolution time.

###### `_context`<sup>Required</sup> <a name="_context" id="@cdktn/provider-awscc.sagemakerModelPackage.SagemakerModelPackageValidationSpecificationValidationProfilesTransformJobDefinitionTransformInputDataSourceS3DataSourceOutputReference.resolve.parameter._context"></a>

- *Type:* github.com/open-constructs/cdk-terrain-go/cdktn.IResolveContext

---

##### `ToString` <a name="ToString" id="@cdktn/provider-awscc.sagemakerModelPackage.SagemakerModelPackageValidationSpecificationValidationProfilesTransformJobDefinitionTransformInputDataSourceS3DataSourceOutputReference.toString"></a>

```go
func ToString() *string
```

Return a string representation of this resolvable object.

Returns a reversible string representation.

##### `ResetS3DataType` <a name="ResetS3DataType" id="@cdktn/provider-awscc.sagemakerModelPackage.SagemakerModelPackageValidationSpecificationValidationProfilesTransformJobDefinitionTransformInputDataSourceS3DataSourceOutputReference.resetS3DataType"></a>

```go
func ResetS3DataType()
```

##### `ResetS3Uri` <a name="ResetS3Uri" id="@cdktn/provider-awscc.sagemakerModelPackage.SagemakerModelPackageValidationSpecificationValidationProfilesTransformJobDefinitionTransformInputDataSourceS3DataSourceOutputReference.resetS3Uri"></a>

```go
func ResetS3Uri()
```


#### Properties <a name="Properties" id="Properties"></a>

| **Name** | **Type** | **Description** |
| --- | --- | --- |
| <code><a href="#@cdktn/provider-awscc.sagemakerModelPackage.SagemakerModelPackageValidationSpecificationValidationProfilesTransformJobDefinitionTransformInputDataSourceS3DataSourceOutputReference.property.creationStack">CreationStack</a></code> | <code>*[]*string</code> | The creation stack of this resolvable which will be appended to errors thrown during resolution. |
| <code><a href="#@cdktn/provider-awscc.sagemakerModelPackage.SagemakerModelPackageValidationSpecificationValidationProfilesTransformJobDefinitionTransformInputDataSourceS3DataSourceOutputReference.property.fqn">Fqn</a></code> | <code>*string</code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.sagemakerModelPackage.SagemakerModelPackageValidationSpecificationValidationProfilesTransformJobDefinitionTransformInputDataSourceS3DataSourceOutputReference.property.s3DataTypeInput">S3DataTypeInput</a></code> | <code>*string</code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.sagemakerModelPackage.SagemakerModelPackageValidationSpecificationValidationProfilesTransformJobDefinitionTransformInputDataSourceS3DataSourceOutputReference.property.s3UriInput">S3UriInput</a></code> | <code>*string</code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.sagemakerModelPackage.SagemakerModelPackageValidationSpecificationValidationProfilesTransformJobDefinitionTransformInputDataSourceS3DataSourceOutputReference.property.s3DataType">S3DataType</a></code> | <code>*string</code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.sagemakerModelPackage.SagemakerModelPackageValidationSpecificationValidationProfilesTransformJobDefinitionTransformInputDataSourceS3DataSourceOutputReference.property.s3Uri">S3Uri</a></code> | <code>*string</code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.sagemakerModelPackage.SagemakerModelPackageValidationSpecificationValidationProfilesTransformJobDefinitionTransformInputDataSourceS3DataSourceOutputReference.property.internalValue">InternalValue</a></code> | <code>interface{}</code> | *No description.* |

---

##### `CreationStack`<sup>Required</sup> <a name="CreationStack" id="@cdktn/provider-awscc.sagemakerModelPackage.SagemakerModelPackageValidationSpecificationValidationProfilesTransformJobDefinitionTransformInputDataSourceS3DataSourceOutputReference.property.creationStack"></a>

```go
func CreationStack() *[]*string
```

- *Type:* *[]*string

The creation stack of this resolvable which will be appended to errors thrown during resolution.

If this returns an empty array the stack will not be attached.

---

##### `Fqn`<sup>Required</sup> <a name="Fqn" id="@cdktn/provider-awscc.sagemakerModelPackage.SagemakerModelPackageValidationSpecificationValidationProfilesTransformJobDefinitionTransformInputDataSourceS3DataSourceOutputReference.property.fqn"></a>

```go
func Fqn() *string
```

- *Type:* *string

---

##### `S3DataTypeInput`<sup>Optional</sup> <a name="S3DataTypeInput" id="@cdktn/provider-awscc.sagemakerModelPackage.SagemakerModelPackageValidationSpecificationValidationProfilesTransformJobDefinitionTransformInputDataSourceS3DataSourceOutputReference.property.s3DataTypeInput"></a>

```go
func S3DataTypeInput() *string
```

- *Type:* *string

---

##### `S3UriInput`<sup>Optional</sup> <a name="S3UriInput" id="@cdktn/provider-awscc.sagemakerModelPackage.SagemakerModelPackageValidationSpecificationValidationProfilesTransformJobDefinitionTransformInputDataSourceS3DataSourceOutputReference.property.s3UriInput"></a>

```go
func S3UriInput() *string
```

- *Type:* *string

---

##### `S3DataType`<sup>Required</sup> <a name="S3DataType" id="@cdktn/provider-awscc.sagemakerModelPackage.SagemakerModelPackageValidationSpecificationValidationProfilesTransformJobDefinitionTransformInputDataSourceS3DataSourceOutputReference.property.s3DataType"></a>

```go
func S3DataType() *string
```

- *Type:* *string

---

##### `S3Uri`<sup>Required</sup> <a name="S3Uri" id="@cdktn/provider-awscc.sagemakerModelPackage.SagemakerModelPackageValidationSpecificationValidationProfilesTransformJobDefinitionTransformInputDataSourceS3DataSourceOutputReference.property.s3Uri"></a>

```go
func S3Uri() *string
```

- *Type:* *string

---

##### `InternalValue`<sup>Optional</sup> <a name="InternalValue" id="@cdktn/provider-awscc.sagemakerModelPackage.SagemakerModelPackageValidationSpecificationValidationProfilesTransformJobDefinitionTransformInputDataSourceS3DataSourceOutputReference.property.internalValue"></a>

```go
func InternalValue() interface{}
```

- *Type:* interface{}

---


### SagemakerModelPackageValidationSpecificationValidationProfilesTransformJobDefinitionTransformInputOutputReference <a name="SagemakerModelPackageValidationSpecificationValidationProfilesTransformJobDefinitionTransformInputOutputReference" id="@cdktn/provider-awscc.sagemakerModelPackage.SagemakerModelPackageValidationSpecificationValidationProfilesTransformJobDefinitionTransformInputOutputReference"></a>

#### Initializers <a name="Initializers" id="@cdktn/provider-awscc.sagemakerModelPackage.SagemakerModelPackageValidationSpecificationValidationProfilesTransformJobDefinitionTransformInputOutputReference.Initializer"></a>

```go
import "github.com/cdktn-io/cdktn-provider-awscc-go/sagemaker/v3/sagemakermodelpackage"

sagemakermodelpackage.NewSagemakerModelPackageValidationSpecificationValidationProfilesTransformJobDefinitionTransformInputOutputReference(terraformResource IInterpolatingParent, terraformAttribute *string) SagemakerModelPackageValidationSpecificationValidationProfilesTransformJobDefinitionTransformInputOutputReference
```

| **Name** | **Type** | **Description** |
| --- | --- | --- |
| <code><a href="#@cdktn/provider-awscc.sagemakerModelPackage.SagemakerModelPackageValidationSpecificationValidationProfilesTransformJobDefinitionTransformInputOutputReference.Initializer.parameter.terraformResource">terraformResource</a></code> | <code>github.com/open-constructs/cdk-terrain-go/cdktn.IInterpolatingParent</code> | The parent resource. |
| <code><a href="#@cdktn/provider-awscc.sagemakerModelPackage.SagemakerModelPackageValidationSpecificationValidationProfilesTransformJobDefinitionTransformInputOutputReference.Initializer.parameter.terraformAttribute">terraformAttribute</a></code> | <code>*string</code> | The attribute on the parent resource this class is referencing. |

---

##### `terraformResource`<sup>Required</sup> <a name="terraformResource" id="@cdktn/provider-awscc.sagemakerModelPackage.SagemakerModelPackageValidationSpecificationValidationProfilesTransformJobDefinitionTransformInputOutputReference.Initializer.parameter.terraformResource"></a>

- *Type:* github.com/open-constructs/cdk-terrain-go/cdktn.IInterpolatingParent

The parent resource.

---

##### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-awscc.sagemakerModelPackage.SagemakerModelPackageValidationSpecificationValidationProfilesTransformJobDefinitionTransformInputOutputReference.Initializer.parameter.terraformAttribute"></a>

- *Type:* *string

The attribute on the parent resource this class is referencing.

---

#### Methods <a name="Methods" id="Methods"></a>

| **Name** | **Description** |
| --- | --- |
| <code><a href="#@cdktn/provider-awscc.sagemakerModelPackage.SagemakerModelPackageValidationSpecificationValidationProfilesTransformJobDefinitionTransformInputOutputReference.computeFqn">ComputeFqn</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.sagemakerModelPackage.SagemakerModelPackageValidationSpecificationValidationProfilesTransformJobDefinitionTransformInputOutputReference.getAnyMapAttribute">GetAnyMapAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.sagemakerModelPackage.SagemakerModelPackageValidationSpecificationValidationProfilesTransformJobDefinitionTransformInputOutputReference.getBooleanAttribute">GetBooleanAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.sagemakerModelPackage.SagemakerModelPackageValidationSpecificationValidationProfilesTransformJobDefinitionTransformInputOutputReference.getBooleanMapAttribute">GetBooleanMapAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.sagemakerModelPackage.SagemakerModelPackageValidationSpecificationValidationProfilesTransformJobDefinitionTransformInputOutputReference.getListAttribute">GetListAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.sagemakerModelPackage.SagemakerModelPackageValidationSpecificationValidationProfilesTransformJobDefinitionTransformInputOutputReference.getNumberAttribute">GetNumberAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.sagemakerModelPackage.SagemakerModelPackageValidationSpecificationValidationProfilesTransformJobDefinitionTransformInputOutputReference.getNumberListAttribute">GetNumberListAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.sagemakerModelPackage.SagemakerModelPackageValidationSpecificationValidationProfilesTransformJobDefinitionTransformInputOutputReference.getNumberMapAttribute">GetNumberMapAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.sagemakerModelPackage.SagemakerModelPackageValidationSpecificationValidationProfilesTransformJobDefinitionTransformInputOutputReference.getStringAttribute">GetStringAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.sagemakerModelPackage.SagemakerModelPackageValidationSpecificationValidationProfilesTransformJobDefinitionTransformInputOutputReference.getStringMapAttribute">GetStringMapAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.sagemakerModelPackage.SagemakerModelPackageValidationSpecificationValidationProfilesTransformJobDefinitionTransformInputOutputReference.interpolationForAttribute">InterpolationForAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.sagemakerModelPackage.SagemakerModelPackageValidationSpecificationValidationProfilesTransformJobDefinitionTransformInputOutputReference.resolve">Resolve</a></code> | Produce the Token's value at resolution time. |
| <code><a href="#@cdktn/provider-awscc.sagemakerModelPackage.SagemakerModelPackageValidationSpecificationValidationProfilesTransformJobDefinitionTransformInputOutputReference.toString">ToString</a></code> | Return a string representation of this resolvable object. |
| <code><a href="#@cdktn/provider-awscc.sagemakerModelPackage.SagemakerModelPackageValidationSpecificationValidationProfilesTransformJobDefinitionTransformInputOutputReference.putDataSource">PutDataSource</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.sagemakerModelPackage.SagemakerModelPackageValidationSpecificationValidationProfilesTransformJobDefinitionTransformInputOutputReference.resetCompressionType">ResetCompressionType</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.sagemakerModelPackage.SagemakerModelPackageValidationSpecificationValidationProfilesTransformJobDefinitionTransformInputOutputReference.resetContentType">ResetContentType</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.sagemakerModelPackage.SagemakerModelPackageValidationSpecificationValidationProfilesTransformJobDefinitionTransformInputOutputReference.resetDataSource">ResetDataSource</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.sagemakerModelPackage.SagemakerModelPackageValidationSpecificationValidationProfilesTransformJobDefinitionTransformInputOutputReference.resetSplitType">ResetSplitType</a></code> | *No description.* |

---

##### `ComputeFqn` <a name="ComputeFqn" id="@cdktn/provider-awscc.sagemakerModelPackage.SagemakerModelPackageValidationSpecificationValidationProfilesTransformJobDefinitionTransformInputOutputReference.computeFqn"></a>

```go
func ComputeFqn() *string
```

##### `GetAnyMapAttribute` <a name="GetAnyMapAttribute" id="@cdktn/provider-awscc.sagemakerModelPackage.SagemakerModelPackageValidationSpecificationValidationProfilesTransformJobDefinitionTransformInputOutputReference.getAnyMapAttribute"></a>

```go
func GetAnyMapAttribute(terraformAttribute *string) *map[string]interface{}
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-awscc.sagemakerModelPackage.SagemakerModelPackageValidationSpecificationValidationProfilesTransformJobDefinitionTransformInputOutputReference.getAnyMapAttribute.parameter.terraformAttribute"></a>

- *Type:* *string

---

##### `GetBooleanAttribute` <a name="GetBooleanAttribute" id="@cdktn/provider-awscc.sagemakerModelPackage.SagemakerModelPackageValidationSpecificationValidationProfilesTransformJobDefinitionTransformInputOutputReference.getBooleanAttribute"></a>

```go
func GetBooleanAttribute(terraformAttribute *string) IResolvable
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-awscc.sagemakerModelPackage.SagemakerModelPackageValidationSpecificationValidationProfilesTransformJobDefinitionTransformInputOutputReference.getBooleanAttribute.parameter.terraformAttribute"></a>

- *Type:* *string

---

##### `GetBooleanMapAttribute` <a name="GetBooleanMapAttribute" id="@cdktn/provider-awscc.sagemakerModelPackage.SagemakerModelPackageValidationSpecificationValidationProfilesTransformJobDefinitionTransformInputOutputReference.getBooleanMapAttribute"></a>

```go
func GetBooleanMapAttribute(terraformAttribute *string) *map[string]*bool
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-awscc.sagemakerModelPackage.SagemakerModelPackageValidationSpecificationValidationProfilesTransformJobDefinitionTransformInputOutputReference.getBooleanMapAttribute.parameter.terraformAttribute"></a>

- *Type:* *string

---

##### `GetListAttribute` <a name="GetListAttribute" id="@cdktn/provider-awscc.sagemakerModelPackage.SagemakerModelPackageValidationSpecificationValidationProfilesTransformJobDefinitionTransformInputOutputReference.getListAttribute"></a>

```go
func GetListAttribute(terraformAttribute *string) *[]*string
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-awscc.sagemakerModelPackage.SagemakerModelPackageValidationSpecificationValidationProfilesTransformJobDefinitionTransformInputOutputReference.getListAttribute.parameter.terraformAttribute"></a>

- *Type:* *string

---

##### `GetNumberAttribute` <a name="GetNumberAttribute" id="@cdktn/provider-awscc.sagemakerModelPackage.SagemakerModelPackageValidationSpecificationValidationProfilesTransformJobDefinitionTransformInputOutputReference.getNumberAttribute"></a>

```go
func GetNumberAttribute(terraformAttribute *string) *f64
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-awscc.sagemakerModelPackage.SagemakerModelPackageValidationSpecificationValidationProfilesTransformJobDefinitionTransformInputOutputReference.getNumberAttribute.parameter.terraformAttribute"></a>

- *Type:* *string

---

##### `GetNumberListAttribute` <a name="GetNumberListAttribute" id="@cdktn/provider-awscc.sagemakerModelPackage.SagemakerModelPackageValidationSpecificationValidationProfilesTransformJobDefinitionTransformInputOutputReference.getNumberListAttribute"></a>

```go
func GetNumberListAttribute(terraformAttribute *string) *[]*f64
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-awscc.sagemakerModelPackage.SagemakerModelPackageValidationSpecificationValidationProfilesTransformJobDefinitionTransformInputOutputReference.getNumberListAttribute.parameter.terraformAttribute"></a>

- *Type:* *string

---

##### `GetNumberMapAttribute` <a name="GetNumberMapAttribute" id="@cdktn/provider-awscc.sagemakerModelPackage.SagemakerModelPackageValidationSpecificationValidationProfilesTransformJobDefinitionTransformInputOutputReference.getNumberMapAttribute"></a>

```go
func GetNumberMapAttribute(terraformAttribute *string) *map[string]*f64
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-awscc.sagemakerModelPackage.SagemakerModelPackageValidationSpecificationValidationProfilesTransformJobDefinitionTransformInputOutputReference.getNumberMapAttribute.parameter.terraformAttribute"></a>

- *Type:* *string

---

##### `GetStringAttribute` <a name="GetStringAttribute" id="@cdktn/provider-awscc.sagemakerModelPackage.SagemakerModelPackageValidationSpecificationValidationProfilesTransformJobDefinitionTransformInputOutputReference.getStringAttribute"></a>

```go
func GetStringAttribute(terraformAttribute *string) *string
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-awscc.sagemakerModelPackage.SagemakerModelPackageValidationSpecificationValidationProfilesTransformJobDefinitionTransformInputOutputReference.getStringAttribute.parameter.terraformAttribute"></a>

- *Type:* *string

---

##### `GetStringMapAttribute` <a name="GetStringMapAttribute" id="@cdktn/provider-awscc.sagemakerModelPackage.SagemakerModelPackageValidationSpecificationValidationProfilesTransformJobDefinitionTransformInputOutputReference.getStringMapAttribute"></a>

```go
func GetStringMapAttribute(terraformAttribute *string) *map[string]*string
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-awscc.sagemakerModelPackage.SagemakerModelPackageValidationSpecificationValidationProfilesTransformJobDefinitionTransformInputOutputReference.getStringMapAttribute.parameter.terraformAttribute"></a>

- *Type:* *string

---

##### `InterpolationForAttribute` <a name="InterpolationForAttribute" id="@cdktn/provider-awscc.sagemakerModelPackage.SagemakerModelPackageValidationSpecificationValidationProfilesTransformJobDefinitionTransformInputOutputReference.interpolationForAttribute"></a>

```go
func InterpolationForAttribute(property *string) IResolvable
```

###### `property`<sup>Required</sup> <a name="property" id="@cdktn/provider-awscc.sagemakerModelPackage.SagemakerModelPackageValidationSpecificationValidationProfilesTransformJobDefinitionTransformInputOutputReference.interpolationForAttribute.parameter.property"></a>

- *Type:* *string

---

##### `Resolve` <a name="Resolve" id="@cdktn/provider-awscc.sagemakerModelPackage.SagemakerModelPackageValidationSpecificationValidationProfilesTransformJobDefinitionTransformInputOutputReference.resolve"></a>

```go
func Resolve(_context IResolveContext) interface{}
```

Produce the Token's value at resolution time.

###### `_context`<sup>Required</sup> <a name="_context" id="@cdktn/provider-awscc.sagemakerModelPackage.SagemakerModelPackageValidationSpecificationValidationProfilesTransformJobDefinitionTransformInputOutputReference.resolve.parameter._context"></a>

- *Type:* github.com/open-constructs/cdk-terrain-go/cdktn.IResolveContext

---

##### `ToString` <a name="ToString" id="@cdktn/provider-awscc.sagemakerModelPackage.SagemakerModelPackageValidationSpecificationValidationProfilesTransformJobDefinitionTransformInputOutputReference.toString"></a>

```go
func ToString() *string
```

Return a string representation of this resolvable object.

Returns a reversible string representation.

##### `PutDataSource` <a name="PutDataSource" id="@cdktn/provider-awscc.sagemakerModelPackage.SagemakerModelPackageValidationSpecificationValidationProfilesTransformJobDefinitionTransformInputOutputReference.putDataSource"></a>

```go
func PutDataSource(value SagemakerModelPackageValidationSpecificationValidationProfilesTransformJobDefinitionTransformInputDataSource)
```

###### `value`<sup>Required</sup> <a name="value" id="@cdktn/provider-awscc.sagemakerModelPackage.SagemakerModelPackageValidationSpecificationValidationProfilesTransformJobDefinitionTransformInputOutputReference.putDataSource.parameter.value"></a>

- *Type:* <a href="#@cdktn/provider-awscc.sagemakerModelPackage.SagemakerModelPackageValidationSpecificationValidationProfilesTransformJobDefinitionTransformInputDataSource">SagemakerModelPackageValidationSpecificationValidationProfilesTransformJobDefinitionTransformInputDataSource</a>

---

##### `ResetCompressionType` <a name="ResetCompressionType" id="@cdktn/provider-awscc.sagemakerModelPackage.SagemakerModelPackageValidationSpecificationValidationProfilesTransformJobDefinitionTransformInputOutputReference.resetCompressionType"></a>

```go
func ResetCompressionType()
```

##### `ResetContentType` <a name="ResetContentType" id="@cdktn/provider-awscc.sagemakerModelPackage.SagemakerModelPackageValidationSpecificationValidationProfilesTransformJobDefinitionTransformInputOutputReference.resetContentType"></a>

```go
func ResetContentType()
```

##### `ResetDataSource` <a name="ResetDataSource" id="@cdktn/provider-awscc.sagemakerModelPackage.SagemakerModelPackageValidationSpecificationValidationProfilesTransformJobDefinitionTransformInputOutputReference.resetDataSource"></a>

```go
func ResetDataSource()
```

##### `ResetSplitType` <a name="ResetSplitType" id="@cdktn/provider-awscc.sagemakerModelPackage.SagemakerModelPackageValidationSpecificationValidationProfilesTransformJobDefinitionTransformInputOutputReference.resetSplitType"></a>

```go
func ResetSplitType()
```


#### Properties <a name="Properties" id="Properties"></a>

| **Name** | **Type** | **Description** |
| --- | --- | --- |
| <code><a href="#@cdktn/provider-awscc.sagemakerModelPackage.SagemakerModelPackageValidationSpecificationValidationProfilesTransformJobDefinitionTransformInputOutputReference.property.creationStack">CreationStack</a></code> | <code>*[]*string</code> | The creation stack of this resolvable which will be appended to errors thrown during resolution. |
| <code><a href="#@cdktn/provider-awscc.sagemakerModelPackage.SagemakerModelPackageValidationSpecificationValidationProfilesTransformJobDefinitionTransformInputOutputReference.property.fqn">Fqn</a></code> | <code>*string</code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.sagemakerModelPackage.SagemakerModelPackageValidationSpecificationValidationProfilesTransformJobDefinitionTransformInputOutputReference.property.dataSource">DataSource</a></code> | <code><a href="#@cdktn/provider-awscc.sagemakerModelPackage.SagemakerModelPackageValidationSpecificationValidationProfilesTransformJobDefinitionTransformInputDataSourceOutputReference">SagemakerModelPackageValidationSpecificationValidationProfilesTransformJobDefinitionTransformInputDataSourceOutputReference</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.sagemakerModelPackage.SagemakerModelPackageValidationSpecificationValidationProfilesTransformJobDefinitionTransformInputOutputReference.property.compressionTypeInput">CompressionTypeInput</a></code> | <code>*string</code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.sagemakerModelPackage.SagemakerModelPackageValidationSpecificationValidationProfilesTransformJobDefinitionTransformInputOutputReference.property.contentTypeInput">ContentTypeInput</a></code> | <code>*string</code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.sagemakerModelPackage.SagemakerModelPackageValidationSpecificationValidationProfilesTransformJobDefinitionTransformInputOutputReference.property.dataSourceInput">DataSourceInput</a></code> | <code>interface{}</code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.sagemakerModelPackage.SagemakerModelPackageValidationSpecificationValidationProfilesTransformJobDefinitionTransformInputOutputReference.property.splitTypeInput">SplitTypeInput</a></code> | <code>*string</code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.sagemakerModelPackage.SagemakerModelPackageValidationSpecificationValidationProfilesTransformJobDefinitionTransformInputOutputReference.property.compressionType">CompressionType</a></code> | <code>*string</code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.sagemakerModelPackage.SagemakerModelPackageValidationSpecificationValidationProfilesTransformJobDefinitionTransformInputOutputReference.property.contentType">ContentType</a></code> | <code>*string</code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.sagemakerModelPackage.SagemakerModelPackageValidationSpecificationValidationProfilesTransformJobDefinitionTransformInputOutputReference.property.splitType">SplitType</a></code> | <code>*string</code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.sagemakerModelPackage.SagemakerModelPackageValidationSpecificationValidationProfilesTransformJobDefinitionTransformInputOutputReference.property.internalValue">InternalValue</a></code> | <code>interface{}</code> | *No description.* |

---

##### `CreationStack`<sup>Required</sup> <a name="CreationStack" id="@cdktn/provider-awscc.sagemakerModelPackage.SagemakerModelPackageValidationSpecificationValidationProfilesTransformJobDefinitionTransformInputOutputReference.property.creationStack"></a>

```go
func CreationStack() *[]*string
```

- *Type:* *[]*string

The creation stack of this resolvable which will be appended to errors thrown during resolution.

If this returns an empty array the stack will not be attached.

---

##### `Fqn`<sup>Required</sup> <a name="Fqn" id="@cdktn/provider-awscc.sagemakerModelPackage.SagemakerModelPackageValidationSpecificationValidationProfilesTransformJobDefinitionTransformInputOutputReference.property.fqn"></a>

```go
func Fqn() *string
```

- *Type:* *string

---

##### `DataSource`<sup>Required</sup> <a name="DataSource" id="@cdktn/provider-awscc.sagemakerModelPackage.SagemakerModelPackageValidationSpecificationValidationProfilesTransformJobDefinitionTransformInputOutputReference.property.dataSource"></a>

```go
func DataSource() SagemakerModelPackageValidationSpecificationValidationProfilesTransformJobDefinitionTransformInputDataSourceOutputReference
```

- *Type:* <a href="#@cdktn/provider-awscc.sagemakerModelPackage.SagemakerModelPackageValidationSpecificationValidationProfilesTransformJobDefinitionTransformInputDataSourceOutputReference">SagemakerModelPackageValidationSpecificationValidationProfilesTransformJobDefinitionTransformInputDataSourceOutputReference</a>

---

##### `CompressionTypeInput`<sup>Optional</sup> <a name="CompressionTypeInput" id="@cdktn/provider-awscc.sagemakerModelPackage.SagemakerModelPackageValidationSpecificationValidationProfilesTransformJobDefinitionTransformInputOutputReference.property.compressionTypeInput"></a>

```go
func CompressionTypeInput() *string
```

- *Type:* *string

---

##### `ContentTypeInput`<sup>Optional</sup> <a name="ContentTypeInput" id="@cdktn/provider-awscc.sagemakerModelPackage.SagemakerModelPackageValidationSpecificationValidationProfilesTransformJobDefinitionTransformInputOutputReference.property.contentTypeInput"></a>

```go
func ContentTypeInput() *string
```

- *Type:* *string

---

##### `DataSourceInput`<sup>Optional</sup> <a name="DataSourceInput" id="@cdktn/provider-awscc.sagemakerModelPackage.SagemakerModelPackageValidationSpecificationValidationProfilesTransformJobDefinitionTransformInputOutputReference.property.dataSourceInput"></a>

```go
func DataSourceInput() interface{}
```

- *Type:* interface{}

---

##### `SplitTypeInput`<sup>Optional</sup> <a name="SplitTypeInput" id="@cdktn/provider-awscc.sagemakerModelPackage.SagemakerModelPackageValidationSpecificationValidationProfilesTransformJobDefinitionTransformInputOutputReference.property.splitTypeInput"></a>

```go
func SplitTypeInput() *string
```

- *Type:* *string

---

##### `CompressionType`<sup>Required</sup> <a name="CompressionType" id="@cdktn/provider-awscc.sagemakerModelPackage.SagemakerModelPackageValidationSpecificationValidationProfilesTransformJobDefinitionTransformInputOutputReference.property.compressionType"></a>

```go
func CompressionType() *string
```

- *Type:* *string

---

##### `ContentType`<sup>Required</sup> <a name="ContentType" id="@cdktn/provider-awscc.sagemakerModelPackage.SagemakerModelPackageValidationSpecificationValidationProfilesTransformJobDefinitionTransformInputOutputReference.property.contentType"></a>

```go
func ContentType() *string
```

- *Type:* *string

---

##### `SplitType`<sup>Required</sup> <a name="SplitType" id="@cdktn/provider-awscc.sagemakerModelPackage.SagemakerModelPackageValidationSpecificationValidationProfilesTransformJobDefinitionTransformInputOutputReference.property.splitType"></a>

```go
func SplitType() *string
```

- *Type:* *string

---

##### `InternalValue`<sup>Optional</sup> <a name="InternalValue" id="@cdktn/provider-awscc.sagemakerModelPackage.SagemakerModelPackageValidationSpecificationValidationProfilesTransformJobDefinitionTransformInputOutputReference.property.internalValue"></a>

```go
func InternalValue() interface{}
```

- *Type:* interface{}

---


### SagemakerModelPackageValidationSpecificationValidationProfilesTransformJobDefinitionTransformOutputOutputReference <a name="SagemakerModelPackageValidationSpecificationValidationProfilesTransformJobDefinitionTransformOutputOutputReference" id="@cdktn/provider-awscc.sagemakerModelPackage.SagemakerModelPackageValidationSpecificationValidationProfilesTransformJobDefinitionTransformOutputOutputReference"></a>

#### Initializers <a name="Initializers" id="@cdktn/provider-awscc.sagemakerModelPackage.SagemakerModelPackageValidationSpecificationValidationProfilesTransformJobDefinitionTransformOutputOutputReference.Initializer"></a>

```go
import "github.com/cdktn-io/cdktn-provider-awscc-go/sagemaker/v3/sagemakermodelpackage"

sagemakermodelpackage.NewSagemakerModelPackageValidationSpecificationValidationProfilesTransformJobDefinitionTransformOutputOutputReference(terraformResource IInterpolatingParent, terraformAttribute *string) SagemakerModelPackageValidationSpecificationValidationProfilesTransformJobDefinitionTransformOutputOutputReference
```

| **Name** | **Type** | **Description** |
| --- | --- | --- |
| <code><a href="#@cdktn/provider-awscc.sagemakerModelPackage.SagemakerModelPackageValidationSpecificationValidationProfilesTransformJobDefinitionTransformOutputOutputReference.Initializer.parameter.terraformResource">terraformResource</a></code> | <code>github.com/open-constructs/cdk-terrain-go/cdktn.IInterpolatingParent</code> | The parent resource. |
| <code><a href="#@cdktn/provider-awscc.sagemakerModelPackage.SagemakerModelPackageValidationSpecificationValidationProfilesTransformJobDefinitionTransformOutputOutputReference.Initializer.parameter.terraformAttribute">terraformAttribute</a></code> | <code>*string</code> | The attribute on the parent resource this class is referencing. |

---

##### `terraformResource`<sup>Required</sup> <a name="terraformResource" id="@cdktn/provider-awscc.sagemakerModelPackage.SagemakerModelPackageValidationSpecificationValidationProfilesTransformJobDefinitionTransformOutputOutputReference.Initializer.parameter.terraformResource"></a>

- *Type:* github.com/open-constructs/cdk-terrain-go/cdktn.IInterpolatingParent

The parent resource.

---

##### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-awscc.sagemakerModelPackage.SagemakerModelPackageValidationSpecificationValidationProfilesTransformJobDefinitionTransformOutputOutputReference.Initializer.parameter.terraformAttribute"></a>

- *Type:* *string

The attribute on the parent resource this class is referencing.

---

#### Methods <a name="Methods" id="Methods"></a>

| **Name** | **Description** |
| --- | --- |
| <code><a href="#@cdktn/provider-awscc.sagemakerModelPackage.SagemakerModelPackageValidationSpecificationValidationProfilesTransformJobDefinitionTransformOutputOutputReference.computeFqn">ComputeFqn</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.sagemakerModelPackage.SagemakerModelPackageValidationSpecificationValidationProfilesTransformJobDefinitionTransformOutputOutputReference.getAnyMapAttribute">GetAnyMapAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.sagemakerModelPackage.SagemakerModelPackageValidationSpecificationValidationProfilesTransformJobDefinitionTransformOutputOutputReference.getBooleanAttribute">GetBooleanAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.sagemakerModelPackage.SagemakerModelPackageValidationSpecificationValidationProfilesTransformJobDefinitionTransformOutputOutputReference.getBooleanMapAttribute">GetBooleanMapAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.sagemakerModelPackage.SagemakerModelPackageValidationSpecificationValidationProfilesTransformJobDefinitionTransformOutputOutputReference.getListAttribute">GetListAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.sagemakerModelPackage.SagemakerModelPackageValidationSpecificationValidationProfilesTransformJobDefinitionTransformOutputOutputReference.getNumberAttribute">GetNumberAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.sagemakerModelPackage.SagemakerModelPackageValidationSpecificationValidationProfilesTransformJobDefinitionTransformOutputOutputReference.getNumberListAttribute">GetNumberListAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.sagemakerModelPackage.SagemakerModelPackageValidationSpecificationValidationProfilesTransformJobDefinitionTransformOutputOutputReference.getNumberMapAttribute">GetNumberMapAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.sagemakerModelPackage.SagemakerModelPackageValidationSpecificationValidationProfilesTransformJobDefinitionTransformOutputOutputReference.getStringAttribute">GetStringAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.sagemakerModelPackage.SagemakerModelPackageValidationSpecificationValidationProfilesTransformJobDefinitionTransformOutputOutputReference.getStringMapAttribute">GetStringMapAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.sagemakerModelPackage.SagemakerModelPackageValidationSpecificationValidationProfilesTransformJobDefinitionTransformOutputOutputReference.interpolationForAttribute">InterpolationForAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.sagemakerModelPackage.SagemakerModelPackageValidationSpecificationValidationProfilesTransformJobDefinitionTransformOutputOutputReference.resolve">Resolve</a></code> | Produce the Token's value at resolution time. |
| <code><a href="#@cdktn/provider-awscc.sagemakerModelPackage.SagemakerModelPackageValidationSpecificationValidationProfilesTransformJobDefinitionTransformOutputOutputReference.toString">ToString</a></code> | Return a string representation of this resolvable object. |
| <code><a href="#@cdktn/provider-awscc.sagemakerModelPackage.SagemakerModelPackageValidationSpecificationValidationProfilesTransformJobDefinitionTransformOutputOutputReference.resetAccept">ResetAccept</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.sagemakerModelPackage.SagemakerModelPackageValidationSpecificationValidationProfilesTransformJobDefinitionTransformOutputOutputReference.resetAssembleWith">ResetAssembleWith</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.sagemakerModelPackage.SagemakerModelPackageValidationSpecificationValidationProfilesTransformJobDefinitionTransformOutputOutputReference.resetKmsKeyId">ResetKmsKeyId</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.sagemakerModelPackage.SagemakerModelPackageValidationSpecificationValidationProfilesTransformJobDefinitionTransformOutputOutputReference.resetS3OutputPath">ResetS3OutputPath</a></code> | *No description.* |

---

##### `ComputeFqn` <a name="ComputeFqn" id="@cdktn/provider-awscc.sagemakerModelPackage.SagemakerModelPackageValidationSpecificationValidationProfilesTransformJobDefinitionTransformOutputOutputReference.computeFqn"></a>

```go
func ComputeFqn() *string
```

##### `GetAnyMapAttribute` <a name="GetAnyMapAttribute" id="@cdktn/provider-awscc.sagemakerModelPackage.SagemakerModelPackageValidationSpecificationValidationProfilesTransformJobDefinitionTransformOutputOutputReference.getAnyMapAttribute"></a>

```go
func GetAnyMapAttribute(terraformAttribute *string) *map[string]interface{}
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-awscc.sagemakerModelPackage.SagemakerModelPackageValidationSpecificationValidationProfilesTransformJobDefinitionTransformOutputOutputReference.getAnyMapAttribute.parameter.terraformAttribute"></a>

- *Type:* *string

---

##### `GetBooleanAttribute` <a name="GetBooleanAttribute" id="@cdktn/provider-awscc.sagemakerModelPackage.SagemakerModelPackageValidationSpecificationValidationProfilesTransformJobDefinitionTransformOutputOutputReference.getBooleanAttribute"></a>

```go
func GetBooleanAttribute(terraformAttribute *string) IResolvable
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-awscc.sagemakerModelPackage.SagemakerModelPackageValidationSpecificationValidationProfilesTransformJobDefinitionTransformOutputOutputReference.getBooleanAttribute.parameter.terraformAttribute"></a>

- *Type:* *string

---

##### `GetBooleanMapAttribute` <a name="GetBooleanMapAttribute" id="@cdktn/provider-awscc.sagemakerModelPackage.SagemakerModelPackageValidationSpecificationValidationProfilesTransformJobDefinitionTransformOutputOutputReference.getBooleanMapAttribute"></a>

```go
func GetBooleanMapAttribute(terraformAttribute *string) *map[string]*bool
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-awscc.sagemakerModelPackage.SagemakerModelPackageValidationSpecificationValidationProfilesTransformJobDefinitionTransformOutputOutputReference.getBooleanMapAttribute.parameter.terraformAttribute"></a>

- *Type:* *string

---

##### `GetListAttribute` <a name="GetListAttribute" id="@cdktn/provider-awscc.sagemakerModelPackage.SagemakerModelPackageValidationSpecificationValidationProfilesTransformJobDefinitionTransformOutputOutputReference.getListAttribute"></a>

```go
func GetListAttribute(terraformAttribute *string) *[]*string
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-awscc.sagemakerModelPackage.SagemakerModelPackageValidationSpecificationValidationProfilesTransformJobDefinitionTransformOutputOutputReference.getListAttribute.parameter.terraformAttribute"></a>

- *Type:* *string

---

##### `GetNumberAttribute` <a name="GetNumberAttribute" id="@cdktn/provider-awscc.sagemakerModelPackage.SagemakerModelPackageValidationSpecificationValidationProfilesTransformJobDefinitionTransformOutputOutputReference.getNumberAttribute"></a>

```go
func GetNumberAttribute(terraformAttribute *string) *f64
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-awscc.sagemakerModelPackage.SagemakerModelPackageValidationSpecificationValidationProfilesTransformJobDefinitionTransformOutputOutputReference.getNumberAttribute.parameter.terraformAttribute"></a>

- *Type:* *string

---

##### `GetNumberListAttribute` <a name="GetNumberListAttribute" id="@cdktn/provider-awscc.sagemakerModelPackage.SagemakerModelPackageValidationSpecificationValidationProfilesTransformJobDefinitionTransformOutputOutputReference.getNumberListAttribute"></a>

```go
func GetNumberListAttribute(terraformAttribute *string) *[]*f64
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-awscc.sagemakerModelPackage.SagemakerModelPackageValidationSpecificationValidationProfilesTransformJobDefinitionTransformOutputOutputReference.getNumberListAttribute.parameter.terraformAttribute"></a>

- *Type:* *string

---

##### `GetNumberMapAttribute` <a name="GetNumberMapAttribute" id="@cdktn/provider-awscc.sagemakerModelPackage.SagemakerModelPackageValidationSpecificationValidationProfilesTransformJobDefinitionTransformOutputOutputReference.getNumberMapAttribute"></a>

```go
func GetNumberMapAttribute(terraformAttribute *string) *map[string]*f64
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-awscc.sagemakerModelPackage.SagemakerModelPackageValidationSpecificationValidationProfilesTransformJobDefinitionTransformOutputOutputReference.getNumberMapAttribute.parameter.terraformAttribute"></a>

- *Type:* *string

---

##### `GetStringAttribute` <a name="GetStringAttribute" id="@cdktn/provider-awscc.sagemakerModelPackage.SagemakerModelPackageValidationSpecificationValidationProfilesTransformJobDefinitionTransformOutputOutputReference.getStringAttribute"></a>

```go
func GetStringAttribute(terraformAttribute *string) *string
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-awscc.sagemakerModelPackage.SagemakerModelPackageValidationSpecificationValidationProfilesTransformJobDefinitionTransformOutputOutputReference.getStringAttribute.parameter.terraformAttribute"></a>

- *Type:* *string

---

##### `GetStringMapAttribute` <a name="GetStringMapAttribute" id="@cdktn/provider-awscc.sagemakerModelPackage.SagemakerModelPackageValidationSpecificationValidationProfilesTransformJobDefinitionTransformOutputOutputReference.getStringMapAttribute"></a>

```go
func GetStringMapAttribute(terraformAttribute *string) *map[string]*string
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-awscc.sagemakerModelPackage.SagemakerModelPackageValidationSpecificationValidationProfilesTransformJobDefinitionTransformOutputOutputReference.getStringMapAttribute.parameter.terraformAttribute"></a>

- *Type:* *string

---

##### `InterpolationForAttribute` <a name="InterpolationForAttribute" id="@cdktn/provider-awscc.sagemakerModelPackage.SagemakerModelPackageValidationSpecificationValidationProfilesTransformJobDefinitionTransformOutputOutputReference.interpolationForAttribute"></a>

```go
func InterpolationForAttribute(property *string) IResolvable
```

###### `property`<sup>Required</sup> <a name="property" id="@cdktn/provider-awscc.sagemakerModelPackage.SagemakerModelPackageValidationSpecificationValidationProfilesTransformJobDefinitionTransformOutputOutputReference.interpolationForAttribute.parameter.property"></a>

- *Type:* *string

---

##### `Resolve` <a name="Resolve" id="@cdktn/provider-awscc.sagemakerModelPackage.SagemakerModelPackageValidationSpecificationValidationProfilesTransformJobDefinitionTransformOutputOutputReference.resolve"></a>

```go
func Resolve(_context IResolveContext) interface{}
```

Produce the Token's value at resolution time.

###### `_context`<sup>Required</sup> <a name="_context" id="@cdktn/provider-awscc.sagemakerModelPackage.SagemakerModelPackageValidationSpecificationValidationProfilesTransformJobDefinitionTransformOutputOutputReference.resolve.parameter._context"></a>

- *Type:* github.com/open-constructs/cdk-terrain-go/cdktn.IResolveContext

---

##### `ToString` <a name="ToString" id="@cdktn/provider-awscc.sagemakerModelPackage.SagemakerModelPackageValidationSpecificationValidationProfilesTransformJobDefinitionTransformOutputOutputReference.toString"></a>

```go
func ToString() *string
```

Return a string representation of this resolvable object.

Returns a reversible string representation.

##### `ResetAccept` <a name="ResetAccept" id="@cdktn/provider-awscc.sagemakerModelPackage.SagemakerModelPackageValidationSpecificationValidationProfilesTransformJobDefinitionTransformOutputOutputReference.resetAccept"></a>

```go
func ResetAccept()
```

##### `ResetAssembleWith` <a name="ResetAssembleWith" id="@cdktn/provider-awscc.sagemakerModelPackage.SagemakerModelPackageValidationSpecificationValidationProfilesTransformJobDefinitionTransformOutputOutputReference.resetAssembleWith"></a>

```go
func ResetAssembleWith()
```

##### `ResetKmsKeyId` <a name="ResetKmsKeyId" id="@cdktn/provider-awscc.sagemakerModelPackage.SagemakerModelPackageValidationSpecificationValidationProfilesTransformJobDefinitionTransformOutputOutputReference.resetKmsKeyId"></a>

```go
func ResetKmsKeyId()
```

##### `ResetS3OutputPath` <a name="ResetS3OutputPath" id="@cdktn/provider-awscc.sagemakerModelPackage.SagemakerModelPackageValidationSpecificationValidationProfilesTransformJobDefinitionTransformOutputOutputReference.resetS3OutputPath"></a>

```go
func ResetS3OutputPath()
```


#### Properties <a name="Properties" id="Properties"></a>

| **Name** | **Type** | **Description** |
| --- | --- | --- |
| <code><a href="#@cdktn/provider-awscc.sagemakerModelPackage.SagemakerModelPackageValidationSpecificationValidationProfilesTransformJobDefinitionTransformOutputOutputReference.property.creationStack">CreationStack</a></code> | <code>*[]*string</code> | The creation stack of this resolvable which will be appended to errors thrown during resolution. |
| <code><a href="#@cdktn/provider-awscc.sagemakerModelPackage.SagemakerModelPackageValidationSpecificationValidationProfilesTransformJobDefinitionTransformOutputOutputReference.property.fqn">Fqn</a></code> | <code>*string</code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.sagemakerModelPackage.SagemakerModelPackageValidationSpecificationValidationProfilesTransformJobDefinitionTransformOutputOutputReference.property.acceptInput">AcceptInput</a></code> | <code>*string</code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.sagemakerModelPackage.SagemakerModelPackageValidationSpecificationValidationProfilesTransformJobDefinitionTransformOutputOutputReference.property.assembleWithInput">AssembleWithInput</a></code> | <code>*string</code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.sagemakerModelPackage.SagemakerModelPackageValidationSpecificationValidationProfilesTransformJobDefinitionTransformOutputOutputReference.property.kmsKeyIdInput">KmsKeyIdInput</a></code> | <code>*string</code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.sagemakerModelPackage.SagemakerModelPackageValidationSpecificationValidationProfilesTransformJobDefinitionTransformOutputOutputReference.property.s3OutputPathInput">S3OutputPathInput</a></code> | <code>*string</code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.sagemakerModelPackage.SagemakerModelPackageValidationSpecificationValidationProfilesTransformJobDefinitionTransformOutputOutputReference.property.accept">Accept</a></code> | <code>*string</code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.sagemakerModelPackage.SagemakerModelPackageValidationSpecificationValidationProfilesTransformJobDefinitionTransformOutputOutputReference.property.assembleWith">AssembleWith</a></code> | <code>*string</code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.sagemakerModelPackage.SagemakerModelPackageValidationSpecificationValidationProfilesTransformJobDefinitionTransformOutputOutputReference.property.kmsKeyId">KmsKeyId</a></code> | <code>*string</code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.sagemakerModelPackage.SagemakerModelPackageValidationSpecificationValidationProfilesTransformJobDefinitionTransformOutputOutputReference.property.s3OutputPath">S3OutputPath</a></code> | <code>*string</code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.sagemakerModelPackage.SagemakerModelPackageValidationSpecificationValidationProfilesTransformJobDefinitionTransformOutputOutputReference.property.internalValue">InternalValue</a></code> | <code>interface{}</code> | *No description.* |

---

##### `CreationStack`<sup>Required</sup> <a name="CreationStack" id="@cdktn/provider-awscc.sagemakerModelPackage.SagemakerModelPackageValidationSpecificationValidationProfilesTransformJobDefinitionTransformOutputOutputReference.property.creationStack"></a>

```go
func CreationStack() *[]*string
```

- *Type:* *[]*string

The creation stack of this resolvable which will be appended to errors thrown during resolution.

If this returns an empty array the stack will not be attached.

---

##### `Fqn`<sup>Required</sup> <a name="Fqn" id="@cdktn/provider-awscc.sagemakerModelPackage.SagemakerModelPackageValidationSpecificationValidationProfilesTransformJobDefinitionTransformOutputOutputReference.property.fqn"></a>

```go
func Fqn() *string
```

- *Type:* *string

---

##### `AcceptInput`<sup>Optional</sup> <a name="AcceptInput" id="@cdktn/provider-awscc.sagemakerModelPackage.SagemakerModelPackageValidationSpecificationValidationProfilesTransformJobDefinitionTransformOutputOutputReference.property.acceptInput"></a>

```go
func AcceptInput() *string
```

- *Type:* *string

---

##### `AssembleWithInput`<sup>Optional</sup> <a name="AssembleWithInput" id="@cdktn/provider-awscc.sagemakerModelPackage.SagemakerModelPackageValidationSpecificationValidationProfilesTransformJobDefinitionTransformOutputOutputReference.property.assembleWithInput"></a>

```go
func AssembleWithInput() *string
```

- *Type:* *string

---

##### `KmsKeyIdInput`<sup>Optional</sup> <a name="KmsKeyIdInput" id="@cdktn/provider-awscc.sagemakerModelPackage.SagemakerModelPackageValidationSpecificationValidationProfilesTransformJobDefinitionTransformOutputOutputReference.property.kmsKeyIdInput"></a>

```go
func KmsKeyIdInput() *string
```

- *Type:* *string

---

##### `S3OutputPathInput`<sup>Optional</sup> <a name="S3OutputPathInput" id="@cdktn/provider-awscc.sagemakerModelPackage.SagemakerModelPackageValidationSpecificationValidationProfilesTransformJobDefinitionTransformOutputOutputReference.property.s3OutputPathInput"></a>

```go
func S3OutputPathInput() *string
```

- *Type:* *string

---

##### `Accept`<sup>Required</sup> <a name="Accept" id="@cdktn/provider-awscc.sagemakerModelPackage.SagemakerModelPackageValidationSpecificationValidationProfilesTransformJobDefinitionTransformOutputOutputReference.property.accept"></a>

```go
func Accept() *string
```

- *Type:* *string

---

##### `AssembleWith`<sup>Required</sup> <a name="AssembleWith" id="@cdktn/provider-awscc.sagemakerModelPackage.SagemakerModelPackageValidationSpecificationValidationProfilesTransformJobDefinitionTransformOutputOutputReference.property.assembleWith"></a>

```go
func AssembleWith() *string
```

- *Type:* *string

---

##### `KmsKeyId`<sup>Required</sup> <a name="KmsKeyId" id="@cdktn/provider-awscc.sagemakerModelPackage.SagemakerModelPackageValidationSpecificationValidationProfilesTransformJobDefinitionTransformOutputOutputReference.property.kmsKeyId"></a>

```go
func KmsKeyId() *string
```

- *Type:* *string

---

##### `S3OutputPath`<sup>Required</sup> <a name="S3OutputPath" id="@cdktn/provider-awscc.sagemakerModelPackage.SagemakerModelPackageValidationSpecificationValidationProfilesTransformJobDefinitionTransformOutputOutputReference.property.s3OutputPath"></a>

```go
func S3OutputPath() *string
```

- *Type:* *string

---

##### `InternalValue`<sup>Optional</sup> <a name="InternalValue" id="@cdktn/provider-awscc.sagemakerModelPackage.SagemakerModelPackageValidationSpecificationValidationProfilesTransformJobDefinitionTransformOutputOutputReference.property.internalValue"></a>

```go
func InternalValue() interface{}
```

- *Type:* interface{}

---


### SagemakerModelPackageValidationSpecificationValidationProfilesTransformJobDefinitionTransformResourcesOutputReference <a name="SagemakerModelPackageValidationSpecificationValidationProfilesTransformJobDefinitionTransformResourcesOutputReference" id="@cdktn/provider-awscc.sagemakerModelPackage.SagemakerModelPackageValidationSpecificationValidationProfilesTransformJobDefinitionTransformResourcesOutputReference"></a>

#### Initializers <a name="Initializers" id="@cdktn/provider-awscc.sagemakerModelPackage.SagemakerModelPackageValidationSpecificationValidationProfilesTransformJobDefinitionTransformResourcesOutputReference.Initializer"></a>

```go
import "github.com/cdktn-io/cdktn-provider-awscc-go/sagemaker/v3/sagemakermodelpackage"

sagemakermodelpackage.NewSagemakerModelPackageValidationSpecificationValidationProfilesTransformJobDefinitionTransformResourcesOutputReference(terraformResource IInterpolatingParent, terraformAttribute *string) SagemakerModelPackageValidationSpecificationValidationProfilesTransformJobDefinitionTransformResourcesOutputReference
```

| **Name** | **Type** | **Description** |
| --- | --- | --- |
| <code><a href="#@cdktn/provider-awscc.sagemakerModelPackage.SagemakerModelPackageValidationSpecificationValidationProfilesTransformJobDefinitionTransformResourcesOutputReference.Initializer.parameter.terraformResource">terraformResource</a></code> | <code>github.com/open-constructs/cdk-terrain-go/cdktn.IInterpolatingParent</code> | The parent resource. |
| <code><a href="#@cdktn/provider-awscc.sagemakerModelPackage.SagemakerModelPackageValidationSpecificationValidationProfilesTransformJobDefinitionTransformResourcesOutputReference.Initializer.parameter.terraformAttribute">terraformAttribute</a></code> | <code>*string</code> | The attribute on the parent resource this class is referencing. |

---

##### `terraformResource`<sup>Required</sup> <a name="terraformResource" id="@cdktn/provider-awscc.sagemakerModelPackage.SagemakerModelPackageValidationSpecificationValidationProfilesTransformJobDefinitionTransformResourcesOutputReference.Initializer.parameter.terraformResource"></a>

- *Type:* github.com/open-constructs/cdk-terrain-go/cdktn.IInterpolatingParent

The parent resource.

---

##### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-awscc.sagemakerModelPackage.SagemakerModelPackageValidationSpecificationValidationProfilesTransformJobDefinitionTransformResourcesOutputReference.Initializer.parameter.terraformAttribute"></a>

- *Type:* *string

The attribute on the parent resource this class is referencing.

---

#### Methods <a name="Methods" id="Methods"></a>

| **Name** | **Description** |
| --- | --- |
| <code><a href="#@cdktn/provider-awscc.sagemakerModelPackage.SagemakerModelPackageValidationSpecificationValidationProfilesTransformJobDefinitionTransformResourcesOutputReference.computeFqn">ComputeFqn</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.sagemakerModelPackage.SagemakerModelPackageValidationSpecificationValidationProfilesTransformJobDefinitionTransformResourcesOutputReference.getAnyMapAttribute">GetAnyMapAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.sagemakerModelPackage.SagemakerModelPackageValidationSpecificationValidationProfilesTransformJobDefinitionTransformResourcesOutputReference.getBooleanAttribute">GetBooleanAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.sagemakerModelPackage.SagemakerModelPackageValidationSpecificationValidationProfilesTransformJobDefinitionTransformResourcesOutputReference.getBooleanMapAttribute">GetBooleanMapAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.sagemakerModelPackage.SagemakerModelPackageValidationSpecificationValidationProfilesTransformJobDefinitionTransformResourcesOutputReference.getListAttribute">GetListAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.sagemakerModelPackage.SagemakerModelPackageValidationSpecificationValidationProfilesTransformJobDefinitionTransformResourcesOutputReference.getNumberAttribute">GetNumberAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.sagemakerModelPackage.SagemakerModelPackageValidationSpecificationValidationProfilesTransformJobDefinitionTransformResourcesOutputReference.getNumberListAttribute">GetNumberListAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.sagemakerModelPackage.SagemakerModelPackageValidationSpecificationValidationProfilesTransformJobDefinitionTransformResourcesOutputReference.getNumberMapAttribute">GetNumberMapAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.sagemakerModelPackage.SagemakerModelPackageValidationSpecificationValidationProfilesTransformJobDefinitionTransformResourcesOutputReference.getStringAttribute">GetStringAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.sagemakerModelPackage.SagemakerModelPackageValidationSpecificationValidationProfilesTransformJobDefinitionTransformResourcesOutputReference.getStringMapAttribute">GetStringMapAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.sagemakerModelPackage.SagemakerModelPackageValidationSpecificationValidationProfilesTransformJobDefinitionTransformResourcesOutputReference.interpolationForAttribute">InterpolationForAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.sagemakerModelPackage.SagemakerModelPackageValidationSpecificationValidationProfilesTransformJobDefinitionTransformResourcesOutputReference.resolve">Resolve</a></code> | Produce the Token's value at resolution time. |
| <code><a href="#@cdktn/provider-awscc.sagemakerModelPackage.SagemakerModelPackageValidationSpecificationValidationProfilesTransformJobDefinitionTransformResourcesOutputReference.toString">ToString</a></code> | Return a string representation of this resolvable object. |
| <code><a href="#@cdktn/provider-awscc.sagemakerModelPackage.SagemakerModelPackageValidationSpecificationValidationProfilesTransformJobDefinitionTransformResourcesOutputReference.resetInstanceCount">ResetInstanceCount</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.sagemakerModelPackage.SagemakerModelPackageValidationSpecificationValidationProfilesTransformJobDefinitionTransformResourcesOutputReference.resetInstanceType">ResetInstanceType</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.sagemakerModelPackage.SagemakerModelPackageValidationSpecificationValidationProfilesTransformJobDefinitionTransformResourcesOutputReference.resetVolumeKmsKeyId">ResetVolumeKmsKeyId</a></code> | *No description.* |

---

##### `ComputeFqn` <a name="ComputeFqn" id="@cdktn/provider-awscc.sagemakerModelPackage.SagemakerModelPackageValidationSpecificationValidationProfilesTransformJobDefinitionTransformResourcesOutputReference.computeFqn"></a>

```go
func ComputeFqn() *string
```

##### `GetAnyMapAttribute` <a name="GetAnyMapAttribute" id="@cdktn/provider-awscc.sagemakerModelPackage.SagemakerModelPackageValidationSpecificationValidationProfilesTransformJobDefinitionTransformResourcesOutputReference.getAnyMapAttribute"></a>

```go
func GetAnyMapAttribute(terraformAttribute *string) *map[string]interface{}
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-awscc.sagemakerModelPackage.SagemakerModelPackageValidationSpecificationValidationProfilesTransformJobDefinitionTransformResourcesOutputReference.getAnyMapAttribute.parameter.terraformAttribute"></a>

- *Type:* *string

---

##### `GetBooleanAttribute` <a name="GetBooleanAttribute" id="@cdktn/provider-awscc.sagemakerModelPackage.SagemakerModelPackageValidationSpecificationValidationProfilesTransformJobDefinitionTransformResourcesOutputReference.getBooleanAttribute"></a>

```go
func GetBooleanAttribute(terraformAttribute *string) IResolvable
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-awscc.sagemakerModelPackage.SagemakerModelPackageValidationSpecificationValidationProfilesTransformJobDefinitionTransformResourcesOutputReference.getBooleanAttribute.parameter.terraformAttribute"></a>

- *Type:* *string

---

##### `GetBooleanMapAttribute` <a name="GetBooleanMapAttribute" id="@cdktn/provider-awscc.sagemakerModelPackage.SagemakerModelPackageValidationSpecificationValidationProfilesTransformJobDefinitionTransformResourcesOutputReference.getBooleanMapAttribute"></a>

```go
func GetBooleanMapAttribute(terraformAttribute *string) *map[string]*bool
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-awscc.sagemakerModelPackage.SagemakerModelPackageValidationSpecificationValidationProfilesTransformJobDefinitionTransformResourcesOutputReference.getBooleanMapAttribute.parameter.terraformAttribute"></a>

- *Type:* *string

---

##### `GetListAttribute` <a name="GetListAttribute" id="@cdktn/provider-awscc.sagemakerModelPackage.SagemakerModelPackageValidationSpecificationValidationProfilesTransformJobDefinitionTransformResourcesOutputReference.getListAttribute"></a>

```go
func GetListAttribute(terraformAttribute *string) *[]*string
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-awscc.sagemakerModelPackage.SagemakerModelPackageValidationSpecificationValidationProfilesTransformJobDefinitionTransformResourcesOutputReference.getListAttribute.parameter.terraformAttribute"></a>

- *Type:* *string

---

##### `GetNumberAttribute` <a name="GetNumberAttribute" id="@cdktn/provider-awscc.sagemakerModelPackage.SagemakerModelPackageValidationSpecificationValidationProfilesTransformJobDefinitionTransformResourcesOutputReference.getNumberAttribute"></a>

```go
func GetNumberAttribute(terraformAttribute *string) *f64
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-awscc.sagemakerModelPackage.SagemakerModelPackageValidationSpecificationValidationProfilesTransformJobDefinitionTransformResourcesOutputReference.getNumberAttribute.parameter.terraformAttribute"></a>

- *Type:* *string

---

##### `GetNumberListAttribute` <a name="GetNumberListAttribute" id="@cdktn/provider-awscc.sagemakerModelPackage.SagemakerModelPackageValidationSpecificationValidationProfilesTransformJobDefinitionTransformResourcesOutputReference.getNumberListAttribute"></a>

```go
func GetNumberListAttribute(terraformAttribute *string) *[]*f64
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-awscc.sagemakerModelPackage.SagemakerModelPackageValidationSpecificationValidationProfilesTransformJobDefinitionTransformResourcesOutputReference.getNumberListAttribute.parameter.terraformAttribute"></a>

- *Type:* *string

---

##### `GetNumberMapAttribute` <a name="GetNumberMapAttribute" id="@cdktn/provider-awscc.sagemakerModelPackage.SagemakerModelPackageValidationSpecificationValidationProfilesTransformJobDefinitionTransformResourcesOutputReference.getNumberMapAttribute"></a>

```go
func GetNumberMapAttribute(terraformAttribute *string) *map[string]*f64
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-awscc.sagemakerModelPackage.SagemakerModelPackageValidationSpecificationValidationProfilesTransformJobDefinitionTransformResourcesOutputReference.getNumberMapAttribute.parameter.terraformAttribute"></a>

- *Type:* *string

---

##### `GetStringAttribute` <a name="GetStringAttribute" id="@cdktn/provider-awscc.sagemakerModelPackage.SagemakerModelPackageValidationSpecificationValidationProfilesTransformJobDefinitionTransformResourcesOutputReference.getStringAttribute"></a>

```go
func GetStringAttribute(terraformAttribute *string) *string
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-awscc.sagemakerModelPackage.SagemakerModelPackageValidationSpecificationValidationProfilesTransformJobDefinitionTransformResourcesOutputReference.getStringAttribute.parameter.terraformAttribute"></a>

- *Type:* *string

---

##### `GetStringMapAttribute` <a name="GetStringMapAttribute" id="@cdktn/provider-awscc.sagemakerModelPackage.SagemakerModelPackageValidationSpecificationValidationProfilesTransformJobDefinitionTransformResourcesOutputReference.getStringMapAttribute"></a>

```go
func GetStringMapAttribute(terraformAttribute *string) *map[string]*string
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-awscc.sagemakerModelPackage.SagemakerModelPackageValidationSpecificationValidationProfilesTransformJobDefinitionTransformResourcesOutputReference.getStringMapAttribute.parameter.terraformAttribute"></a>

- *Type:* *string

---

##### `InterpolationForAttribute` <a name="InterpolationForAttribute" id="@cdktn/provider-awscc.sagemakerModelPackage.SagemakerModelPackageValidationSpecificationValidationProfilesTransformJobDefinitionTransformResourcesOutputReference.interpolationForAttribute"></a>

```go
func InterpolationForAttribute(property *string) IResolvable
```

###### `property`<sup>Required</sup> <a name="property" id="@cdktn/provider-awscc.sagemakerModelPackage.SagemakerModelPackageValidationSpecificationValidationProfilesTransformJobDefinitionTransformResourcesOutputReference.interpolationForAttribute.parameter.property"></a>

- *Type:* *string

---

##### `Resolve` <a name="Resolve" id="@cdktn/provider-awscc.sagemakerModelPackage.SagemakerModelPackageValidationSpecificationValidationProfilesTransformJobDefinitionTransformResourcesOutputReference.resolve"></a>

```go
func Resolve(_context IResolveContext) interface{}
```

Produce the Token's value at resolution time.

###### `_context`<sup>Required</sup> <a name="_context" id="@cdktn/provider-awscc.sagemakerModelPackage.SagemakerModelPackageValidationSpecificationValidationProfilesTransformJobDefinitionTransformResourcesOutputReference.resolve.parameter._context"></a>

- *Type:* github.com/open-constructs/cdk-terrain-go/cdktn.IResolveContext

---

##### `ToString` <a name="ToString" id="@cdktn/provider-awscc.sagemakerModelPackage.SagemakerModelPackageValidationSpecificationValidationProfilesTransformJobDefinitionTransformResourcesOutputReference.toString"></a>

```go
func ToString() *string
```

Return a string representation of this resolvable object.

Returns a reversible string representation.

##### `ResetInstanceCount` <a name="ResetInstanceCount" id="@cdktn/provider-awscc.sagemakerModelPackage.SagemakerModelPackageValidationSpecificationValidationProfilesTransformJobDefinitionTransformResourcesOutputReference.resetInstanceCount"></a>

```go
func ResetInstanceCount()
```

##### `ResetInstanceType` <a name="ResetInstanceType" id="@cdktn/provider-awscc.sagemakerModelPackage.SagemakerModelPackageValidationSpecificationValidationProfilesTransformJobDefinitionTransformResourcesOutputReference.resetInstanceType"></a>

```go
func ResetInstanceType()
```

##### `ResetVolumeKmsKeyId` <a name="ResetVolumeKmsKeyId" id="@cdktn/provider-awscc.sagemakerModelPackage.SagemakerModelPackageValidationSpecificationValidationProfilesTransformJobDefinitionTransformResourcesOutputReference.resetVolumeKmsKeyId"></a>

```go
func ResetVolumeKmsKeyId()
```


#### Properties <a name="Properties" id="Properties"></a>

| **Name** | **Type** | **Description** |
| --- | --- | --- |
| <code><a href="#@cdktn/provider-awscc.sagemakerModelPackage.SagemakerModelPackageValidationSpecificationValidationProfilesTransformJobDefinitionTransformResourcesOutputReference.property.creationStack">CreationStack</a></code> | <code>*[]*string</code> | The creation stack of this resolvable which will be appended to errors thrown during resolution. |
| <code><a href="#@cdktn/provider-awscc.sagemakerModelPackage.SagemakerModelPackageValidationSpecificationValidationProfilesTransformJobDefinitionTransformResourcesOutputReference.property.fqn">Fqn</a></code> | <code>*string</code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.sagemakerModelPackage.SagemakerModelPackageValidationSpecificationValidationProfilesTransformJobDefinitionTransformResourcesOutputReference.property.instanceCountInput">InstanceCountInput</a></code> | <code>*f64</code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.sagemakerModelPackage.SagemakerModelPackageValidationSpecificationValidationProfilesTransformJobDefinitionTransformResourcesOutputReference.property.instanceTypeInput">InstanceTypeInput</a></code> | <code>*string</code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.sagemakerModelPackage.SagemakerModelPackageValidationSpecificationValidationProfilesTransformJobDefinitionTransformResourcesOutputReference.property.volumeKmsKeyIdInput">VolumeKmsKeyIdInput</a></code> | <code>*string</code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.sagemakerModelPackage.SagemakerModelPackageValidationSpecificationValidationProfilesTransformJobDefinitionTransformResourcesOutputReference.property.instanceCount">InstanceCount</a></code> | <code>*f64</code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.sagemakerModelPackage.SagemakerModelPackageValidationSpecificationValidationProfilesTransformJobDefinitionTransformResourcesOutputReference.property.instanceType">InstanceType</a></code> | <code>*string</code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.sagemakerModelPackage.SagemakerModelPackageValidationSpecificationValidationProfilesTransformJobDefinitionTransformResourcesOutputReference.property.volumeKmsKeyId">VolumeKmsKeyId</a></code> | <code>*string</code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.sagemakerModelPackage.SagemakerModelPackageValidationSpecificationValidationProfilesTransformJobDefinitionTransformResourcesOutputReference.property.internalValue">InternalValue</a></code> | <code>interface{}</code> | *No description.* |

---

##### `CreationStack`<sup>Required</sup> <a name="CreationStack" id="@cdktn/provider-awscc.sagemakerModelPackage.SagemakerModelPackageValidationSpecificationValidationProfilesTransformJobDefinitionTransformResourcesOutputReference.property.creationStack"></a>

```go
func CreationStack() *[]*string
```

- *Type:* *[]*string

The creation stack of this resolvable which will be appended to errors thrown during resolution.

If this returns an empty array the stack will not be attached.

---

##### `Fqn`<sup>Required</sup> <a name="Fqn" id="@cdktn/provider-awscc.sagemakerModelPackage.SagemakerModelPackageValidationSpecificationValidationProfilesTransformJobDefinitionTransformResourcesOutputReference.property.fqn"></a>

```go
func Fqn() *string
```

- *Type:* *string

---

##### `InstanceCountInput`<sup>Optional</sup> <a name="InstanceCountInput" id="@cdktn/provider-awscc.sagemakerModelPackage.SagemakerModelPackageValidationSpecificationValidationProfilesTransformJobDefinitionTransformResourcesOutputReference.property.instanceCountInput"></a>

```go
func InstanceCountInput() *f64
```

- *Type:* *f64

---

##### `InstanceTypeInput`<sup>Optional</sup> <a name="InstanceTypeInput" id="@cdktn/provider-awscc.sagemakerModelPackage.SagemakerModelPackageValidationSpecificationValidationProfilesTransformJobDefinitionTransformResourcesOutputReference.property.instanceTypeInput"></a>

```go
func InstanceTypeInput() *string
```

- *Type:* *string

---

##### `VolumeKmsKeyIdInput`<sup>Optional</sup> <a name="VolumeKmsKeyIdInput" id="@cdktn/provider-awscc.sagemakerModelPackage.SagemakerModelPackageValidationSpecificationValidationProfilesTransformJobDefinitionTransformResourcesOutputReference.property.volumeKmsKeyIdInput"></a>

```go
func VolumeKmsKeyIdInput() *string
```

- *Type:* *string

---

##### `InstanceCount`<sup>Required</sup> <a name="InstanceCount" id="@cdktn/provider-awscc.sagemakerModelPackage.SagemakerModelPackageValidationSpecificationValidationProfilesTransformJobDefinitionTransformResourcesOutputReference.property.instanceCount"></a>

```go
func InstanceCount() *f64
```

- *Type:* *f64

---

##### `InstanceType`<sup>Required</sup> <a name="InstanceType" id="@cdktn/provider-awscc.sagemakerModelPackage.SagemakerModelPackageValidationSpecificationValidationProfilesTransformJobDefinitionTransformResourcesOutputReference.property.instanceType"></a>

```go
func InstanceType() *string
```

- *Type:* *string

---

##### `VolumeKmsKeyId`<sup>Required</sup> <a name="VolumeKmsKeyId" id="@cdktn/provider-awscc.sagemakerModelPackage.SagemakerModelPackageValidationSpecificationValidationProfilesTransformJobDefinitionTransformResourcesOutputReference.property.volumeKmsKeyId"></a>

```go
func VolumeKmsKeyId() *string
```

- *Type:* *string

---

##### `InternalValue`<sup>Optional</sup> <a name="InternalValue" id="@cdktn/provider-awscc.sagemakerModelPackage.SagemakerModelPackageValidationSpecificationValidationProfilesTransformJobDefinitionTransformResourcesOutputReference.property.internalValue"></a>

```go
func InternalValue() interface{}
```

- *Type:* interface{}

---



