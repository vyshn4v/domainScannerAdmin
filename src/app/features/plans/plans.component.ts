import { Component, OnInit, inject } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { PlansService, Plan, CreatePlanDto, UpdatePlanDto } from './plans.service';

@Component({
  selector: 'app-plans',
  standalone: true,
  imports: [CommonModule, FormsModule],
  templateUrl: './plans.component.html'
})
export class PlansComponent implements OnInit {
  private plansService = inject(PlansService);

  plans: Plan[] = [];
  isLoading = false;

  // Modal State
  showModal = false;
  isEditing = false;
  editingId: number | null = null;

  // Form Data
  formData: any = {
    planName: '',
    price: null,
    requestPerPlan: null,
    planValidityDays: null,
    isPermanentPlan: false,
    expiryDate: '',
    billingCycle: null
  };

  ngOnInit() {
    this.loadPlans();
  }

  loadPlans() {
    this.isLoading = true;
    this.plansService.getPlans().subscribe({
      next: (data) => {
        this.plans = data;
        this.isLoading = false;
      },
      error: (err) => {
        console.error('Failed to load plans', err);
        this.isLoading = false;
      }
    });
  }

  openAddModal() {
    this.isEditing = false;
    this.editingId = null;
    this.formData = {
      planName: '',
      price: null,
      requestPerPlan: null,
      planValidityDays: null,
      isPermanentPlan: false,
      expiryDate: '',
      billingCycle: null
    };
    this.showModal = true;
  }

  openEditModal(plan: Plan) {
    this.isEditing = true;
    this.editingId = plan.id;
    this.formData = {
      planName: plan.planName,
      price: plan.price,
      requestPerPlan: plan.requestPerPlan,
      planValidityDays: plan.planValidityDays,
      isPermanentPlan: plan.isPermanentPlan,
      expiryDate: plan.expiryDate ? new Date(plan.expiryDate).toISOString().split('T')[0] : '',
      billingCycle: plan.billingCycle || 'monthly'
    };
    this.showModal = true;
  }

  closeModal() {
    this.showModal = false;
  }

  savePlan(addAnother: boolean = false, form?: any) {
    if (form && form.invalid) return;

    const dataToSave = { 
      ...this.formData,
      price: Number(this.formData.price),
      requestPerPlan: Number(this.formData.requestPerPlan),
      planValidityDays: Number(this.formData.planValidityDays)
    };
    if (!dataToSave.expiryDate) {
      delete dataToSave.expiryDate;
    } else {
      dataToSave.expiryDate = new Date(dataToSave.expiryDate).toISOString();
    }

    if (this.isEditing && this.editingId) {
      this.plansService.updatePlan(this.editingId, dataToSave).subscribe({
        next: () => {
          this.loadPlans();
          this.closeModal();
        },
        error: (err) => console.error('Failed to update plan', err)
      });
    } else {
      this.plansService.createPlan(dataToSave).subscribe({
        next: () => {
          this.loadPlans();
          if (addAnother) {
            if (form) form.resetForm({
              planName: '',
              price: null,
              requestPerPlan: null,
              planValidityDays: null,
              isPermanentPlan: false,
              expiryDate: '',
              billingCycle: null
            });
            this.openAddModal(); // Reset internal state
          } else {
            this.closeModal();
          }
        },
        error: (err) => console.error('Failed to create plan', err)
      });
    }
  }

  deletePlan(id: number) {
    if (confirm('Are you sure you want to delete this plan?')) {
      this.plansService.deletePlan(id).subscribe({
        next: () => this.loadPlans(),
        error: (err) => console.error('Failed to delete plan', err)
      });
    }
  }
}
