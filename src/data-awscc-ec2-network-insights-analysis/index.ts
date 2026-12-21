/**
 * Copyright IBM Corp. 2021, 2026
 * SPDX-License-Identifier: MPL-2.0
 */

// https://registry.terraform.io/providers/hashicorp/awscc/1.112.0/docs/data-sources/ec2_network_insights_analysis
// generated from terraform resource schema

import { Construct } from 'constructs';
import * as cdktn from 'cdktn';

// Configuration

export interface DataAwsccEc2NetworkInsightsAnalysisConfig extends cdktn.TerraformMetaArguments {
  /**
  * Uniquely identifies the resource.
  *
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/awscc/1.112.0/docs/data-sources/ec2_network_insights_analysis#id DataAwsccEc2NetworkInsightsAnalysis#id}
  *
  * Please be aware that the id field is automatically added to all resources in Terraform providers using a Terraform provider SDK version below 2.
  * If you experience problems setting this value it might not be settable. Please take a look at the provider documentation to ensure it should be settable.
  */
  readonly id: string;
}
export interface DataAwsccEc2NetworkInsightsAnalysisAlternatePathHints {
}

export function dataAwsccEc2NetworkInsightsAnalysisAlternatePathHintsToTerraform(struct?: DataAwsccEc2NetworkInsightsAnalysisAlternatePathHints): any {
  if (!cdktn.canInspect(struct) || cdktn.Tokenization.isResolvable(struct)) { return struct; }
  if (cdktn.isComplexElement(struct)) {
    throw new Error("A complex element was used as configuration, this is not supported: https://cdktn.io/docs/concepts/resources#references");
  }
  return {
  }
}


export function dataAwsccEc2NetworkInsightsAnalysisAlternatePathHintsToHclTerraform(struct?: DataAwsccEc2NetworkInsightsAnalysisAlternatePathHints): any {
  if (!cdktn.canInspect(struct) || cdktn.Tokenization.isResolvable(struct)) { return struct; }
  if (cdktn.isComplexElement(struct)) {
    throw new Error("A complex element was used as configuration, this is not supported: https://cdktn.io/docs/concepts/resources#references");
  }
  const attrs = {
  };
  return attrs;
}

export class DataAwsccEc2NetworkInsightsAnalysisAlternatePathHintsOutputReference extends cdktn.ComplexObject {
  private isEmptyObject = false;

  /**
  * @param terraformResource The parent resource
  * @param terraformAttribute The attribute on the parent resource this class is referencing
  * @param complexObjectIndex the index of this item in the list
  * @param complexObjectIsFromSet whether the list is wrapping a set (will add tolist() to be able to access an item via an index)
  */
  public constructor(terraformResource: cdktn.IInterpolatingParent, terraformAttribute: string, complexObjectIndex: number, complexObjectIsFromSet: boolean) {
    super(terraformResource, terraformAttribute, complexObjectIsFromSet, complexObjectIndex);
  }

  public get internalValue(): DataAwsccEc2NetworkInsightsAnalysisAlternatePathHints | undefined {
    let hasAnyValues = this.isEmptyObject;
    const internalValueResult: any = {};
    return hasAnyValues ? internalValueResult : undefined;
  }

  public set internalValue(value: DataAwsccEc2NetworkInsightsAnalysisAlternatePathHints | undefined) {
    if (value === undefined) {
      this.isEmptyObject = false;
    }
    else {
      this.isEmptyObject = Object.keys(value).length === 0;
    }
  }

  // component_arn - computed: true, optional: false, required: false
  public get componentArn() {
    return this.getStringAttribute('component_arn');
  }

  // component_id - computed: true, optional: false, required: false
  public get componentId() {
    return this.getStringAttribute('component_id');
  }
}

export class DataAwsccEc2NetworkInsightsAnalysisAlternatePathHintsList extends cdktn.ComplexList {

  /**
  * @param terraformResource The parent resource
  * @param terraformAttribute The attribute on the parent resource this class is referencing
  * @param wrapsSet whether the list is wrapping a set (will add tolist() to be able to access an item via an index)
  */
  constructor(terraformResource: cdktn.IInterpolatingParent, terraformAttribute: string, wrapsSet: boolean) {
    super(terraformResource, terraformAttribute, wrapsSet);
  }

  /**
  * @param index the index of the item to return
  */
  public get(index: number): DataAwsccEc2NetworkInsightsAnalysisAlternatePathHintsOutputReference {
    return new DataAwsccEc2NetworkInsightsAnalysisAlternatePathHintsOutputReference(this.terraformResource, this.terraformAttribute, index, this.wrapsSet);
  }
}
export interface DataAwsccEc2NetworkInsightsAnalysisExplanationsAcl {
}

export function dataAwsccEc2NetworkInsightsAnalysisExplanationsAclToTerraform(struct?: DataAwsccEc2NetworkInsightsAnalysisExplanationsAcl): any {
  if (!cdktn.canInspect(struct) || cdktn.Tokenization.isResolvable(struct)) { return struct; }
  if (cdktn.isComplexElement(struct)) {
    throw new Error("A complex element was used as configuration, this is not supported: https://cdktn.io/docs/concepts/resources#references");
  }
  return {
  }
}


export function dataAwsccEc2NetworkInsightsAnalysisExplanationsAclToHclTerraform(struct?: DataAwsccEc2NetworkInsightsAnalysisExplanationsAcl): any {
  if (!cdktn.canInspect(struct) || cdktn.Tokenization.isResolvable(struct)) { return struct; }
  if (cdktn.isComplexElement(struct)) {
    throw new Error("A complex element was used as configuration, this is not supported: https://cdktn.io/docs/concepts/resources#references");
  }
  const attrs = {
  };
  return attrs;
}

export class DataAwsccEc2NetworkInsightsAnalysisExplanationsAclOutputReference extends cdktn.ComplexObject {
  private isEmptyObject = false;

  /**
  * @param terraformResource The parent resource
  * @param terraformAttribute The attribute on the parent resource this class is referencing
  */
  public constructor(terraformResource: cdktn.IInterpolatingParent, terraformAttribute: string) {
    super(terraformResource, terraformAttribute, false);
  }

  public get internalValue(): DataAwsccEc2NetworkInsightsAnalysisExplanationsAcl | undefined {
    let hasAnyValues = this.isEmptyObject;
    const internalValueResult: any = {};
    return hasAnyValues ? internalValueResult : undefined;
  }

  public set internalValue(value: DataAwsccEc2NetworkInsightsAnalysisExplanationsAcl | undefined) {
    if (value === undefined) {
      this.isEmptyObject = false;
    }
    else {
      this.isEmptyObject = Object.keys(value).length === 0;
    }
  }

  // arn - computed: true, optional: false, required: false
  public get arn() {
    return this.getStringAttribute('arn');
  }

  // id - computed: true, optional: false, required: false
  public get id() {
    return this.getStringAttribute('id');
  }
}
export interface DataAwsccEc2NetworkInsightsAnalysisExplanationsAclRulePortRange {
}

export function dataAwsccEc2NetworkInsightsAnalysisExplanationsAclRulePortRangeToTerraform(struct?: DataAwsccEc2NetworkInsightsAnalysisExplanationsAclRulePortRange): any {
  if (!cdktn.canInspect(struct) || cdktn.Tokenization.isResolvable(struct)) { return struct; }
  if (cdktn.isComplexElement(struct)) {
    throw new Error("A complex element was used as configuration, this is not supported: https://cdktn.io/docs/concepts/resources#references");
  }
  return {
  }
}


export function dataAwsccEc2NetworkInsightsAnalysisExplanationsAclRulePortRangeToHclTerraform(struct?: DataAwsccEc2NetworkInsightsAnalysisExplanationsAclRulePortRange): any {
  if (!cdktn.canInspect(struct) || cdktn.Tokenization.isResolvable(struct)) { return struct; }
  if (cdktn.isComplexElement(struct)) {
    throw new Error("A complex element was used as configuration, this is not supported: https://cdktn.io/docs/concepts/resources#references");
  }
  const attrs = {
  };
  return attrs;
}

export class DataAwsccEc2NetworkInsightsAnalysisExplanationsAclRulePortRangeOutputReference extends cdktn.ComplexObject {
  private isEmptyObject = false;

  /**
  * @param terraformResource The parent resource
  * @param terraformAttribute The attribute on the parent resource this class is referencing
  */
  public constructor(terraformResource: cdktn.IInterpolatingParent, terraformAttribute: string) {
    super(terraformResource, terraformAttribute, false);
  }

  public get internalValue(): DataAwsccEc2NetworkInsightsAnalysisExplanationsAclRulePortRange | undefined {
    let hasAnyValues = this.isEmptyObject;
    const internalValueResult: any = {};
    return hasAnyValues ? internalValueResult : undefined;
  }

  public set internalValue(value: DataAwsccEc2NetworkInsightsAnalysisExplanationsAclRulePortRange | undefined) {
    if (value === undefined) {
      this.isEmptyObject = false;
    }
    else {
      this.isEmptyObject = Object.keys(value).length === 0;
    }
  }

  // from - computed: true, optional: false, required: false
  public get from() {
    return this.getNumberAttribute('from');
  }

  // to - computed: true, optional: false, required: false
  public get to() {
    return this.getNumberAttribute('to');
  }
}
export interface DataAwsccEc2NetworkInsightsAnalysisExplanationsAclRule {
}

export function dataAwsccEc2NetworkInsightsAnalysisExplanationsAclRuleToTerraform(struct?: DataAwsccEc2NetworkInsightsAnalysisExplanationsAclRule): any {
  if (!cdktn.canInspect(struct) || cdktn.Tokenization.isResolvable(struct)) { return struct; }
  if (cdktn.isComplexElement(struct)) {
    throw new Error("A complex element was used as configuration, this is not supported: https://cdktn.io/docs/concepts/resources#references");
  }
  return {
  }
}


export function dataAwsccEc2NetworkInsightsAnalysisExplanationsAclRuleToHclTerraform(struct?: DataAwsccEc2NetworkInsightsAnalysisExplanationsAclRule): any {
  if (!cdktn.canInspect(struct) || cdktn.Tokenization.isResolvable(struct)) { return struct; }
  if (cdktn.isComplexElement(struct)) {
    throw new Error("A complex element was used as configuration, this is not supported: https://cdktn.io/docs/concepts/resources#references");
  }
  const attrs = {
  };
  return attrs;
}

export class DataAwsccEc2NetworkInsightsAnalysisExplanationsAclRuleOutputReference extends cdktn.ComplexObject {
  private isEmptyObject = false;

  /**
  * @param terraformResource The parent resource
  * @param terraformAttribute The attribute on the parent resource this class is referencing
  */
  public constructor(terraformResource: cdktn.IInterpolatingParent, terraformAttribute: string) {
    super(terraformResource, terraformAttribute, false);
  }

  public get internalValue(): DataAwsccEc2NetworkInsightsAnalysisExplanationsAclRule | undefined {
    let hasAnyValues = this.isEmptyObject;
    const internalValueResult: any = {};
    return hasAnyValues ? internalValueResult : undefined;
  }

  public set internalValue(value: DataAwsccEc2NetworkInsightsAnalysisExplanationsAclRule | undefined) {
    if (value === undefined) {
      this.isEmptyObject = false;
    }
    else {
      this.isEmptyObject = Object.keys(value).length === 0;
    }
  }

  // cidr - computed: true, optional: false, required: false
  public get cidr() {
    return this.getStringAttribute('cidr');
  }

  // egress - computed: true, optional: false, required: false
  public get egress() {
    return this.getBooleanAttribute('egress');
  }

  // port_range - computed: true, optional: false, required: false
  private _portRange = new DataAwsccEc2NetworkInsightsAnalysisExplanationsAclRulePortRangeOutputReference(this, "port_range");
  public get portRange() {
    return this._portRange;
  }

  // protocol - computed: true, optional: false, required: false
  public get protocol() {
    return this.getStringAttribute('protocol');
  }

  // rule_action - computed: true, optional: false, required: false
  public get ruleAction() {
    return this.getStringAttribute('rule_action');
  }

  // rule_number - computed: true, optional: false, required: false
  public get ruleNumber() {
    return this.getNumberAttribute('rule_number');
  }
}
export interface DataAwsccEc2NetworkInsightsAnalysisExplanationsAttachedTo {
}

export function dataAwsccEc2NetworkInsightsAnalysisExplanationsAttachedToToTerraform(struct?: DataAwsccEc2NetworkInsightsAnalysisExplanationsAttachedTo): any {
  return dataAwsccEc2NetworkInsightsAnalysisExplanationsAclToTerraform(struct);
}

export function dataAwsccEc2NetworkInsightsAnalysisExplanationsAttachedToToHclTerraform(struct?: DataAwsccEc2NetworkInsightsAnalysisExplanationsAttachedTo): any {
  return dataAwsccEc2NetworkInsightsAnalysisExplanationsAclToHclTerraform(struct);
}
export interface DataAwsccEc2NetworkInsightsAnalysisExplanationsClassicLoadBalancerListener {
}

export function dataAwsccEc2NetworkInsightsAnalysisExplanationsClassicLoadBalancerListenerToTerraform(struct?: DataAwsccEc2NetworkInsightsAnalysisExplanationsClassicLoadBalancerListener): any {
  if (!cdktn.canInspect(struct) || cdktn.Tokenization.isResolvable(struct)) { return struct; }
  if (cdktn.isComplexElement(struct)) {
    throw new Error("A complex element was used as configuration, this is not supported: https://cdktn.io/docs/concepts/resources#references");
  }
  return {
  }
}


export function dataAwsccEc2NetworkInsightsAnalysisExplanationsClassicLoadBalancerListenerToHclTerraform(struct?: DataAwsccEc2NetworkInsightsAnalysisExplanationsClassicLoadBalancerListener): any {
  if (!cdktn.canInspect(struct) || cdktn.Tokenization.isResolvable(struct)) { return struct; }
  if (cdktn.isComplexElement(struct)) {
    throw new Error("A complex element was used as configuration, this is not supported: https://cdktn.io/docs/concepts/resources#references");
  }
  const attrs = {
  };
  return attrs;
}

export class DataAwsccEc2NetworkInsightsAnalysisExplanationsClassicLoadBalancerListenerOutputReference extends cdktn.ComplexObject {
  private isEmptyObject = false;

  /**
  * @param terraformResource The parent resource
  * @param terraformAttribute The attribute on the parent resource this class is referencing
  */
  public constructor(terraformResource: cdktn.IInterpolatingParent, terraformAttribute: string) {
    super(terraformResource, terraformAttribute, false);
  }

  public get internalValue(): DataAwsccEc2NetworkInsightsAnalysisExplanationsClassicLoadBalancerListener | undefined {
    let hasAnyValues = this.isEmptyObject;
    const internalValueResult: any = {};
    return hasAnyValues ? internalValueResult : undefined;
  }

  public set internalValue(value: DataAwsccEc2NetworkInsightsAnalysisExplanationsClassicLoadBalancerListener | undefined) {
    if (value === undefined) {
      this.isEmptyObject = false;
    }
    else {
      this.isEmptyObject = Object.keys(value).length === 0;
    }
  }

  // instance_port - computed: true, optional: false, required: false
  public get instancePort() {
    return this.getNumberAttribute('instance_port');
  }

  // load_balancer_port - computed: true, optional: false, required: false
  public get loadBalancerPort() {
    return this.getNumberAttribute('load_balancer_port');
  }
}
export interface DataAwsccEc2NetworkInsightsAnalysisExplanationsComponent {
}

export function dataAwsccEc2NetworkInsightsAnalysisExplanationsComponentToTerraform(struct?: DataAwsccEc2NetworkInsightsAnalysisExplanationsComponent): any {
  return dataAwsccEc2NetworkInsightsAnalysisExplanationsAclToTerraform(struct);
}

export function dataAwsccEc2NetworkInsightsAnalysisExplanationsComponentToHclTerraform(struct?: DataAwsccEc2NetworkInsightsAnalysisExplanationsComponent): any {
  return dataAwsccEc2NetworkInsightsAnalysisExplanationsAclToHclTerraform(struct);
}
export interface DataAwsccEc2NetworkInsightsAnalysisExplanationsCustomerGateway {
}

export function dataAwsccEc2NetworkInsightsAnalysisExplanationsCustomerGatewayToTerraform(struct?: DataAwsccEc2NetworkInsightsAnalysisExplanationsCustomerGateway): any {
  return dataAwsccEc2NetworkInsightsAnalysisExplanationsAclToTerraform(struct);
}

export function dataAwsccEc2NetworkInsightsAnalysisExplanationsCustomerGatewayToHclTerraform(struct?: DataAwsccEc2NetworkInsightsAnalysisExplanationsCustomerGateway): any {
  return dataAwsccEc2NetworkInsightsAnalysisExplanationsAclToHclTerraform(struct);
}
export interface DataAwsccEc2NetworkInsightsAnalysisExplanationsDestination {
}

export function dataAwsccEc2NetworkInsightsAnalysisExplanationsDestinationToTerraform(struct?: DataAwsccEc2NetworkInsightsAnalysisExplanationsDestination): any {
  return dataAwsccEc2NetworkInsightsAnalysisExplanationsAclToTerraform(struct);
}

export function dataAwsccEc2NetworkInsightsAnalysisExplanationsDestinationToHclTerraform(struct?: DataAwsccEc2NetworkInsightsAnalysisExplanationsDestination): any {
  return dataAwsccEc2NetworkInsightsAnalysisExplanationsAclToHclTerraform(struct);
}
export interface DataAwsccEc2NetworkInsightsAnalysisExplanationsDestinationVpc {
}

export function dataAwsccEc2NetworkInsightsAnalysisExplanationsDestinationVpcToTerraform(struct?: DataAwsccEc2NetworkInsightsAnalysisExplanationsDestinationVpc): any {
  return dataAwsccEc2NetworkInsightsAnalysisExplanationsAclToTerraform(struct);
}

export function dataAwsccEc2NetworkInsightsAnalysisExplanationsDestinationVpcToHclTerraform(struct?: DataAwsccEc2NetworkInsightsAnalysisExplanationsDestinationVpc): any {
  return dataAwsccEc2NetworkInsightsAnalysisExplanationsAclToHclTerraform(struct);
}
export interface DataAwsccEc2NetworkInsightsAnalysisExplanationsElasticLoadBalancerListener {
}

export function dataAwsccEc2NetworkInsightsAnalysisExplanationsElasticLoadBalancerListenerToTerraform(struct?: DataAwsccEc2NetworkInsightsAnalysisExplanationsElasticLoadBalancerListener): any {
  return dataAwsccEc2NetworkInsightsAnalysisExplanationsAclToTerraform(struct);
}

export function dataAwsccEc2NetworkInsightsAnalysisExplanationsElasticLoadBalancerListenerToHclTerraform(struct?: DataAwsccEc2NetworkInsightsAnalysisExplanationsElasticLoadBalancerListener): any {
  return dataAwsccEc2NetworkInsightsAnalysisExplanationsAclToHclTerraform(struct);
}
export interface DataAwsccEc2NetworkInsightsAnalysisExplanationsIngressRouteTable {
}

export function dataAwsccEc2NetworkInsightsAnalysisExplanationsIngressRouteTableToTerraform(struct?: DataAwsccEc2NetworkInsightsAnalysisExplanationsIngressRouteTable): any {
  return dataAwsccEc2NetworkInsightsAnalysisExplanationsAclToTerraform(struct);
}

export function dataAwsccEc2NetworkInsightsAnalysisExplanationsIngressRouteTableToHclTerraform(struct?: DataAwsccEc2NetworkInsightsAnalysisExplanationsIngressRouteTable): any {
  return dataAwsccEc2NetworkInsightsAnalysisExplanationsAclToHclTerraform(struct);
}
export interface DataAwsccEc2NetworkInsightsAnalysisExplanationsInternetGateway {
}

export function dataAwsccEc2NetworkInsightsAnalysisExplanationsInternetGatewayToTerraform(struct?: DataAwsccEc2NetworkInsightsAnalysisExplanationsInternetGateway): any {
  return dataAwsccEc2NetworkInsightsAnalysisExplanationsAclToTerraform(struct);
}

export function dataAwsccEc2NetworkInsightsAnalysisExplanationsInternetGatewayToHclTerraform(struct?: DataAwsccEc2NetworkInsightsAnalysisExplanationsInternetGateway): any {
  return dataAwsccEc2NetworkInsightsAnalysisExplanationsAclToHclTerraform(struct);
}
export interface DataAwsccEc2NetworkInsightsAnalysisExplanationsLoadBalancerTargetInstance {
}

export function dataAwsccEc2NetworkInsightsAnalysisExplanationsLoadBalancerTargetInstanceToTerraform(struct?: DataAwsccEc2NetworkInsightsAnalysisExplanationsLoadBalancerTargetInstance): any {
  return dataAwsccEc2NetworkInsightsAnalysisExplanationsAclToTerraform(struct);
}

export function dataAwsccEc2NetworkInsightsAnalysisExplanationsLoadBalancerTargetInstanceToHclTerraform(struct?: DataAwsccEc2NetworkInsightsAnalysisExplanationsLoadBalancerTargetInstance): any {
  return dataAwsccEc2NetworkInsightsAnalysisExplanationsAclToHclTerraform(struct);
}
export interface DataAwsccEc2NetworkInsightsAnalysisExplanationsLoadBalancerTarget {
}

export function dataAwsccEc2NetworkInsightsAnalysisExplanationsLoadBalancerTargetToTerraform(struct?: DataAwsccEc2NetworkInsightsAnalysisExplanationsLoadBalancerTarget): any {
  if (!cdktn.canInspect(struct) || cdktn.Tokenization.isResolvable(struct)) { return struct; }
  if (cdktn.isComplexElement(struct)) {
    throw new Error("A complex element was used as configuration, this is not supported: https://cdktn.io/docs/concepts/resources#references");
  }
  return {
  }
}


export function dataAwsccEc2NetworkInsightsAnalysisExplanationsLoadBalancerTargetToHclTerraform(struct?: DataAwsccEc2NetworkInsightsAnalysisExplanationsLoadBalancerTarget): any {
  if (!cdktn.canInspect(struct) || cdktn.Tokenization.isResolvable(struct)) { return struct; }
  if (cdktn.isComplexElement(struct)) {
    throw new Error("A complex element was used as configuration, this is not supported: https://cdktn.io/docs/concepts/resources#references");
  }
  const attrs = {
  };
  return attrs;
}

export class DataAwsccEc2NetworkInsightsAnalysisExplanationsLoadBalancerTargetOutputReference extends cdktn.ComplexObject {
  private isEmptyObject = false;

  /**
  * @param terraformResource The parent resource
  * @param terraformAttribute The attribute on the parent resource this class is referencing
  */
  public constructor(terraformResource: cdktn.IInterpolatingParent, terraformAttribute: string) {
    super(terraformResource, terraformAttribute, false);
  }

  public get internalValue(): DataAwsccEc2NetworkInsightsAnalysisExplanationsLoadBalancerTarget | undefined {
    let hasAnyValues = this.isEmptyObject;
    const internalValueResult: any = {};
    return hasAnyValues ? internalValueResult : undefined;
  }

  public set internalValue(value: DataAwsccEc2NetworkInsightsAnalysisExplanationsLoadBalancerTarget | undefined) {
    if (value === undefined) {
      this.isEmptyObject = false;
    }
    else {
      this.isEmptyObject = Object.keys(value).length === 0;
    }
  }

  // address - computed: true, optional: false, required: false
  public get address() {
    return this.getStringAttribute('address');
  }

  // availability_zone - computed: true, optional: false, required: false
  public get availabilityZone() {
    return this.getStringAttribute('availability_zone');
  }

  // instance - computed: true, optional: false, required: false
  private _instance = new DataAwsccEc2NetworkInsightsAnalysisExplanationsAclOutputReference(this, "instance");
  public get instance() {
    return this._instance;
  }

  // port - computed: true, optional: false, required: false
  public get port() {
    return this.getNumberAttribute('port');
  }
}
export interface DataAwsccEc2NetworkInsightsAnalysisExplanationsLoadBalancerTargetGroup {
}

export function dataAwsccEc2NetworkInsightsAnalysisExplanationsLoadBalancerTargetGroupToTerraform(struct?: DataAwsccEc2NetworkInsightsAnalysisExplanationsLoadBalancerTargetGroup): any {
  return dataAwsccEc2NetworkInsightsAnalysisExplanationsAclToTerraform(struct);
}

export function dataAwsccEc2NetworkInsightsAnalysisExplanationsLoadBalancerTargetGroupToHclTerraform(struct?: DataAwsccEc2NetworkInsightsAnalysisExplanationsLoadBalancerTargetGroup): any {
  return dataAwsccEc2NetworkInsightsAnalysisExplanationsAclToHclTerraform(struct);
}
export interface DataAwsccEc2NetworkInsightsAnalysisExplanationsLoadBalancerTargetGroups {
}

export function dataAwsccEc2NetworkInsightsAnalysisExplanationsLoadBalancerTargetGroupsToTerraform(struct?: DataAwsccEc2NetworkInsightsAnalysisExplanationsLoadBalancerTargetGroups): any {
  return dataAwsccEc2NetworkInsightsAnalysisExplanationsSecurityGroupsToTerraform(struct);
}

export function dataAwsccEc2NetworkInsightsAnalysisExplanationsLoadBalancerTargetGroupsToHclTerraform(struct?: DataAwsccEc2NetworkInsightsAnalysisExplanationsLoadBalancerTargetGroups): any {
  return dataAwsccEc2NetworkInsightsAnalysisExplanationsSecurityGroupsToHclTerraform(struct);
}
export interface DataAwsccEc2NetworkInsightsAnalysisExplanationsNatGateway {
}

export function dataAwsccEc2NetworkInsightsAnalysisExplanationsNatGatewayToTerraform(struct?: DataAwsccEc2NetworkInsightsAnalysisExplanationsNatGateway): any {
  return dataAwsccEc2NetworkInsightsAnalysisExplanationsAclToTerraform(struct);
}

export function dataAwsccEc2NetworkInsightsAnalysisExplanationsNatGatewayToHclTerraform(struct?: DataAwsccEc2NetworkInsightsAnalysisExplanationsNatGateway): any {
  return dataAwsccEc2NetworkInsightsAnalysisExplanationsAclToHclTerraform(struct);
}
export interface DataAwsccEc2NetworkInsightsAnalysisExplanationsNetworkInterface {
}

export function dataAwsccEc2NetworkInsightsAnalysisExplanationsNetworkInterfaceToTerraform(struct?: DataAwsccEc2NetworkInsightsAnalysisExplanationsNetworkInterface): any {
  return dataAwsccEc2NetworkInsightsAnalysisExplanationsAclToTerraform(struct);
}

export function dataAwsccEc2NetworkInsightsAnalysisExplanationsNetworkInterfaceToHclTerraform(struct?: DataAwsccEc2NetworkInsightsAnalysisExplanationsNetworkInterface): any {
  return dataAwsccEc2NetworkInsightsAnalysisExplanationsAclToHclTerraform(struct);
}
export interface DataAwsccEc2NetworkInsightsAnalysisExplanationsPortRanges {
}

export function dataAwsccEc2NetworkInsightsAnalysisExplanationsPortRangesToTerraform(struct?: DataAwsccEc2NetworkInsightsAnalysisExplanationsPortRanges): any {
  if (!cdktn.canInspect(struct) || cdktn.Tokenization.isResolvable(struct)) { return struct; }
  if (cdktn.isComplexElement(struct)) {
    throw new Error("A complex element was used as configuration, this is not supported: https://cdktn.io/docs/concepts/resources#references");
  }
  return {
  }
}


export function dataAwsccEc2NetworkInsightsAnalysisExplanationsPortRangesToHclTerraform(struct?: DataAwsccEc2NetworkInsightsAnalysisExplanationsPortRanges): any {
  if (!cdktn.canInspect(struct) || cdktn.Tokenization.isResolvable(struct)) { return struct; }
  if (cdktn.isComplexElement(struct)) {
    throw new Error("A complex element was used as configuration, this is not supported: https://cdktn.io/docs/concepts/resources#references");
  }
  const attrs = {
  };
  return attrs;
}

export class DataAwsccEc2NetworkInsightsAnalysisExplanationsPortRangesOutputReference extends cdktn.ComplexObject {
  private isEmptyObject = false;

  /**
  * @param terraformResource The parent resource
  * @param terraformAttribute The attribute on the parent resource this class is referencing
  * @param complexObjectIndex the index of this item in the list
  * @param complexObjectIsFromSet whether the list is wrapping a set (will add tolist() to be able to access an item via an index)
  */
  public constructor(terraformResource: cdktn.IInterpolatingParent, terraformAttribute: string, complexObjectIndex: number, complexObjectIsFromSet: boolean) {
    super(terraformResource, terraformAttribute, complexObjectIsFromSet, complexObjectIndex);
  }

  public get internalValue(): DataAwsccEc2NetworkInsightsAnalysisExplanationsPortRanges | undefined {
    let hasAnyValues = this.isEmptyObject;
    const internalValueResult: any = {};
    return hasAnyValues ? internalValueResult : undefined;
  }

  public set internalValue(value: DataAwsccEc2NetworkInsightsAnalysisExplanationsPortRanges | undefined) {
    if (value === undefined) {
      this.isEmptyObject = false;
    }
    else {
      this.isEmptyObject = Object.keys(value).length === 0;
    }
  }

  // from - computed: true, optional: false, required: false
  public get from() {
    return this.getNumberAttribute('from');
  }

  // to - computed: true, optional: false, required: false
  public get to() {
    return this.getNumberAttribute('to');
  }
}

export class DataAwsccEc2NetworkInsightsAnalysisExplanationsPortRangesList extends cdktn.ComplexList {

  /**
  * @param terraformResource The parent resource
  * @param terraformAttribute The attribute on the parent resource this class is referencing
  * @param wrapsSet whether the list is wrapping a set (will add tolist() to be able to access an item via an index)
  */
  constructor(terraformResource: cdktn.IInterpolatingParent, terraformAttribute: string, wrapsSet: boolean) {
    super(terraformResource, terraformAttribute, wrapsSet);
  }

  /**
  * @param index the index of the item to return
  */
  public get(index: number): DataAwsccEc2NetworkInsightsAnalysisExplanationsPortRangesOutputReference {
    return new DataAwsccEc2NetworkInsightsAnalysisExplanationsPortRangesOutputReference(this.terraformResource, this.terraformAttribute, index, this.wrapsSet);
  }
}
export interface DataAwsccEc2NetworkInsightsAnalysisExplanationsPrefixListStruct {
}

export function dataAwsccEc2NetworkInsightsAnalysisExplanationsPrefixListStructToTerraform(struct?: DataAwsccEc2NetworkInsightsAnalysisExplanationsPrefixListStruct): any {
  return dataAwsccEc2NetworkInsightsAnalysisExplanationsAclToTerraform(struct);
}

export function dataAwsccEc2NetworkInsightsAnalysisExplanationsPrefixListStructToHclTerraform(struct?: DataAwsccEc2NetworkInsightsAnalysisExplanationsPrefixListStruct): any {
  return dataAwsccEc2NetworkInsightsAnalysisExplanationsAclToHclTerraform(struct);
}
export interface DataAwsccEc2NetworkInsightsAnalysisExplanationsRouteTable {
}

export function dataAwsccEc2NetworkInsightsAnalysisExplanationsRouteTableToTerraform(struct?: DataAwsccEc2NetworkInsightsAnalysisExplanationsRouteTable): any {
  return dataAwsccEc2NetworkInsightsAnalysisExplanationsAclToTerraform(struct);
}

export function dataAwsccEc2NetworkInsightsAnalysisExplanationsRouteTableToHclTerraform(struct?: DataAwsccEc2NetworkInsightsAnalysisExplanationsRouteTable): any {
  return dataAwsccEc2NetworkInsightsAnalysisExplanationsAclToHclTerraform(struct);
}
export interface DataAwsccEc2NetworkInsightsAnalysisExplanationsRouteTableRoute {
}

export function dataAwsccEc2NetworkInsightsAnalysisExplanationsRouteTableRouteToTerraform(struct?: DataAwsccEc2NetworkInsightsAnalysisExplanationsRouteTableRoute): any {
  if (!cdktn.canInspect(struct) || cdktn.Tokenization.isResolvable(struct)) { return struct; }
  if (cdktn.isComplexElement(struct)) {
    throw new Error("A complex element was used as configuration, this is not supported: https://cdktn.io/docs/concepts/resources#references");
  }
  return {
  }
}


export function dataAwsccEc2NetworkInsightsAnalysisExplanationsRouteTableRouteToHclTerraform(struct?: DataAwsccEc2NetworkInsightsAnalysisExplanationsRouteTableRoute): any {
  if (!cdktn.canInspect(struct) || cdktn.Tokenization.isResolvable(struct)) { return struct; }
  if (cdktn.isComplexElement(struct)) {
    throw new Error("A complex element was used as configuration, this is not supported: https://cdktn.io/docs/concepts/resources#references");
  }
  const attrs = {
  };
  return attrs;
}

export class DataAwsccEc2NetworkInsightsAnalysisExplanationsRouteTableRouteOutputReference extends cdktn.ComplexObject {
  private isEmptyObject = false;

  /**
  * @param terraformResource The parent resource
  * @param terraformAttribute The attribute on the parent resource this class is referencing
  */
  public constructor(terraformResource: cdktn.IInterpolatingParent, terraformAttribute: string) {
    super(terraformResource, terraformAttribute, false);
  }

  public get internalValue(): DataAwsccEc2NetworkInsightsAnalysisExplanationsRouteTableRoute | undefined {
    let hasAnyValues = this.isEmptyObject;
    const internalValueResult: any = {};
    return hasAnyValues ? internalValueResult : undefined;
  }

  public set internalValue(value: DataAwsccEc2NetworkInsightsAnalysisExplanationsRouteTableRoute | undefined) {
    if (value === undefined) {
      this.isEmptyObject = false;
    }
    else {
      this.isEmptyObject = Object.keys(value).length === 0;
    }
  }

  // destination_cidr - computed: true, optional: false, required: false
  public get destinationCidr() {
    return this.getStringAttribute('destination_cidr');
  }

  // destination_prefix_list_id - computed: true, optional: false, required: false
  public get destinationPrefixListId() {
    return this.getStringAttribute('destination_prefix_list_id');
  }

  // egress_only_internet_gateway_id - computed: true, optional: false, required: false
  public get egressOnlyInternetGatewayId() {
    return this.getStringAttribute('egress_only_internet_gateway_id');
  }

  // gateway_id - computed: true, optional: false, required: false
  public get gatewayId() {
    return this.getStringAttribute('gateway_id');
  }

  // instance_id - computed: true, optional: false, required: false
  public get instanceId() {
    return this.getStringAttribute('instance_id');
  }

  // nat_gateway_id - computed: true, optional: false, required: false
  public get natGatewayId() {
    return this.getStringAttribute('nat_gateway_id');
  }

  // network_interface_id - computed: true, optional: false, required: false
  public get networkInterfaceId() {
    return this.getStringAttribute('network_interface_id');
  }

  // origin - computed: true, optional: false, required: false
  public get origin() {
    return this.getStringAttribute('origin');
  }

  // transit_gateway_id - computed: true, optional: false, required: false
  public get transitGatewayId() {
    return this.getStringAttribute('transit_gateway_id');
  }

  // vpc_peering_connection_id - computed: true, optional: false, required: false
  public get vpcPeeringConnectionId() {
    return this.getStringAttribute('vpc_peering_connection_id');
  }
}
export interface DataAwsccEc2NetworkInsightsAnalysisExplanationsSecurityGroup {
}

export function dataAwsccEc2NetworkInsightsAnalysisExplanationsSecurityGroupToTerraform(struct?: DataAwsccEc2NetworkInsightsAnalysisExplanationsSecurityGroup): any {
  return dataAwsccEc2NetworkInsightsAnalysisExplanationsAclToTerraform(struct);
}

export function dataAwsccEc2NetworkInsightsAnalysisExplanationsSecurityGroupToHclTerraform(struct?: DataAwsccEc2NetworkInsightsAnalysisExplanationsSecurityGroup): any {
  return dataAwsccEc2NetworkInsightsAnalysisExplanationsAclToHclTerraform(struct);
}
export interface DataAwsccEc2NetworkInsightsAnalysisExplanationsSecurityGroupRulePortRange {
}

export function dataAwsccEc2NetworkInsightsAnalysisExplanationsSecurityGroupRulePortRangeToTerraform(struct?: DataAwsccEc2NetworkInsightsAnalysisExplanationsSecurityGroupRulePortRange): any {
  return dataAwsccEc2NetworkInsightsAnalysisExplanationsAclRulePortRangeToTerraform(struct);
}

export function dataAwsccEc2NetworkInsightsAnalysisExplanationsSecurityGroupRulePortRangeToHclTerraform(struct?: DataAwsccEc2NetworkInsightsAnalysisExplanationsSecurityGroupRulePortRange): any {
  return dataAwsccEc2NetworkInsightsAnalysisExplanationsAclRulePortRangeToHclTerraform(struct);
}
export interface DataAwsccEc2NetworkInsightsAnalysisExplanationsSecurityGroupRule {
}

export function dataAwsccEc2NetworkInsightsAnalysisExplanationsSecurityGroupRuleToTerraform(struct?: DataAwsccEc2NetworkInsightsAnalysisExplanationsSecurityGroupRule): any {
  if (!cdktn.canInspect(struct) || cdktn.Tokenization.isResolvable(struct)) { return struct; }
  if (cdktn.isComplexElement(struct)) {
    throw new Error("A complex element was used as configuration, this is not supported: https://cdktn.io/docs/concepts/resources#references");
  }
  return {
  }
}


export function dataAwsccEc2NetworkInsightsAnalysisExplanationsSecurityGroupRuleToHclTerraform(struct?: DataAwsccEc2NetworkInsightsAnalysisExplanationsSecurityGroupRule): any {
  if (!cdktn.canInspect(struct) || cdktn.Tokenization.isResolvable(struct)) { return struct; }
  if (cdktn.isComplexElement(struct)) {
    throw new Error("A complex element was used as configuration, this is not supported: https://cdktn.io/docs/concepts/resources#references");
  }
  const attrs = {
  };
  return attrs;
}

export class DataAwsccEc2NetworkInsightsAnalysisExplanationsSecurityGroupRuleOutputReference extends cdktn.ComplexObject {
  private isEmptyObject = false;

  /**
  * @param terraformResource The parent resource
  * @param terraformAttribute The attribute on the parent resource this class is referencing
  */
  public constructor(terraformResource: cdktn.IInterpolatingParent, terraformAttribute: string) {
    super(terraformResource, terraformAttribute, false);
  }

  public get internalValue(): DataAwsccEc2NetworkInsightsAnalysisExplanationsSecurityGroupRule | undefined {
    let hasAnyValues = this.isEmptyObject;
    const internalValueResult: any = {};
    return hasAnyValues ? internalValueResult : undefined;
  }

  public set internalValue(value: DataAwsccEc2NetworkInsightsAnalysisExplanationsSecurityGroupRule | undefined) {
    if (value === undefined) {
      this.isEmptyObject = false;
    }
    else {
      this.isEmptyObject = Object.keys(value).length === 0;
    }
  }

  // cidr - computed: true, optional: false, required: false
  public get cidr() {
    return this.getStringAttribute('cidr');
  }

  // direction - computed: true, optional: false, required: false
  public get direction() {
    return this.getStringAttribute('direction');
  }

  // port_range - computed: true, optional: false, required: false
  private _portRange = new DataAwsccEc2NetworkInsightsAnalysisExplanationsAclRulePortRangeOutputReference(this, "port_range");
  public get portRange() {
    return this._portRange;
  }

  // prefix_list_id - computed: true, optional: false, required: false
  public get prefixListId() {
    return this.getStringAttribute('prefix_list_id');
  }

  // protocol - computed: true, optional: false, required: false
  public get protocol() {
    return this.getStringAttribute('protocol');
  }

  // security_group_id - computed: true, optional: false, required: false
  public get securityGroupId() {
    return this.getStringAttribute('security_group_id');
  }
}
export interface DataAwsccEc2NetworkInsightsAnalysisExplanationsSecurityGroups {
}

export function dataAwsccEc2NetworkInsightsAnalysisExplanationsSecurityGroupsToTerraform(struct?: DataAwsccEc2NetworkInsightsAnalysisExplanationsSecurityGroups): any {
  if (!cdktn.canInspect(struct) || cdktn.Tokenization.isResolvable(struct)) { return struct; }
  if (cdktn.isComplexElement(struct)) {
    throw new Error("A complex element was used as configuration, this is not supported: https://cdktn.io/docs/concepts/resources#references");
  }
  return {
  }
}


export function dataAwsccEc2NetworkInsightsAnalysisExplanationsSecurityGroupsToHclTerraform(struct?: DataAwsccEc2NetworkInsightsAnalysisExplanationsSecurityGroups): any {
  if (!cdktn.canInspect(struct) || cdktn.Tokenization.isResolvable(struct)) { return struct; }
  if (cdktn.isComplexElement(struct)) {
    throw new Error("A complex element was used as configuration, this is not supported: https://cdktn.io/docs/concepts/resources#references");
  }
  const attrs = {
  };
  return attrs;
}

export class DataAwsccEc2NetworkInsightsAnalysisExplanationsSecurityGroupsOutputReference extends cdktn.ComplexObject {
  private isEmptyObject = false;

  /**
  * @param terraformResource The parent resource
  * @param terraformAttribute The attribute on the parent resource this class is referencing
  * @param complexObjectIndex the index of this item in the list
  * @param complexObjectIsFromSet whether the list is wrapping a set (will add tolist() to be able to access an item via an index)
  */
  public constructor(terraformResource: cdktn.IInterpolatingParent, terraformAttribute: string, complexObjectIndex: number, complexObjectIsFromSet: boolean) {
    super(terraformResource, terraformAttribute, complexObjectIsFromSet, complexObjectIndex);
  }

  public get internalValue(): DataAwsccEc2NetworkInsightsAnalysisExplanationsSecurityGroups | undefined {
    let hasAnyValues = this.isEmptyObject;
    const internalValueResult: any = {};
    return hasAnyValues ? internalValueResult : undefined;
  }

  public set internalValue(value: DataAwsccEc2NetworkInsightsAnalysisExplanationsSecurityGroups | undefined) {
    if (value === undefined) {
      this.isEmptyObject = false;
    }
    else {
      this.isEmptyObject = Object.keys(value).length === 0;
    }
  }

  // arn - computed: true, optional: false, required: false
  public get arn() {
    return this.getStringAttribute('arn');
  }

  // id - computed: true, optional: false, required: false
  public get id() {
    return this.getStringAttribute('id');
  }
}

export class DataAwsccEc2NetworkInsightsAnalysisExplanationsSecurityGroupsList extends cdktn.ComplexList {

  /**
  * @param terraformResource The parent resource
  * @param terraformAttribute The attribute on the parent resource this class is referencing
  * @param wrapsSet whether the list is wrapping a set (will add tolist() to be able to access an item via an index)
  */
  constructor(terraformResource: cdktn.IInterpolatingParent, terraformAttribute: string, wrapsSet: boolean) {
    super(terraformResource, terraformAttribute, wrapsSet);
  }

  /**
  * @param index the index of the item to return
  */
  public get(index: number): DataAwsccEc2NetworkInsightsAnalysisExplanationsSecurityGroupsOutputReference {
    return new DataAwsccEc2NetworkInsightsAnalysisExplanationsSecurityGroupsOutputReference(this.terraformResource, this.terraformAttribute, index, this.wrapsSet);
  }
}
export interface DataAwsccEc2NetworkInsightsAnalysisExplanationsSourceVpc {
}

export function dataAwsccEc2NetworkInsightsAnalysisExplanationsSourceVpcToTerraform(struct?: DataAwsccEc2NetworkInsightsAnalysisExplanationsSourceVpc): any {
  return dataAwsccEc2NetworkInsightsAnalysisExplanationsAclToTerraform(struct);
}

export function dataAwsccEc2NetworkInsightsAnalysisExplanationsSourceVpcToHclTerraform(struct?: DataAwsccEc2NetworkInsightsAnalysisExplanationsSourceVpc): any {
  return dataAwsccEc2NetworkInsightsAnalysisExplanationsAclToHclTerraform(struct);
}
export interface DataAwsccEc2NetworkInsightsAnalysisExplanationsSubnet {
}

export function dataAwsccEc2NetworkInsightsAnalysisExplanationsSubnetToTerraform(struct?: DataAwsccEc2NetworkInsightsAnalysisExplanationsSubnet): any {
  return dataAwsccEc2NetworkInsightsAnalysisExplanationsAclToTerraform(struct);
}

export function dataAwsccEc2NetworkInsightsAnalysisExplanationsSubnetToHclTerraform(struct?: DataAwsccEc2NetworkInsightsAnalysisExplanationsSubnet): any {
  return dataAwsccEc2NetworkInsightsAnalysisExplanationsAclToHclTerraform(struct);
}
export interface DataAwsccEc2NetworkInsightsAnalysisExplanationsSubnetRouteTable {
}

export function dataAwsccEc2NetworkInsightsAnalysisExplanationsSubnetRouteTableToTerraform(struct?: DataAwsccEc2NetworkInsightsAnalysisExplanationsSubnetRouteTable): any {
  return dataAwsccEc2NetworkInsightsAnalysisExplanationsAclToTerraform(struct);
}

export function dataAwsccEc2NetworkInsightsAnalysisExplanationsSubnetRouteTableToHclTerraform(struct?: DataAwsccEc2NetworkInsightsAnalysisExplanationsSubnetRouteTable): any {
  return dataAwsccEc2NetworkInsightsAnalysisExplanationsAclToHclTerraform(struct);
}
export interface DataAwsccEc2NetworkInsightsAnalysisExplanationsVpc {
}

export function dataAwsccEc2NetworkInsightsAnalysisExplanationsVpcToTerraform(struct?: DataAwsccEc2NetworkInsightsAnalysisExplanationsVpc): any {
  return dataAwsccEc2NetworkInsightsAnalysisExplanationsAclToTerraform(struct);
}

export function dataAwsccEc2NetworkInsightsAnalysisExplanationsVpcToHclTerraform(struct?: DataAwsccEc2NetworkInsightsAnalysisExplanationsVpc): any {
  return dataAwsccEc2NetworkInsightsAnalysisExplanationsAclToHclTerraform(struct);
}
export interface DataAwsccEc2NetworkInsightsAnalysisExplanationsVpcEndpoint {
}

export function dataAwsccEc2NetworkInsightsAnalysisExplanationsVpcEndpointToTerraform(struct?: DataAwsccEc2NetworkInsightsAnalysisExplanationsVpcEndpoint): any {
  return dataAwsccEc2NetworkInsightsAnalysisExplanationsAclToTerraform(struct);
}

export function dataAwsccEc2NetworkInsightsAnalysisExplanationsVpcEndpointToHclTerraform(struct?: DataAwsccEc2NetworkInsightsAnalysisExplanationsVpcEndpoint): any {
  return dataAwsccEc2NetworkInsightsAnalysisExplanationsAclToHclTerraform(struct);
}
export interface DataAwsccEc2NetworkInsightsAnalysisExplanationsVpcPeeringConnection {
}

export function dataAwsccEc2NetworkInsightsAnalysisExplanationsVpcPeeringConnectionToTerraform(struct?: DataAwsccEc2NetworkInsightsAnalysisExplanationsVpcPeeringConnection): any {
  return dataAwsccEc2NetworkInsightsAnalysisExplanationsAclToTerraform(struct);
}

export function dataAwsccEc2NetworkInsightsAnalysisExplanationsVpcPeeringConnectionToHclTerraform(struct?: DataAwsccEc2NetworkInsightsAnalysisExplanationsVpcPeeringConnection): any {
  return dataAwsccEc2NetworkInsightsAnalysisExplanationsAclToHclTerraform(struct);
}
export interface DataAwsccEc2NetworkInsightsAnalysisExplanationsVpnConnection {
}

export function dataAwsccEc2NetworkInsightsAnalysisExplanationsVpnConnectionToTerraform(struct?: DataAwsccEc2NetworkInsightsAnalysisExplanationsVpnConnection): any {
  return dataAwsccEc2NetworkInsightsAnalysisExplanationsAclToTerraform(struct);
}

export function dataAwsccEc2NetworkInsightsAnalysisExplanationsVpnConnectionToHclTerraform(struct?: DataAwsccEc2NetworkInsightsAnalysisExplanationsVpnConnection): any {
  return dataAwsccEc2NetworkInsightsAnalysisExplanationsAclToHclTerraform(struct);
}
export interface DataAwsccEc2NetworkInsightsAnalysisExplanationsVpnGateway {
}

export function dataAwsccEc2NetworkInsightsAnalysisExplanationsVpnGatewayToTerraform(struct?: DataAwsccEc2NetworkInsightsAnalysisExplanationsVpnGateway): any {
  return dataAwsccEc2NetworkInsightsAnalysisExplanationsAclToTerraform(struct);
}

export function dataAwsccEc2NetworkInsightsAnalysisExplanationsVpnGatewayToHclTerraform(struct?: DataAwsccEc2NetworkInsightsAnalysisExplanationsVpnGateway): any {
  return dataAwsccEc2NetworkInsightsAnalysisExplanationsAclToHclTerraform(struct);
}
export interface DataAwsccEc2NetworkInsightsAnalysisExplanations {
}

export function dataAwsccEc2NetworkInsightsAnalysisExplanationsToTerraform(struct?: DataAwsccEc2NetworkInsightsAnalysisExplanations): any {
  if (!cdktn.canInspect(struct) || cdktn.Tokenization.isResolvable(struct)) { return struct; }
  if (cdktn.isComplexElement(struct)) {
    throw new Error("A complex element was used as configuration, this is not supported: https://cdktn.io/docs/concepts/resources#references");
  }
  return {
  }
}


export function dataAwsccEc2NetworkInsightsAnalysisExplanationsToHclTerraform(struct?: DataAwsccEc2NetworkInsightsAnalysisExplanations): any {
  if (!cdktn.canInspect(struct) || cdktn.Tokenization.isResolvable(struct)) { return struct; }
  if (cdktn.isComplexElement(struct)) {
    throw new Error("A complex element was used as configuration, this is not supported: https://cdktn.io/docs/concepts/resources#references");
  }
  const attrs = {
  };
  return attrs;
}

export class DataAwsccEc2NetworkInsightsAnalysisExplanationsOutputReference extends cdktn.ComplexObject {
  private isEmptyObject = false;

  /**
  * @param terraformResource The parent resource
  * @param terraformAttribute The attribute on the parent resource this class is referencing
  * @param complexObjectIndex the index of this item in the list
  * @param complexObjectIsFromSet whether the list is wrapping a set (will add tolist() to be able to access an item via an index)
  */
  public constructor(terraformResource: cdktn.IInterpolatingParent, terraformAttribute: string, complexObjectIndex: number, complexObjectIsFromSet: boolean) {
    super(terraformResource, terraformAttribute, complexObjectIsFromSet, complexObjectIndex);
  }

  public get internalValue(): DataAwsccEc2NetworkInsightsAnalysisExplanations | undefined {
    let hasAnyValues = this.isEmptyObject;
    const internalValueResult: any = {};
    return hasAnyValues ? internalValueResult : undefined;
  }

  public set internalValue(value: DataAwsccEc2NetworkInsightsAnalysisExplanations | undefined) {
    if (value === undefined) {
      this.isEmptyObject = false;
    }
    else {
      this.isEmptyObject = Object.keys(value).length === 0;
    }
  }

  // acl - computed: true, optional: false, required: false
  private _acl = new DataAwsccEc2NetworkInsightsAnalysisExplanationsAclOutputReference(this, "acl");
  public get acl() {
    return this._acl;
  }

  // acl_rule - computed: true, optional: false, required: false
  private _aclRule = new DataAwsccEc2NetworkInsightsAnalysisExplanationsAclRuleOutputReference(this, "acl_rule");
  public get aclRule() {
    return this._aclRule;
  }

  // address - computed: true, optional: false, required: false
  public get address() {
    return this.getStringAttribute('address');
  }

  // addresses - computed: true, optional: false, required: false
  public get addresses() {
    return this.getListAttribute('addresses');
  }

  // attached_to - computed: true, optional: false, required: false
  private _attachedTo = new DataAwsccEc2NetworkInsightsAnalysisExplanationsAclOutputReference(this, "attached_to");
  public get attachedTo() {
    return this._attachedTo;
  }

  // availability_zones - computed: true, optional: false, required: false
  public get availabilityZones() {
    return this.getListAttribute('availability_zones');
  }

  // cidrs - computed: true, optional: false, required: false
  public get cidrs() {
    return this.getListAttribute('cidrs');
  }

  // classic_load_balancer_listener - computed: true, optional: false, required: false
  private _classicLoadBalancerListener = new DataAwsccEc2NetworkInsightsAnalysisExplanationsClassicLoadBalancerListenerOutputReference(this, "classic_load_balancer_listener");
  public get classicLoadBalancerListener() {
    return this._classicLoadBalancerListener;
  }

  // component - computed: true, optional: false, required: false
  private _component = new DataAwsccEc2NetworkInsightsAnalysisExplanationsAclOutputReference(this, "component");
  public get component() {
    return this._component;
  }

  // customer_gateway - computed: true, optional: false, required: false
  private _customerGateway = new DataAwsccEc2NetworkInsightsAnalysisExplanationsAclOutputReference(this, "customer_gateway");
  public get customerGateway() {
    return this._customerGateway;
  }

  // destination - computed: true, optional: false, required: false
  private _destination = new DataAwsccEc2NetworkInsightsAnalysisExplanationsAclOutputReference(this, "destination");
  public get destination() {
    return this._destination;
  }

  // destination_vpc - computed: true, optional: false, required: false
  private _destinationVpc = new DataAwsccEc2NetworkInsightsAnalysisExplanationsAclOutputReference(this, "destination_vpc");
  public get destinationVpc() {
    return this._destinationVpc;
  }

  // direction - computed: true, optional: false, required: false
  public get direction() {
    return this.getStringAttribute('direction');
  }

  // elastic_load_balancer_listener - computed: true, optional: false, required: false
  private _elasticLoadBalancerListener = new DataAwsccEc2NetworkInsightsAnalysisExplanationsAclOutputReference(this, "elastic_load_balancer_listener");
  public get elasticLoadBalancerListener() {
    return this._elasticLoadBalancerListener;
  }

  // explanation_code - computed: true, optional: false, required: false
  public get explanationCode() {
    return this.getStringAttribute('explanation_code');
  }

  // ingress_route_table - computed: true, optional: false, required: false
  private _ingressRouteTable = new DataAwsccEc2NetworkInsightsAnalysisExplanationsAclOutputReference(this, "ingress_route_table");
  public get ingressRouteTable() {
    return this._ingressRouteTable;
  }

  // internet_gateway - computed: true, optional: false, required: false
  private _internetGateway = new DataAwsccEc2NetworkInsightsAnalysisExplanationsAclOutputReference(this, "internet_gateway");
  public get internetGateway() {
    return this._internetGateway;
  }

  // load_balancer_arn - computed: true, optional: false, required: false
  public get loadBalancerArn() {
    return this.getStringAttribute('load_balancer_arn');
  }

  // load_balancer_listener_port - computed: true, optional: false, required: false
  public get loadBalancerListenerPort() {
    return this.getNumberAttribute('load_balancer_listener_port');
  }

  // load_balancer_target - computed: true, optional: false, required: false
  private _loadBalancerTarget = new DataAwsccEc2NetworkInsightsAnalysisExplanationsLoadBalancerTargetOutputReference(this, "load_balancer_target");
  public get loadBalancerTarget() {
    return this._loadBalancerTarget;
  }

  // load_balancer_target_group - computed: true, optional: false, required: false
  private _loadBalancerTargetGroup = new DataAwsccEc2NetworkInsightsAnalysisExplanationsAclOutputReference(this, "load_balancer_target_group");
  public get loadBalancerTargetGroup() {
    return this._loadBalancerTargetGroup;
  }

  // load_balancer_target_groups - computed: true, optional: false, required: false
  private _loadBalancerTargetGroups = new DataAwsccEc2NetworkInsightsAnalysisExplanationsSecurityGroupsList(this, "load_balancer_target_groups", false);
  public get loadBalancerTargetGroups() {
    return this._loadBalancerTargetGroups;
  }

  // load_balancer_target_port - computed: true, optional: false, required: false
  public get loadBalancerTargetPort() {
    return this.getNumberAttribute('load_balancer_target_port');
  }

  // missing_component - computed: true, optional: false, required: false
  public get missingComponent() {
    return this.getStringAttribute('missing_component');
  }

  // nat_gateway - computed: true, optional: false, required: false
  private _natGateway = new DataAwsccEc2NetworkInsightsAnalysisExplanationsAclOutputReference(this, "nat_gateway");
  public get natGateway() {
    return this._natGateway;
  }

  // network_interface - computed: true, optional: false, required: false
  private _networkInterface = new DataAwsccEc2NetworkInsightsAnalysisExplanationsAclOutputReference(this, "network_interface");
  public get networkInterface() {
    return this._networkInterface;
  }

  // packet_field - computed: true, optional: false, required: false
  public get packetField() {
    return this.getStringAttribute('packet_field');
  }

  // port - computed: true, optional: false, required: false
  public get port() {
    return this.getNumberAttribute('port');
  }

  // port_ranges - computed: true, optional: false, required: false
  private _portRanges = new DataAwsccEc2NetworkInsightsAnalysisExplanationsPortRangesList(this, "port_ranges", false);
  public get portRanges() {
    return this._portRanges;
  }

  // prefix_list - computed: true, optional: false, required: false
  private _prefixList = new DataAwsccEc2NetworkInsightsAnalysisExplanationsAclOutputReference(this, "prefix_list");
  public get prefixList() {
    return this._prefixList;
  }

  // protocols - computed: true, optional: false, required: false
  public get protocols() {
    return this.getListAttribute('protocols');
  }

  // route_table - computed: true, optional: false, required: false
  private _routeTable = new DataAwsccEc2NetworkInsightsAnalysisExplanationsAclOutputReference(this, "route_table");
  public get routeTable() {
    return this._routeTable;
  }

  // route_table_route - computed: true, optional: false, required: false
  private _routeTableRoute = new DataAwsccEc2NetworkInsightsAnalysisExplanationsRouteTableRouteOutputReference(this, "route_table_route");
  public get routeTableRoute() {
    return this._routeTableRoute;
  }

  // security_group - computed: true, optional: false, required: false
  private _securityGroup = new DataAwsccEc2NetworkInsightsAnalysisExplanationsAclOutputReference(this, "security_group");
  public get securityGroup() {
    return this._securityGroup;
  }

  // security_group_rule - computed: true, optional: false, required: false
  private _securityGroupRule = new DataAwsccEc2NetworkInsightsAnalysisExplanationsSecurityGroupRuleOutputReference(this, "security_group_rule");
  public get securityGroupRule() {
    return this._securityGroupRule;
  }

  // security_groups - computed: true, optional: false, required: false
  private _securityGroups = new DataAwsccEc2NetworkInsightsAnalysisExplanationsSecurityGroupsList(this, "security_groups", false);
  public get securityGroups() {
    return this._securityGroups;
  }

  // source_vpc - computed: true, optional: false, required: false
  private _sourceVpc = new DataAwsccEc2NetworkInsightsAnalysisExplanationsAclOutputReference(this, "source_vpc");
  public get sourceVpc() {
    return this._sourceVpc;
  }

  // state - computed: true, optional: false, required: false
  public get state() {
    return this.getStringAttribute('state');
  }

  // subnet - computed: true, optional: false, required: false
  private _subnet = new DataAwsccEc2NetworkInsightsAnalysisExplanationsAclOutputReference(this, "subnet");
  public get subnet() {
    return this._subnet;
  }

  // subnet_route_table - computed: true, optional: false, required: false
  private _subnetRouteTable = new DataAwsccEc2NetworkInsightsAnalysisExplanationsAclOutputReference(this, "subnet_route_table");
  public get subnetRouteTable() {
    return this._subnetRouteTable;
  }

  // vpc - computed: true, optional: false, required: false
  private _vpc = new DataAwsccEc2NetworkInsightsAnalysisExplanationsAclOutputReference(this, "vpc");
  public get vpc() {
    return this._vpc;
  }

  // vpc_endpoint - computed: true, optional: false, required: false
  private _vpcEndpoint = new DataAwsccEc2NetworkInsightsAnalysisExplanationsAclOutputReference(this, "vpc_endpoint");
  public get vpcEndpoint() {
    return this._vpcEndpoint;
  }

  // vpc_peering_connection - computed: true, optional: false, required: false
  private _vpcPeeringConnection = new DataAwsccEc2NetworkInsightsAnalysisExplanationsAclOutputReference(this, "vpc_peering_connection");
  public get vpcPeeringConnection() {
    return this._vpcPeeringConnection;
  }

  // vpn_connection - computed: true, optional: false, required: false
  private _vpnConnection = new DataAwsccEc2NetworkInsightsAnalysisExplanationsAclOutputReference(this, "vpn_connection");
  public get vpnConnection() {
    return this._vpnConnection;
  }

  // vpn_gateway - computed: true, optional: false, required: false
  private _vpnGateway = new DataAwsccEc2NetworkInsightsAnalysisExplanationsAclOutputReference(this, "vpn_gateway");
  public get vpnGateway() {
    return this._vpnGateway;
  }
}

export class DataAwsccEc2NetworkInsightsAnalysisExplanationsList extends cdktn.ComplexList {

  /**
  * @param terraformResource The parent resource
  * @param terraformAttribute The attribute on the parent resource this class is referencing
  * @param wrapsSet whether the list is wrapping a set (will add tolist() to be able to access an item via an index)
  */
  constructor(terraformResource: cdktn.IInterpolatingParent, terraformAttribute: string, wrapsSet: boolean) {
    super(terraformResource, terraformAttribute, wrapsSet);
  }

  /**
  * @param index the index of the item to return
  */
  public get(index: number): DataAwsccEc2NetworkInsightsAnalysisExplanationsOutputReference {
    return new DataAwsccEc2NetworkInsightsAnalysisExplanationsOutputReference(this.terraformResource, this.terraformAttribute, index, this.wrapsSet);
  }
}
export interface DataAwsccEc2NetworkInsightsAnalysisForwardPathComponentsAclRulePortRange {
}

export function dataAwsccEc2NetworkInsightsAnalysisForwardPathComponentsAclRulePortRangeToTerraform(struct?: DataAwsccEc2NetworkInsightsAnalysisForwardPathComponentsAclRulePortRange): any {
  return dataAwsccEc2NetworkInsightsAnalysisExplanationsAclRulePortRangeToTerraform(struct);
}

export function dataAwsccEc2NetworkInsightsAnalysisForwardPathComponentsAclRulePortRangeToHclTerraform(struct?: DataAwsccEc2NetworkInsightsAnalysisForwardPathComponentsAclRulePortRange): any {
  return dataAwsccEc2NetworkInsightsAnalysisExplanationsAclRulePortRangeToHclTerraform(struct);
}
export interface DataAwsccEc2NetworkInsightsAnalysisForwardPathComponentsAclRule {
}

export function dataAwsccEc2NetworkInsightsAnalysisForwardPathComponentsAclRuleToTerraform(struct?: DataAwsccEc2NetworkInsightsAnalysisForwardPathComponentsAclRule): any {
  return dataAwsccEc2NetworkInsightsAnalysisExplanationsAclRuleToTerraform(struct);
}

export function dataAwsccEc2NetworkInsightsAnalysisForwardPathComponentsAclRuleToHclTerraform(struct?: DataAwsccEc2NetworkInsightsAnalysisForwardPathComponentsAclRule): any {
  return dataAwsccEc2NetworkInsightsAnalysisExplanationsAclRuleToHclTerraform(struct);
}
export interface DataAwsccEc2NetworkInsightsAnalysisForwardPathComponentsComponent {
}

export function dataAwsccEc2NetworkInsightsAnalysisForwardPathComponentsComponentToTerraform(struct?: DataAwsccEc2NetworkInsightsAnalysisForwardPathComponentsComponent): any {
  return dataAwsccEc2NetworkInsightsAnalysisExplanationsAclToTerraform(struct);
}

export function dataAwsccEc2NetworkInsightsAnalysisForwardPathComponentsComponentToHclTerraform(struct?: DataAwsccEc2NetworkInsightsAnalysisForwardPathComponentsComponent): any {
  return dataAwsccEc2NetworkInsightsAnalysisExplanationsAclToHclTerraform(struct);
}
export interface DataAwsccEc2NetworkInsightsAnalysisForwardPathComponentsDestinationVpc {
}

export function dataAwsccEc2NetworkInsightsAnalysisForwardPathComponentsDestinationVpcToTerraform(struct?: DataAwsccEc2NetworkInsightsAnalysisForwardPathComponentsDestinationVpc): any {
  return dataAwsccEc2NetworkInsightsAnalysisExplanationsAclToTerraform(struct);
}

export function dataAwsccEc2NetworkInsightsAnalysisForwardPathComponentsDestinationVpcToHclTerraform(struct?: DataAwsccEc2NetworkInsightsAnalysisForwardPathComponentsDestinationVpc): any {
  return dataAwsccEc2NetworkInsightsAnalysisExplanationsAclToHclTerraform(struct);
}
export interface DataAwsccEc2NetworkInsightsAnalysisForwardPathComponentsInboundHeaderDestinationPortRanges {
}

export function dataAwsccEc2NetworkInsightsAnalysisForwardPathComponentsInboundHeaderDestinationPortRangesToTerraform(struct?: DataAwsccEc2NetworkInsightsAnalysisForwardPathComponentsInboundHeaderDestinationPortRanges): any {
  return dataAwsccEc2NetworkInsightsAnalysisExplanationsPortRangesToTerraform(struct);
}

export function dataAwsccEc2NetworkInsightsAnalysisForwardPathComponentsInboundHeaderDestinationPortRangesToHclTerraform(struct?: DataAwsccEc2NetworkInsightsAnalysisForwardPathComponentsInboundHeaderDestinationPortRanges): any {
  return dataAwsccEc2NetworkInsightsAnalysisExplanationsPortRangesToHclTerraform(struct);
}
export interface DataAwsccEc2NetworkInsightsAnalysisForwardPathComponentsInboundHeaderSourcePortRanges {
}

export function dataAwsccEc2NetworkInsightsAnalysisForwardPathComponentsInboundHeaderSourcePortRangesToTerraform(struct?: DataAwsccEc2NetworkInsightsAnalysisForwardPathComponentsInboundHeaderSourcePortRanges): any {
  return dataAwsccEc2NetworkInsightsAnalysisExplanationsPortRangesToTerraform(struct);
}

export function dataAwsccEc2NetworkInsightsAnalysisForwardPathComponentsInboundHeaderSourcePortRangesToHclTerraform(struct?: DataAwsccEc2NetworkInsightsAnalysisForwardPathComponentsInboundHeaderSourcePortRanges): any {
  return dataAwsccEc2NetworkInsightsAnalysisExplanationsPortRangesToHclTerraform(struct);
}
export interface DataAwsccEc2NetworkInsightsAnalysisForwardPathComponentsInboundHeader {
}

export function dataAwsccEc2NetworkInsightsAnalysisForwardPathComponentsInboundHeaderToTerraform(struct?: DataAwsccEc2NetworkInsightsAnalysisForwardPathComponentsInboundHeader): any {
  return dataAwsccEc2NetworkInsightsAnalysisReturnPathComponentsInboundHeaderToTerraform(struct);
}

export function dataAwsccEc2NetworkInsightsAnalysisForwardPathComponentsInboundHeaderToHclTerraform(struct?: DataAwsccEc2NetworkInsightsAnalysisForwardPathComponentsInboundHeader): any {
  return dataAwsccEc2NetworkInsightsAnalysisReturnPathComponentsInboundHeaderToHclTerraform(struct);
}
export interface DataAwsccEc2NetworkInsightsAnalysisForwardPathComponentsOutboundHeaderDestinationPortRanges {
}

export function dataAwsccEc2NetworkInsightsAnalysisForwardPathComponentsOutboundHeaderDestinationPortRangesToTerraform(struct?: DataAwsccEc2NetworkInsightsAnalysisForwardPathComponentsOutboundHeaderDestinationPortRanges): any {
  return dataAwsccEc2NetworkInsightsAnalysisExplanationsPortRangesToTerraform(struct);
}

export function dataAwsccEc2NetworkInsightsAnalysisForwardPathComponentsOutboundHeaderDestinationPortRangesToHclTerraform(struct?: DataAwsccEc2NetworkInsightsAnalysisForwardPathComponentsOutboundHeaderDestinationPortRanges): any {
  return dataAwsccEc2NetworkInsightsAnalysisExplanationsPortRangesToHclTerraform(struct);
}
export interface DataAwsccEc2NetworkInsightsAnalysisForwardPathComponentsOutboundHeaderSourcePortRanges {
}

export function dataAwsccEc2NetworkInsightsAnalysisForwardPathComponentsOutboundHeaderSourcePortRangesToTerraform(struct?: DataAwsccEc2NetworkInsightsAnalysisForwardPathComponentsOutboundHeaderSourcePortRanges): any {
  return dataAwsccEc2NetworkInsightsAnalysisExplanationsPortRangesToTerraform(struct);
}

export function dataAwsccEc2NetworkInsightsAnalysisForwardPathComponentsOutboundHeaderSourcePortRangesToHclTerraform(struct?: DataAwsccEc2NetworkInsightsAnalysisForwardPathComponentsOutboundHeaderSourcePortRanges): any {
  return dataAwsccEc2NetworkInsightsAnalysisExplanationsPortRangesToHclTerraform(struct);
}
export interface DataAwsccEc2NetworkInsightsAnalysisForwardPathComponentsOutboundHeader {
}

export function dataAwsccEc2NetworkInsightsAnalysisForwardPathComponentsOutboundHeaderToTerraform(struct?: DataAwsccEc2NetworkInsightsAnalysisForwardPathComponentsOutboundHeader): any {
  return dataAwsccEc2NetworkInsightsAnalysisReturnPathComponentsInboundHeaderToTerraform(struct);
}

export function dataAwsccEc2NetworkInsightsAnalysisForwardPathComponentsOutboundHeaderToHclTerraform(struct?: DataAwsccEc2NetworkInsightsAnalysisForwardPathComponentsOutboundHeader): any {
  return dataAwsccEc2NetworkInsightsAnalysisReturnPathComponentsInboundHeaderToHclTerraform(struct);
}
export interface DataAwsccEc2NetworkInsightsAnalysisForwardPathComponentsRouteTableRoute {
}

export function dataAwsccEc2NetworkInsightsAnalysisForwardPathComponentsRouteTableRouteToTerraform(struct?: DataAwsccEc2NetworkInsightsAnalysisForwardPathComponentsRouteTableRoute): any {
  return dataAwsccEc2NetworkInsightsAnalysisExplanationsRouteTableRouteToTerraform(struct);
}

export function dataAwsccEc2NetworkInsightsAnalysisForwardPathComponentsRouteTableRouteToHclTerraform(struct?: DataAwsccEc2NetworkInsightsAnalysisForwardPathComponentsRouteTableRoute): any {
  return dataAwsccEc2NetworkInsightsAnalysisExplanationsRouteTableRouteToHclTerraform(struct);
}
export interface DataAwsccEc2NetworkInsightsAnalysisForwardPathComponentsSecurityGroupRulePortRange {
}

export function dataAwsccEc2NetworkInsightsAnalysisForwardPathComponentsSecurityGroupRulePortRangeToTerraform(struct?: DataAwsccEc2NetworkInsightsAnalysisForwardPathComponentsSecurityGroupRulePortRange): any {
  return dataAwsccEc2NetworkInsightsAnalysisExplanationsAclRulePortRangeToTerraform(struct);
}

export function dataAwsccEc2NetworkInsightsAnalysisForwardPathComponentsSecurityGroupRulePortRangeToHclTerraform(struct?: DataAwsccEc2NetworkInsightsAnalysisForwardPathComponentsSecurityGroupRulePortRange): any {
  return dataAwsccEc2NetworkInsightsAnalysisExplanationsAclRulePortRangeToHclTerraform(struct);
}
export interface DataAwsccEc2NetworkInsightsAnalysisForwardPathComponentsSecurityGroupRule {
}

export function dataAwsccEc2NetworkInsightsAnalysisForwardPathComponentsSecurityGroupRuleToTerraform(struct?: DataAwsccEc2NetworkInsightsAnalysisForwardPathComponentsSecurityGroupRule): any {
  return dataAwsccEc2NetworkInsightsAnalysisExplanationsSecurityGroupRuleToTerraform(struct);
}

export function dataAwsccEc2NetworkInsightsAnalysisForwardPathComponentsSecurityGroupRuleToHclTerraform(struct?: DataAwsccEc2NetworkInsightsAnalysisForwardPathComponentsSecurityGroupRule): any {
  return dataAwsccEc2NetworkInsightsAnalysisExplanationsSecurityGroupRuleToHclTerraform(struct);
}
export interface DataAwsccEc2NetworkInsightsAnalysisForwardPathComponentsSourceVpc {
}

export function dataAwsccEc2NetworkInsightsAnalysisForwardPathComponentsSourceVpcToTerraform(struct?: DataAwsccEc2NetworkInsightsAnalysisForwardPathComponentsSourceVpc): any {
  return dataAwsccEc2NetworkInsightsAnalysisExplanationsAclToTerraform(struct);
}

export function dataAwsccEc2NetworkInsightsAnalysisForwardPathComponentsSourceVpcToHclTerraform(struct?: DataAwsccEc2NetworkInsightsAnalysisForwardPathComponentsSourceVpc): any {
  return dataAwsccEc2NetworkInsightsAnalysisExplanationsAclToHclTerraform(struct);
}
export interface DataAwsccEc2NetworkInsightsAnalysisForwardPathComponentsSubnet {
}

export function dataAwsccEc2NetworkInsightsAnalysisForwardPathComponentsSubnetToTerraform(struct?: DataAwsccEc2NetworkInsightsAnalysisForwardPathComponentsSubnet): any {
  return dataAwsccEc2NetworkInsightsAnalysisExplanationsAclToTerraform(struct);
}

export function dataAwsccEc2NetworkInsightsAnalysisForwardPathComponentsSubnetToHclTerraform(struct?: DataAwsccEc2NetworkInsightsAnalysisForwardPathComponentsSubnet): any {
  return dataAwsccEc2NetworkInsightsAnalysisExplanationsAclToHclTerraform(struct);
}
export interface DataAwsccEc2NetworkInsightsAnalysisForwardPathComponentsVpc {
}

export function dataAwsccEc2NetworkInsightsAnalysisForwardPathComponentsVpcToTerraform(struct?: DataAwsccEc2NetworkInsightsAnalysisForwardPathComponentsVpc): any {
  return dataAwsccEc2NetworkInsightsAnalysisExplanationsAclToTerraform(struct);
}

export function dataAwsccEc2NetworkInsightsAnalysisForwardPathComponentsVpcToHclTerraform(struct?: DataAwsccEc2NetworkInsightsAnalysisForwardPathComponentsVpc): any {
  return dataAwsccEc2NetworkInsightsAnalysisExplanationsAclToHclTerraform(struct);
}
export interface DataAwsccEc2NetworkInsightsAnalysisForwardPathComponents {
}

export function dataAwsccEc2NetworkInsightsAnalysisForwardPathComponentsToTerraform(struct?: DataAwsccEc2NetworkInsightsAnalysisForwardPathComponents): any {
  return dataAwsccEc2NetworkInsightsAnalysisReturnPathComponentsToTerraform(struct);
}

export function dataAwsccEc2NetworkInsightsAnalysisForwardPathComponentsToHclTerraform(struct?: DataAwsccEc2NetworkInsightsAnalysisForwardPathComponents): any {
  return dataAwsccEc2NetworkInsightsAnalysisReturnPathComponentsToHclTerraform(struct);
}
export interface DataAwsccEc2NetworkInsightsAnalysisReturnPathComponentsAclRulePortRange {
}

export function dataAwsccEc2NetworkInsightsAnalysisReturnPathComponentsAclRulePortRangeToTerraform(struct?: DataAwsccEc2NetworkInsightsAnalysisReturnPathComponentsAclRulePortRange): any {
  return dataAwsccEc2NetworkInsightsAnalysisExplanationsAclRulePortRangeToTerraform(struct);
}

export function dataAwsccEc2NetworkInsightsAnalysisReturnPathComponentsAclRulePortRangeToHclTerraform(struct?: DataAwsccEc2NetworkInsightsAnalysisReturnPathComponentsAclRulePortRange): any {
  return dataAwsccEc2NetworkInsightsAnalysisExplanationsAclRulePortRangeToHclTerraform(struct);
}
export interface DataAwsccEc2NetworkInsightsAnalysisReturnPathComponentsAclRule {
}

export function dataAwsccEc2NetworkInsightsAnalysisReturnPathComponentsAclRuleToTerraform(struct?: DataAwsccEc2NetworkInsightsAnalysisReturnPathComponentsAclRule): any {
  return dataAwsccEc2NetworkInsightsAnalysisExplanationsAclRuleToTerraform(struct);
}

export function dataAwsccEc2NetworkInsightsAnalysisReturnPathComponentsAclRuleToHclTerraform(struct?: DataAwsccEc2NetworkInsightsAnalysisReturnPathComponentsAclRule): any {
  return dataAwsccEc2NetworkInsightsAnalysisExplanationsAclRuleToHclTerraform(struct);
}
export interface DataAwsccEc2NetworkInsightsAnalysisReturnPathComponentsComponent {
}

export function dataAwsccEc2NetworkInsightsAnalysisReturnPathComponentsComponentToTerraform(struct?: DataAwsccEc2NetworkInsightsAnalysisReturnPathComponentsComponent): any {
  return dataAwsccEc2NetworkInsightsAnalysisExplanationsAclToTerraform(struct);
}

export function dataAwsccEc2NetworkInsightsAnalysisReturnPathComponentsComponentToHclTerraform(struct?: DataAwsccEc2NetworkInsightsAnalysisReturnPathComponentsComponent): any {
  return dataAwsccEc2NetworkInsightsAnalysisExplanationsAclToHclTerraform(struct);
}
export interface DataAwsccEc2NetworkInsightsAnalysisReturnPathComponentsDestinationVpc {
}

export function dataAwsccEc2NetworkInsightsAnalysisReturnPathComponentsDestinationVpcToTerraform(struct?: DataAwsccEc2NetworkInsightsAnalysisReturnPathComponentsDestinationVpc): any {
  return dataAwsccEc2NetworkInsightsAnalysisExplanationsAclToTerraform(struct);
}

export function dataAwsccEc2NetworkInsightsAnalysisReturnPathComponentsDestinationVpcToHclTerraform(struct?: DataAwsccEc2NetworkInsightsAnalysisReturnPathComponentsDestinationVpc): any {
  return dataAwsccEc2NetworkInsightsAnalysisExplanationsAclToHclTerraform(struct);
}
export interface DataAwsccEc2NetworkInsightsAnalysisReturnPathComponentsInboundHeaderDestinationPortRanges {
}

export function dataAwsccEc2NetworkInsightsAnalysisReturnPathComponentsInboundHeaderDestinationPortRangesToTerraform(struct?: DataAwsccEc2NetworkInsightsAnalysisReturnPathComponentsInboundHeaderDestinationPortRanges): any {
  return dataAwsccEc2NetworkInsightsAnalysisExplanationsPortRangesToTerraform(struct);
}

export function dataAwsccEc2NetworkInsightsAnalysisReturnPathComponentsInboundHeaderDestinationPortRangesToHclTerraform(struct?: DataAwsccEc2NetworkInsightsAnalysisReturnPathComponentsInboundHeaderDestinationPortRanges): any {
  return dataAwsccEc2NetworkInsightsAnalysisExplanationsPortRangesToHclTerraform(struct);
}
export interface DataAwsccEc2NetworkInsightsAnalysisReturnPathComponentsInboundHeaderSourcePortRanges {
}

export function dataAwsccEc2NetworkInsightsAnalysisReturnPathComponentsInboundHeaderSourcePortRangesToTerraform(struct?: DataAwsccEc2NetworkInsightsAnalysisReturnPathComponentsInboundHeaderSourcePortRanges): any {
  return dataAwsccEc2NetworkInsightsAnalysisExplanationsPortRangesToTerraform(struct);
}

export function dataAwsccEc2NetworkInsightsAnalysisReturnPathComponentsInboundHeaderSourcePortRangesToHclTerraform(struct?: DataAwsccEc2NetworkInsightsAnalysisReturnPathComponentsInboundHeaderSourcePortRanges): any {
  return dataAwsccEc2NetworkInsightsAnalysisExplanationsPortRangesToHclTerraform(struct);
}
export interface DataAwsccEc2NetworkInsightsAnalysisReturnPathComponentsInboundHeader {
}

export function dataAwsccEc2NetworkInsightsAnalysisReturnPathComponentsInboundHeaderToTerraform(struct?: DataAwsccEc2NetworkInsightsAnalysisReturnPathComponentsInboundHeader): any {
  if (!cdktn.canInspect(struct) || cdktn.Tokenization.isResolvable(struct)) { return struct; }
  if (cdktn.isComplexElement(struct)) {
    throw new Error("A complex element was used as configuration, this is not supported: https://cdktn.io/docs/concepts/resources#references");
  }
  return {
  }
}


export function dataAwsccEc2NetworkInsightsAnalysisReturnPathComponentsInboundHeaderToHclTerraform(struct?: DataAwsccEc2NetworkInsightsAnalysisReturnPathComponentsInboundHeader): any {
  if (!cdktn.canInspect(struct) || cdktn.Tokenization.isResolvable(struct)) { return struct; }
  if (cdktn.isComplexElement(struct)) {
    throw new Error("A complex element was used as configuration, this is not supported: https://cdktn.io/docs/concepts/resources#references");
  }
  const attrs = {
  };
  return attrs;
}

export class DataAwsccEc2NetworkInsightsAnalysisReturnPathComponentsInboundHeaderOutputReference extends cdktn.ComplexObject {
  private isEmptyObject = false;

  /**
  * @param terraformResource The parent resource
  * @param terraformAttribute The attribute on the parent resource this class is referencing
  */
  public constructor(terraformResource: cdktn.IInterpolatingParent, terraformAttribute: string) {
    super(terraformResource, terraformAttribute, false);
  }

  public get internalValue(): DataAwsccEc2NetworkInsightsAnalysisReturnPathComponentsInboundHeader | undefined {
    let hasAnyValues = this.isEmptyObject;
    const internalValueResult: any = {};
    return hasAnyValues ? internalValueResult : undefined;
  }

  public set internalValue(value: DataAwsccEc2NetworkInsightsAnalysisReturnPathComponentsInboundHeader | undefined) {
    if (value === undefined) {
      this.isEmptyObject = false;
    }
    else {
      this.isEmptyObject = Object.keys(value).length === 0;
    }
  }

  // destination_addresses - computed: true, optional: false, required: false
  public get destinationAddresses() {
    return this.getListAttribute('destination_addresses');
  }

  // destination_port_ranges - computed: true, optional: false, required: false
  private _destinationPortRanges = new DataAwsccEc2NetworkInsightsAnalysisExplanationsPortRangesList(this, "destination_port_ranges", false);
  public get destinationPortRanges() {
    return this._destinationPortRanges;
  }

  // protocol - computed: true, optional: false, required: false
  public get protocol() {
    return this.getStringAttribute('protocol');
  }

  // source_addresses - computed: true, optional: false, required: false
  public get sourceAddresses() {
    return this.getListAttribute('source_addresses');
  }

  // source_port_ranges - computed: true, optional: false, required: false
  private _sourcePortRanges = new DataAwsccEc2NetworkInsightsAnalysisExplanationsPortRangesList(this, "source_port_ranges", false);
  public get sourcePortRanges() {
    return this._sourcePortRanges;
  }
}
export interface DataAwsccEc2NetworkInsightsAnalysisReturnPathComponentsOutboundHeaderDestinationPortRanges {
}

export function dataAwsccEc2NetworkInsightsAnalysisReturnPathComponentsOutboundHeaderDestinationPortRangesToTerraform(struct?: DataAwsccEc2NetworkInsightsAnalysisReturnPathComponentsOutboundHeaderDestinationPortRanges): any {
  return dataAwsccEc2NetworkInsightsAnalysisExplanationsPortRangesToTerraform(struct);
}

export function dataAwsccEc2NetworkInsightsAnalysisReturnPathComponentsOutboundHeaderDestinationPortRangesToHclTerraform(struct?: DataAwsccEc2NetworkInsightsAnalysisReturnPathComponentsOutboundHeaderDestinationPortRanges): any {
  return dataAwsccEc2NetworkInsightsAnalysisExplanationsPortRangesToHclTerraform(struct);
}
export interface DataAwsccEc2NetworkInsightsAnalysisReturnPathComponentsOutboundHeaderSourcePortRanges {
}

export function dataAwsccEc2NetworkInsightsAnalysisReturnPathComponentsOutboundHeaderSourcePortRangesToTerraform(struct?: DataAwsccEc2NetworkInsightsAnalysisReturnPathComponentsOutboundHeaderSourcePortRanges): any {
  return dataAwsccEc2NetworkInsightsAnalysisExplanationsPortRangesToTerraform(struct);
}

export function dataAwsccEc2NetworkInsightsAnalysisReturnPathComponentsOutboundHeaderSourcePortRangesToHclTerraform(struct?: DataAwsccEc2NetworkInsightsAnalysisReturnPathComponentsOutboundHeaderSourcePortRanges): any {
  return dataAwsccEc2NetworkInsightsAnalysisExplanationsPortRangesToHclTerraform(struct);
}
export interface DataAwsccEc2NetworkInsightsAnalysisReturnPathComponentsOutboundHeader {
}

export function dataAwsccEc2NetworkInsightsAnalysisReturnPathComponentsOutboundHeaderToTerraform(struct?: DataAwsccEc2NetworkInsightsAnalysisReturnPathComponentsOutboundHeader): any {
  return dataAwsccEc2NetworkInsightsAnalysisReturnPathComponentsInboundHeaderToTerraform(struct);
}

export function dataAwsccEc2NetworkInsightsAnalysisReturnPathComponentsOutboundHeaderToHclTerraform(struct?: DataAwsccEc2NetworkInsightsAnalysisReturnPathComponentsOutboundHeader): any {
  return dataAwsccEc2NetworkInsightsAnalysisReturnPathComponentsInboundHeaderToHclTerraform(struct);
}
export interface DataAwsccEc2NetworkInsightsAnalysisReturnPathComponentsRouteTableRoute {
}

export function dataAwsccEc2NetworkInsightsAnalysisReturnPathComponentsRouteTableRouteToTerraform(struct?: DataAwsccEc2NetworkInsightsAnalysisReturnPathComponentsRouteTableRoute): any {
  return dataAwsccEc2NetworkInsightsAnalysisExplanationsRouteTableRouteToTerraform(struct);
}

export function dataAwsccEc2NetworkInsightsAnalysisReturnPathComponentsRouteTableRouteToHclTerraform(struct?: DataAwsccEc2NetworkInsightsAnalysisReturnPathComponentsRouteTableRoute): any {
  return dataAwsccEc2NetworkInsightsAnalysisExplanationsRouteTableRouteToHclTerraform(struct);
}
export interface DataAwsccEc2NetworkInsightsAnalysisReturnPathComponentsSecurityGroupRulePortRange {
}

export function dataAwsccEc2NetworkInsightsAnalysisReturnPathComponentsSecurityGroupRulePortRangeToTerraform(struct?: DataAwsccEc2NetworkInsightsAnalysisReturnPathComponentsSecurityGroupRulePortRange): any {
  return dataAwsccEc2NetworkInsightsAnalysisExplanationsAclRulePortRangeToTerraform(struct);
}

export function dataAwsccEc2NetworkInsightsAnalysisReturnPathComponentsSecurityGroupRulePortRangeToHclTerraform(struct?: DataAwsccEc2NetworkInsightsAnalysisReturnPathComponentsSecurityGroupRulePortRange): any {
  return dataAwsccEc2NetworkInsightsAnalysisExplanationsAclRulePortRangeToHclTerraform(struct);
}
export interface DataAwsccEc2NetworkInsightsAnalysisReturnPathComponentsSecurityGroupRule {
}

export function dataAwsccEc2NetworkInsightsAnalysisReturnPathComponentsSecurityGroupRuleToTerraform(struct?: DataAwsccEc2NetworkInsightsAnalysisReturnPathComponentsSecurityGroupRule): any {
  return dataAwsccEc2NetworkInsightsAnalysisExplanationsSecurityGroupRuleToTerraform(struct);
}

export function dataAwsccEc2NetworkInsightsAnalysisReturnPathComponentsSecurityGroupRuleToHclTerraform(struct?: DataAwsccEc2NetworkInsightsAnalysisReturnPathComponentsSecurityGroupRule): any {
  return dataAwsccEc2NetworkInsightsAnalysisExplanationsSecurityGroupRuleToHclTerraform(struct);
}
export interface DataAwsccEc2NetworkInsightsAnalysisReturnPathComponentsSourceVpc {
}

export function dataAwsccEc2NetworkInsightsAnalysisReturnPathComponentsSourceVpcToTerraform(struct?: DataAwsccEc2NetworkInsightsAnalysisReturnPathComponentsSourceVpc): any {
  return dataAwsccEc2NetworkInsightsAnalysisExplanationsAclToTerraform(struct);
}

export function dataAwsccEc2NetworkInsightsAnalysisReturnPathComponentsSourceVpcToHclTerraform(struct?: DataAwsccEc2NetworkInsightsAnalysisReturnPathComponentsSourceVpc): any {
  return dataAwsccEc2NetworkInsightsAnalysisExplanationsAclToHclTerraform(struct);
}
export interface DataAwsccEc2NetworkInsightsAnalysisReturnPathComponentsSubnet {
}

export function dataAwsccEc2NetworkInsightsAnalysisReturnPathComponentsSubnetToTerraform(struct?: DataAwsccEc2NetworkInsightsAnalysisReturnPathComponentsSubnet): any {
  return dataAwsccEc2NetworkInsightsAnalysisExplanationsAclToTerraform(struct);
}

export function dataAwsccEc2NetworkInsightsAnalysisReturnPathComponentsSubnetToHclTerraform(struct?: DataAwsccEc2NetworkInsightsAnalysisReturnPathComponentsSubnet): any {
  return dataAwsccEc2NetworkInsightsAnalysisExplanationsAclToHclTerraform(struct);
}
export interface DataAwsccEc2NetworkInsightsAnalysisReturnPathComponentsVpc {
}

export function dataAwsccEc2NetworkInsightsAnalysisReturnPathComponentsVpcToTerraform(struct?: DataAwsccEc2NetworkInsightsAnalysisReturnPathComponentsVpc): any {
  return dataAwsccEc2NetworkInsightsAnalysisExplanationsAclToTerraform(struct);
}

export function dataAwsccEc2NetworkInsightsAnalysisReturnPathComponentsVpcToHclTerraform(struct?: DataAwsccEc2NetworkInsightsAnalysisReturnPathComponentsVpc): any {
  return dataAwsccEc2NetworkInsightsAnalysisExplanationsAclToHclTerraform(struct);
}
export interface DataAwsccEc2NetworkInsightsAnalysisReturnPathComponents {
}

export function dataAwsccEc2NetworkInsightsAnalysisReturnPathComponentsToTerraform(struct?: DataAwsccEc2NetworkInsightsAnalysisReturnPathComponents): any {
  if (!cdktn.canInspect(struct) || cdktn.Tokenization.isResolvable(struct)) { return struct; }
  if (cdktn.isComplexElement(struct)) {
    throw new Error("A complex element was used as configuration, this is not supported: https://cdktn.io/docs/concepts/resources#references");
  }
  return {
  }
}


export function dataAwsccEc2NetworkInsightsAnalysisReturnPathComponentsToHclTerraform(struct?: DataAwsccEc2NetworkInsightsAnalysisReturnPathComponents): any {
  if (!cdktn.canInspect(struct) || cdktn.Tokenization.isResolvable(struct)) { return struct; }
  if (cdktn.isComplexElement(struct)) {
    throw new Error("A complex element was used as configuration, this is not supported: https://cdktn.io/docs/concepts/resources#references");
  }
  const attrs = {
  };
  return attrs;
}

export class DataAwsccEc2NetworkInsightsAnalysisReturnPathComponentsOutputReference extends cdktn.ComplexObject {
  private isEmptyObject = false;

  /**
  * @param terraformResource The parent resource
  * @param terraformAttribute The attribute on the parent resource this class is referencing
  * @param complexObjectIndex the index of this item in the list
  * @param complexObjectIsFromSet whether the list is wrapping a set (will add tolist() to be able to access an item via an index)
  */
  public constructor(terraformResource: cdktn.IInterpolatingParent, terraformAttribute: string, complexObjectIndex: number, complexObjectIsFromSet: boolean) {
    super(terraformResource, terraformAttribute, complexObjectIsFromSet, complexObjectIndex);
  }

  public get internalValue(): DataAwsccEc2NetworkInsightsAnalysisReturnPathComponents | undefined {
    let hasAnyValues = this.isEmptyObject;
    const internalValueResult: any = {};
    return hasAnyValues ? internalValueResult : undefined;
  }

  public set internalValue(value: DataAwsccEc2NetworkInsightsAnalysisReturnPathComponents | undefined) {
    if (value === undefined) {
      this.isEmptyObject = false;
    }
    else {
      this.isEmptyObject = Object.keys(value).length === 0;
    }
  }

  // acl_rule - computed: true, optional: false, required: false
  private _aclRule = new DataAwsccEc2NetworkInsightsAnalysisExplanationsAclRuleOutputReference(this, "acl_rule");
  public get aclRule() {
    return this._aclRule;
  }

  // component - computed: true, optional: false, required: false
  private _component = new DataAwsccEc2NetworkInsightsAnalysisExplanationsAclOutputReference(this, "component");
  public get component() {
    return this._component;
  }

  // destination_vpc - computed: true, optional: false, required: false
  private _destinationVpc = new DataAwsccEc2NetworkInsightsAnalysisExplanationsAclOutputReference(this, "destination_vpc");
  public get destinationVpc() {
    return this._destinationVpc;
  }

  // inbound_header - computed: true, optional: false, required: false
  private _inboundHeader = new DataAwsccEc2NetworkInsightsAnalysisReturnPathComponentsInboundHeaderOutputReference(this, "inbound_header");
  public get inboundHeader() {
    return this._inboundHeader;
  }

  // outbound_header - computed: true, optional: false, required: false
  private _outboundHeader = new DataAwsccEc2NetworkInsightsAnalysisReturnPathComponentsInboundHeaderOutputReference(this, "outbound_header");
  public get outboundHeader() {
    return this._outboundHeader;
  }

  // route_table_route - computed: true, optional: false, required: false
  private _routeTableRoute = new DataAwsccEc2NetworkInsightsAnalysisExplanationsRouteTableRouteOutputReference(this, "route_table_route");
  public get routeTableRoute() {
    return this._routeTableRoute;
  }

  // security_group_rule - computed: true, optional: false, required: false
  private _securityGroupRule = new DataAwsccEc2NetworkInsightsAnalysisExplanationsSecurityGroupRuleOutputReference(this, "security_group_rule");
  public get securityGroupRule() {
    return this._securityGroupRule;
  }

  // sequence_number - computed: true, optional: false, required: false
  public get sequenceNumber() {
    return this.getNumberAttribute('sequence_number');
  }

  // source_vpc - computed: true, optional: false, required: false
  private _sourceVpc = new DataAwsccEc2NetworkInsightsAnalysisExplanationsAclOutputReference(this, "source_vpc");
  public get sourceVpc() {
    return this._sourceVpc;
  }

  // subnet - computed: true, optional: false, required: false
  private _subnet = new DataAwsccEc2NetworkInsightsAnalysisExplanationsAclOutputReference(this, "subnet");
  public get subnet() {
    return this._subnet;
  }

  // vpc - computed: true, optional: false, required: false
  private _vpc = new DataAwsccEc2NetworkInsightsAnalysisExplanationsAclOutputReference(this, "vpc");
  public get vpc() {
    return this._vpc;
  }
}

export class DataAwsccEc2NetworkInsightsAnalysisReturnPathComponentsList extends cdktn.ComplexList {

  /**
  * @param terraformResource The parent resource
  * @param terraformAttribute The attribute on the parent resource this class is referencing
  * @param wrapsSet whether the list is wrapping a set (will add tolist() to be able to access an item via an index)
  */
  constructor(terraformResource: cdktn.IInterpolatingParent, terraformAttribute: string, wrapsSet: boolean) {
    super(terraformResource, terraformAttribute, wrapsSet);
  }

  /**
  * @param index the index of the item to return
  */
  public get(index: number): DataAwsccEc2NetworkInsightsAnalysisReturnPathComponentsOutputReference {
    return new DataAwsccEc2NetworkInsightsAnalysisReturnPathComponentsOutputReference(this.terraformResource, this.terraformAttribute, index, this.wrapsSet);
  }
}
export interface DataAwsccEc2NetworkInsightsAnalysisTags {
}

export function dataAwsccEc2NetworkInsightsAnalysisTagsToTerraform(struct?: DataAwsccEc2NetworkInsightsAnalysisTags): any {
  if (!cdktn.canInspect(struct) || cdktn.Tokenization.isResolvable(struct)) { return struct; }
  if (cdktn.isComplexElement(struct)) {
    throw new Error("A complex element was used as configuration, this is not supported: https://cdktn.io/docs/concepts/resources#references");
  }
  return {
  }
}


export function dataAwsccEc2NetworkInsightsAnalysisTagsToHclTerraform(struct?: DataAwsccEc2NetworkInsightsAnalysisTags): any {
  if (!cdktn.canInspect(struct) || cdktn.Tokenization.isResolvable(struct)) { return struct; }
  if (cdktn.isComplexElement(struct)) {
    throw new Error("A complex element was used as configuration, this is not supported: https://cdktn.io/docs/concepts/resources#references");
  }
  const attrs = {
  };
  return attrs;
}

export class DataAwsccEc2NetworkInsightsAnalysisTagsOutputReference extends cdktn.ComplexObject {
  private isEmptyObject = false;

  /**
  * @param terraformResource The parent resource
  * @param terraformAttribute The attribute on the parent resource this class is referencing
  * @param complexObjectIndex the index of this item in the list
  * @param complexObjectIsFromSet whether the list is wrapping a set (will add tolist() to be able to access an item via an index)
  */
  public constructor(terraformResource: cdktn.IInterpolatingParent, terraformAttribute: string, complexObjectIndex: number, complexObjectIsFromSet: boolean) {
    super(terraformResource, terraformAttribute, complexObjectIsFromSet, complexObjectIndex);
  }

  public get internalValue(): DataAwsccEc2NetworkInsightsAnalysisTags | undefined {
    let hasAnyValues = this.isEmptyObject;
    const internalValueResult: any = {};
    return hasAnyValues ? internalValueResult : undefined;
  }

  public set internalValue(value: DataAwsccEc2NetworkInsightsAnalysisTags | undefined) {
    if (value === undefined) {
      this.isEmptyObject = false;
    }
    else {
      this.isEmptyObject = Object.keys(value).length === 0;
    }
  }

  // key - computed: true, optional: false, required: false
  public get key() {
    return this.getStringAttribute('key');
  }

  // value - computed: true, optional: false, required: false
  public get value() {
    return this.getStringAttribute('value');
  }
}

export class DataAwsccEc2NetworkInsightsAnalysisTagsList extends cdktn.ComplexList {

  /**
  * @param terraformResource The parent resource
  * @param terraformAttribute The attribute on the parent resource this class is referencing
  * @param wrapsSet whether the list is wrapping a set (will add tolist() to be able to access an item via an index)
  */
  constructor(terraformResource: cdktn.IInterpolatingParent, terraformAttribute: string, wrapsSet: boolean) {
    super(terraformResource, terraformAttribute, wrapsSet);
  }

  /**
  * @param index the index of the item to return
  */
  public get(index: number): DataAwsccEc2NetworkInsightsAnalysisTagsOutputReference {
    return new DataAwsccEc2NetworkInsightsAnalysisTagsOutputReference(this.terraformResource, this.terraformAttribute, index, this.wrapsSet);
  }
}

/**
* Represents a {@link https://registry.terraform.io/providers/hashicorp/awscc/1.112.0/docs/data-sources/ec2_network_insights_analysis awscc_ec2_network_insights_analysis}
*/
export class DataAwsccEc2NetworkInsightsAnalysis extends cdktn.TerraformDataSource {

  // =================
  // STATIC PROPERTIES
  // =================
  public static readonly tfResourceType = "awscc_ec2_network_insights_analysis";

  // ==============
  // STATIC Methods
  // ==============
  /**
  * Generates CDKTN code for importing a DataAwsccEc2NetworkInsightsAnalysis resource upon running "cdktn plan <stack-name>"
  * @param scope The scope in which to define this construct
  * @param importToId The construct id used in the generated config for the DataAwsccEc2NetworkInsightsAnalysis to import
  * @param importFromId The id of the existing DataAwsccEc2NetworkInsightsAnalysis that should be imported. Refer to the {@link https://registry.terraform.io/providers/hashicorp/awscc/1.112.0/docs/data-sources/ec2_network_insights_analysis#import import section} in the documentation of this resource for the id to use
  * @param provider? Optional instance of the provider where the DataAwsccEc2NetworkInsightsAnalysis to import is found
  */
  public static generateConfigForImport(scope: Construct, importToId: string, importFromId: string, provider?: cdktn.TerraformProvider) {
        return new cdktn.ImportableResource(scope, importToId, { terraformResourceType: "awscc_ec2_network_insights_analysis", importId: importFromId, provider });
      }

  // ===========
  // INITIALIZER
  // ===========

  /**
  * Create a new {@link https://registry.terraform.io/providers/hashicorp/awscc/1.112.0/docs/data-sources/ec2_network_insights_analysis awscc_ec2_network_insights_analysis} Data Source
  *
  * @param scope The scope in which to define this construct
  * @param id The scoped construct ID. Must be unique amongst siblings in the same scope
  * @param options DataAwsccEc2NetworkInsightsAnalysisConfig
  */
  public constructor(scope: Construct, id: string, config: DataAwsccEc2NetworkInsightsAnalysisConfig) {
    super(scope, id, {
      terraformResourceType: 'awscc_ec2_network_insights_analysis',
      terraformGeneratorMetadata: {
        providerName: 'awscc',
        providerVersion: '1.112.0',
        providerVersionConstraint: '~> 1.0'
      },
      provider: config.provider,
      dependsOn: config.dependsOn,
      count: config.count,
      lifecycle: config.lifecycle,
      provisioners: config.provisioners,
      connection: config.connection,
      forEach: config.forEach
    });
    this._id = config.id;
  }

  // ==========
  // ATTRIBUTES
  // ==========

  // alternate_path_hints - computed: true, optional: false, required: false
  private _alternatePathHints = new DataAwsccEc2NetworkInsightsAnalysisAlternatePathHintsList(this, "alternate_path_hints", false);
  public get alternatePathHints() {
    return this._alternatePathHints;
  }

  // explanations - computed: true, optional: false, required: false
  private _explanations = new DataAwsccEc2NetworkInsightsAnalysisExplanationsList(this, "explanations", false);
  public get explanations() {
    return this._explanations;
  }

  // filter_in_arns - computed: true, optional: false, required: false
  public get filterInArns() {
    return this.getListAttribute('filter_in_arns');
  }

  // forward_path_components - computed: true, optional: false, required: false
  private _forwardPathComponents = new DataAwsccEc2NetworkInsightsAnalysisReturnPathComponentsList(this, "forward_path_components", false);
  public get forwardPathComponents() {
    return this._forwardPathComponents;
  }

  // id - computed: false, optional: false, required: true
  private _id?: string; 
  public get id() {
    return this.getStringAttribute('id');
  }
  public set id(value: string) {
    this._id = value;
  }
  // Temporarily expose input value. Use with caution.
  public get idInput() {
    return this._id;
  }

  // network_insights_analysis_arn - computed: true, optional: false, required: false
  public get networkInsightsAnalysisArn() {
    return this.getStringAttribute('network_insights_analysis_arn');
  }

  // network_insights_analysis_id - computed: true, optional: false, required: false
  public get networkInsightsAnalysisId() {
    return this.getStringAttribute('network_insights_analysis_id');
  }

  // network_insights_path_id - computed: true, optional: false, required: false
  public get networkInsightsPathId() {
    return this.getStringAttribute('network_insights_path_id');
  }

  // network_path_found - computed: true, optional: false, required: false
  public get networkPathFound() {
    return this.getBooleanAttribute('network_path_found');
  }

  // return_path_components - computed: true, optional: false, required: false
  private _returnPathComponents = new DataAwsccEc2NetworkInsightsAnalysisReturnPathComponentsList(this, "return_path_components", false);
  public get returnPathComponents() {
    return this._returnPathComponents;
  }

  // start_date - computed: true, optional: false, required: false
  public get startDate() {
    return this.getStringAttribute('start_date');
  }

  // status - computed: true, optional: false, required: false
  public get status() {
    return this.getStringAttribute('status');
  }

  // status_message - computed: true, optional: false, required: false
  public get statusMessage() {
    return this.getStringAttribute('status_message');
  }

  // tags - computed: true, optional: false, required: false
  private _tags = new DataAwsccEc2NetworkInsightsAnalysisTagsList(this, "tags", false);
  public get tags() {
    return this._tags;
  }

  // =========
  // SYNTHESIS
  // =========

  protected synthesizeAttributes(): { [name: string]: any } {
    return {
      id: cdktn.stringToTerraform(this._id),
    };
  }

  protected synthesizeHclAttributes(): { [name: string]: any } {
    const attrs = {
      id: {
        value: cdktn.stringToHclTerraform(this._id),
        isBlock: false,
        type: "simple",
        storageClassType: "string",
      },
    };

    // remove undefined attributes
    return Object.fromEntries(Object.entries(attrs).filter(([_, value]) => value !== undefined && value.value !== undefined ))
  }
}
