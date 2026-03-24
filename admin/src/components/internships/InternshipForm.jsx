import React, { useState, useEffect } from 'react';
import {
    Sheet,
    SheetContent,
    SheetHeader,
    SheetTitle,
    SheetDescription,
    SheetFooter
} from '@/components/ui/sheet';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import {
    Select,
    SelectContent,
    SelectItem,
    SelectTrigger,
    SelectValue
} from '@/components/ui/select';
import { toast } from 'sonner';
import adminApi from '@/lib/adminApi';
import { Loader2 } from 'lucide-react';
import './InternshipForm.css';

const InternshipForm = ({ open, onOpenChange, mode = 'create', initialData = null, onSuccess }) => {
    const [loading, setLoading] = useState(false);
    const [formData, setFormData] = useState({
        title: '',
        type: 'Online',
        domain: '',
        duration: '',
        status: 'Active',
        description: ''
    });

    useEffect(() => {
        if (open) {
            if (mode === 'edit' && initialData) {
                setFormData({ ...initialData });
            } else {
                setFormData({
                    title: '',
                    type: 'Online',
                    domain: '',
                    duration: '',
                    status: 'Active',
                    description: ''
                });
            }
        }
    }, [open, mode, initialData]);

    const handleSubmit = async (e) => {
        e.preventDefault();
        setLoading(true);
        try {
            if (mode === 'create') {
                // simulate API: adminApi.post('/api/internships', formData);
                await new Promise(r => setTimeout(r, 1000));
                const res = { data: { internship: { ...formData, _id: Date.now().toString(), createdAt: new Date().toISOString() } } };
                toast.success('Internship created successfully!');
                if (res.data?.internship) {
                    onSuccess(res.data.internship, 'create');
                } else {
                    onSuccess(res.data, 'create');
                }
            } else {
                // simulate API: adminApi.put(`/api/internships/${initialData._id}`, formData);
                await new Promise(r => setTimeout(r, 1000));
                const res = { data: { internship: { ...formData, _id: initialData._id, createdAt: initialData.createdAt } } };
                toast.success('Internship updated successfully!');
                if (res.data?.internship) {
                    onSuccess(res.data.internship, 'edit');
                } else {
                    onSuccess(res.data, 'edit');
                }
            }
            onOpenChange(false);
        } catch (error) {
            console.error("Error submitting form: ", error);
            toast.error(error.response?.data?.message || 'Failed to save internship');
        } finally {
            setLoading(false);
        }
    };

    return (
        <Sheet open={open} onOpenChange={onOpenChange}>
            <SheetContent className="sm:max-w-md border-l border-border bg-background overflow-y-auto">
                <SheetHeader className="mb-6">
                    <SheetTitle className="text-2xl font-bold tracking-tight">
                        {mode === 'create' ? 'Create Internship' : 'Edit Internship'}
                    </SheetTitle>
                    <SheetDescription className="text-muted-foreground">
                        {mode === 'create' ? 'Fill in the details to post a new internship.' : 'Update the details for this internship.'}
                    </SheetDescription>
                </SheetHeader>

                <form onSubmit={handleSubmit} className="internship-form-container">
                    <div className="form-group">
                        <label className="form-label">Title</label>
                        <Input
                            required
                            value={formData.title}
                            onChange={e => setFormData({ ...formData, title: e.target.value })}
                            placeholder="e.g. Frontend Developer Intern"
                            className="h-11 rounded-xl"
                        />
                    </div>

                    <div className="form-group">
                        <label className="form-label">Type</label>
                        <Select
                            value={formData.type}
                            onValueChange={val => setFormData({ ...formData, type: val })}
                        >
                            <SelectTrigger className="w-full h-11 rounded-xl">
                                <SelectValue placeholder="Select Type" />
                            </SelectTrigger>
                            <SelectContent>
                                <SelectItem value="Online">Online</SelectItem>
                                <SelectItem value="Offline">Offline</SelectItem>
                                <SelectItem value="Hybrid">Hybrid</SelectItem>
                            </SelectContent>
                        </Select>
                    </div>

                    <div className="form-group">
                        <label className="form-label">Domain</label>
                        <Input
                            required
                            value={formData.domain}
                            onChange={e => setFormData({ ...formData, domain: e.target.value })}
                            placeholder="e.g. Web Development"
                            className="h-11 rounded-xl"
                        />
                    </div>

                    <div className="form-group">
                        <label className="form-label">Duration</label>
                        <Input
                            required
                            value={formData.duration}
                            onChange={e => setFormData({ ...formData, duration: e.target.value })}
                            placeholder="e.g. 3 Months"
                            className="h-11 rounded-xl"
                        />
                    </div>

                    <div className="form-group">
                        <label className="form-label">Description <span className="text-muted-foreground font-normal">(optional)</span></label>
                        <textarea
                            className="flex min-h-[100px] w-full rounded-xl border border-input bg-transparent px-3 py-2 text-sm ring-offset-background placeholder:text-muted-foreground focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary focus-visible:ring-offset-2 disabled:cursor-not-allowed disabled:opacity-50"
                            value={formData.description}
                            onChange={e => setFormData({ ...formData, description: e.target.value })}
                            placeholder="Details about the role..."
                        />
                    </div>

                    {mode === 'edit' && (
                        <div className="form-group">
                            <label className="form-label">Status</label>
                            <Select
                                value={formData.status}
                                onValueChange={val => setFormData({ ...formData, status: val })}
                            >
                                <SelectTrigger className="w-full h-11 rounded-xl">
                                    <SelectValue />
                                </SelectTrigger>
                                <SelectContent>
                                    <SelectItem value="Active">Active</SelectItem>
                                    <SelectItem value="Closed">Closed</SelectItem>
                                </SelectContent>
                            </Select>
                        </div>
                    )}

                    <SheetFooter className="mt-8 flex gap-3 sm:justify-end">
                        <Button type="button" variant="outline" onClick={() => onOpenChange(false)} disabled={loading} className="w-full sm:w-auto h-11 rounded-xl">
                            Cancel
                        </Button>
                        <Button type="submit" disabled={loading} className="w-full sm:w-auto bg-primary hover:bg-primary/90 text-primary-foreground h-11 rounded-xl min-w-[100px] shadow-primary/20 shadow-lg">
                            {loading ? <Loader2 className="w-4 h-4 mr-2 animate-spin" /> : null}
                            {mode === 'create' ? 'Create' : 'Save Changes'}
                        </Button>
                    </SheetFooter>
                </form>
            </SheetContent>
        </Sheet>
    );
};

export default InternshipForm;
