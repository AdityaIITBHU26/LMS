import React, { useState } from 'react';
import Icon from '../../../components/AppIcon';
import Image from '../../../components/AppImage';
import Button from '../../../components/ui/Button';
import Input from '../../../components/ui/Input';
import Select from '../../../components/ui/Select';

const UserManagementTab = () => {
  const [searchQuery, setSearchQuery] = useState('');
  const [roleFilter, setRoleFilter] = useState('all');
  const [statusFilter, setStatusFilter] = useState('all');
  const [selectedUsers, setSelectedUsers] = useState([]);

  const users = [
  {
    id: 1,
    name: "Sarah Johnson",
    email: "sarah.johnson@email.com",
    avatar: "https://img.rocket.new/generatedImages/rocket_gen_img_10b2ea6a8-1763295411942.png",
    avatarAlt: "Professional headshot of young woman with blonde hair wearing navy blazer",
    role: "mentor",
    status: "pending",
    registeredDate: "2025-12-15",
    lastActive: "2025-12-17"
  },
  {
    id: 2,
    name: "Michael Chen",
    email: "michael.chen@email.com",
    avatar: "https://img.rocket.new/generatedImages/rocket_gen_img_13a48293d-1763296098326.png",
    avatarAlt: "Professional headshot of Asian man with black hair in gray suit",
    role: "mentor",
    status: "pending",
    registeredDate: "2025-12-14",
    lastActive: "2025-12-16"
  },
  {
    id: 3,
    name: "Emily Rodriguez",
    email: "emily.rodriguez@email.com",
    avatar: "https://img.rocket.new/generatedImages/rocket_gen_img_16473791c-1763293515771.png",
    avatarAlt: "Professional headshot of Hispanic woman with brown hair wearing white blouse",
    role: "student",
    status: "active",
    registeredDate: "2025-12-10",
    lastActive: "2025-12-18"
  },
  {
    id: 4,
    name: "David Thompson",
    email: "david.thompson@email.com",
    avatar: "https://img.rocket.new/generatedImages/rocket_gen_img_187ac2848-1764684680250.png",
    avatarAlt: "Professional headshot of Caucasian man with brown hair in blue shirt",
    role: "student",
    status: "active",
    registeredDate: "2025-12-08",
    lastActive: "2025-12-18"
  },
  {
    id: 5,
    name: "Priya Patel",
    email: "priya.patel@email.com",
    avatar: "https://img.rocket.new/generatedImages/rocket_gen_img_1c6a0feff-1763294815529.png",
    avatarAlt: "Professional headshot of Indian woman with long black hair wearing red top",
    role: "mentor",
    status: "active",
    registeredDate: "2025-11-28",
    lastActive: "2025-12-17"
  },
  {
    id: 6,
    name: "James Wilson",
    email: "james.wilson@email.com",
    avatar: "https://img.rocket.new/generatedImages/rocket_gen_img_182183743-1763294553218.png",
    avatarAlt: "Professional headshot of African American man with short hair in black suit",
    role: "student",
    status: "inactive",
    registeredDate: "2025-11-20",
    lastActive: "2025-12-01"
  }];


  const roleOptions = [
  { value: 'all', label: 'All Roles' },
  { value: 'student', label: 'Students' },
  { value: 'mentor', label: 'Mentors' },
  { value: 'admin', label: 'Admins' }];


  const statusOptions = [
  { value: 'all', label: 'All Status' },
  { value: 'active', label: 'Active' },
  { value: 'pending', label: 'Pending' },
  { value: 'inactive', label: 'Inactive' }];


  const filteredUsers = users?.filter((user) => {
    const matchesSearch = user?.name?.toLowerCase()?.includes(searchQuery?.toLowerCase()) ||
    user?.email?.toLowerCase()?.includes(searchQuery?.toLowerCase());
    const matchesRole = roleFilter === 'all' || user?.role === roleFilter;
    const matchesStatus = statusFilter === 'all' || user?.status === statusFilter;
    return matchesSearch && matchesRole && matchesStatus;
  });

  const pendingMentors = filteredUsers?.filter((user) => user?.role === 'mentor' && user?.status === 'pending');

  const handleSelectUser = (userId) => {
    setSelectedUsers((prev) =>
    prev?.includes(userId) ?
    prev?.filter((id) => id !== userId) :
    [...prev, userId]
    );
  };

  const handleSelectAll = () => {
    if (selectedUsers?.length === filteredUsers?.length) {
      setSelectedUsers([]);
    } else {
      setSelectedUsers(filteredUsers?.map((user) => user?.id));
    }
  };

  const handleApprove = (userId) => {
    console.log('Approving user:', userId);
  };

  const handleReject = (userId) => {
    console.log('Rejecting user:', userId);
  };

  const handleBulkApprove = () => {
    console.log('Bulk approving users:', selectedUsers);
    setSelectedUsers([]);
  };

  const handleEditUser = (userId) => {
    console.log('Editing user:', userId);
  };

  const handleDeactivate = (userId) => {
    console.log('Deactivating user:', userId);
  };

  const handleExport = () => {
    console.log('Exporting user data');
  };

  const getStatusBadge = (status) => {
    const styles = {
      active: 'bg-success/10 text-success border-success/20',
      pending: 'bg-warning/10 text-warning border-warning/20',
      inactive: 'bg-muted text-muted-foreground border-border'
    };

    return (
      <span className={`inline-flex items-center px-2.5 py-1 rounded-full text-xs font-medium border ${styles?.[status]}`}>
        {status?.charAt(0)?.toUpperCase() + status?.slice(1)}
      </span>);

  };

  const getRoleBadge = (role) => {
    const styles = {
      student: 'bg-primary/10 text-primary border-primary/20',
      mentor: 'bg-accent/10 text-accent border-accent/20',
      admin: 'bg-secondary/10 text-secondary border-secondary/20'
    };

    return (
      <span className={`inline-flex items-center px-2.5 py-1 rounded-full text-xs font-medium border ${styles?.[role]}`}>
        {role?.charAt(0)?.toUpperCase() + role?.slice(1)}
      </span>);

  };

  return (
    <div className="space-y-6">
      {pendingMentors?.length > 0 &&
      <div className="bg-warning/5 border border-warning/20 rounded-lg p-6">
          <div className="flex items-start justify-between mb-4">
            <div className="flex items-center space-x-3">
              <div className="flex items-center justify-center w-10 h-10 bg-warning/10 rounded-lg">
                <Icon name="AlertCircle" size={20} color="var(--color-warning)" />
              </div>
              <div>
                <h3 className="text-lg font-semibold text-foreground">Pending Mentor Approvals</h3>
                <p className="text-sm text-muted-foreground">{pendingMentors?.length} mentor{pendingMentors?.length !== 1 ? 's' : ''} awaiting approval</p>
              </div>
            </div>
            {selectedUsers?.length > 0 &&
          <Button variant="default" size="sm" iconName="CheckCircle2" onClick={handleBulkApprove}>
                Approve Selected ({selectedUsers?.length})
              </Button>
          }
          </div>

          <div className="space-y-3">
            {pendingMentors?.map((mentor) =>
          <div key={mentor?.id} className="bg-card border border-border rounded-lg p-4 hover:shadow-md transition-micro">
                <div className="flex items-center justify-between">
                  <div className="flex items-center space-x-4">
                    <input
                  type="checkbox"
                  checked={selectedUsers?.includes(mentor?.id)}
                  onChange={() => handleSelectUser(mentor?.id)}
                  className="w-4 h-4 rounded border-border text-primary focus:ring-2 focus:ring-primary focus:ring-offset-2" />

                    <Image
                  src={mentor?.avatar}
                  alt={mentor?.avatarAlt}
                  className="w-12 h-12 rounded-full object-cover" />

                    <div>
                      <h4 className="font-medium text-foreground">{mentor?.name}</h4>
                      <p className="text-sm text-muted-foreground">{mentor?.email}</p>
                    </div>
                  </div>
                  <div className="flex items-center space-x-2">
                    <Button variant="success" size="sm" iconName="Check" onClick={() => handleApprove(mentor?.id)}>
                      Approve
                    </Button>
                    <Button variant="destructive" size="sm" iconName="X" onClick={() => handleReject(mentor?.id)}>
                      Reject
                    </Button>
                  </div>
                </div>
              </div>
          )}
          </div>
        </div>
      }
      <div className="bg-card border border-border rounded-lg p-6">
        <div className="flex flex-col lg:flex-row lg:items-center lg:justify-between gap-4 mb-6">
          <div>
            <h3 className="text-lg font-semibold text-foreground">All Users</h3>
            <p className="text-sm text-muted-foreground">{filteredUsers?.length} user{filteredUsers?.length !== 1 ? 's' : ''} found</p>
          </div>
          <div className="flex flex-col sm:flex-row gap-3">
            <div className="w-full sm:w-64">
              <Input
                type="search"
                placeholder="Search users..."
                value={searchQuery}
                onChange={(e) => setSearchQuery(e?.target?.value)} />

            </div>
            <Select
              options={roleOptions}
              value={roleFilter}
              onChange={setRoleFilter}
              placeholder="Filter by role" />

            <Select
              options={statusOptions}
              value={statusFilter}
              onChange={setStatusFilter}
              placeholder="Filter by status" />

            <Button variant="outline" size="default" iconName="Download" onClick={handleExport}>
              Export
            </Button>
          </div>
        </div>

        <div className="hidden lg:block overflow-x-auto custom-scrollbar">
          <table className="w-full">
            <thead>
              <tr className="border-b border-border">
                <th className="text-left py-3 px-4">
                  <input
                    type="checkbox"
                    checked={selectedUsers?.length === filteredUsers?.length && filteredUsers?.length > 0}
                    onChange={handleSelectAll}
                    className="w-4 h-4 rounded border-border text-primary focus:ring-2 focus:ring-primary focus:ring-offset-2" />

                </th>
                <th className="text-left py-3 px-4 text-sm font-semibold text-foreground">User</th>
                <th className="text-left py-3 px-4 text-sm font-semibold text-foreground">Role</th>
                <th className="text-left py-3 px-4 text-sm font-semibold text-foreground">Status</th>
                <th className="text-left py-3 px-4 text-sm font-semibold text-foreground">Registered</th>
                <th className="text-left py-3 px-4 text-sm font-semibold text-foreground">Last Active</th>
                <th className="text-right py-3 px-4 text-sm font-semibold text-foreground">Actions</th>
              </tr>
            </thead>
            <tbody>
              {filteredUsers?.map((user) =>
              <tr key={user?.id} className="border-b border-border hover:bg-muted/50 transition-micro">
                  <td className="py-3 px-4">
                    <input
                    type="checkbox"
                    checked={selectedUsers?.includes(user?.id)}
                    onChange={() => handleSelectUser(user?.id)}
                    className="w-4 h-4 rounded border-border text-primary focus:ring-2 focus:ring-primary focus:ring-offset-2" />

                  </td>
                  <td className="py-3 px-4">
                    <div className="flex items-center space-x-3">
                      <Image
                      src={user?.avatar}
                      alt={user?.avatarAlt}
                      className="w-10 h-10 rounded-full object-cover" />

                      <div>
                        <p className="font-medium text-foreground">{user?.name}</p>
                        <p className="text-sm text-muted-foreground">{user?.email}</p>
                      </div>
                    </div>
                  </td>
                  <td className="py-3 px-4">{getRoleBadge(user?.role)}</td>
                  <td className="py-3 px-4">{getStatusBadge(user?.status)}</td>
                  <td className="py-3 px-4 text-sm text-muted-foreground">
                    {new Date(user.registeredDate)?.toLocaleDateString('en-US', { month: 'short', day: 'numeric', year: 'numeric' })}
                  </td>
                  <td className="py-3 px-4 text-sm text-muted-foreground">
                    {new Date(user.lastActive)?.toLocaleDateString('en-US', { month: 'short', day: 'numeric', year: 'numeric' })}
                  </td>
                  <td className="py-3 px-4">
                    <div className="flex items-center justify-end space-x-2">
                      <Button variant="ghost" size="icon" iconName="Edit2" onClick={() => handleEditUser(user?.id)} />
                      {user?.status === 'active' &&
                    <Button variant="ghost" size="icon" iconName="UserX" onClick={() => handleDeactivate(user?.id)} />
                    }
                    </div>
                  </td>
                </tr>
              )}
            </tbody>
          </table>
        </div>

        <div className="lg:hidden space-y-4">
          {filteredUsers?.map((user) =>
          <div key={user?.id} className="bg-muted/30 border border-border rounded-lg p-4">
              <div className="flex items-start justify-between mb-3">
                <div className="flex items-center space-x-3">
                  <input
                  type="checkbox"
                  checked={selectedUsers?.includes(user?.id)}
                  onChange={() => handleSelectUser(user?.id)}
                  className="w-4 h-4 rounded border-border text-primary focus:ring-2 focus:ring-primary focus:ring-offset-2 mt-1" />

                  <Image
                  src={user?.avatar}
                  alt={user?.avatarAlt}
                  className="w-12 h-12 rounded-full object-cover" />

                  <div>
                    <h4 className="font-medium text-foreground">{user?.name}</h4>
                    <p className="text-sm text-muted-foreground">{user?.email}</p>
                  </div>
                </div>
              </div>
              <div className="grid grid-cols-2 gap-3 mb-3">
                <div>
                  <p className="text-xs text-muted-foreground mb-1">Role</p>
                  {getRoleBadge(user?.role)}
                </div>
                <div>
                  <p className="text-xs text-muted-foreground mb-1">Status</p>
                  {getStatusBadge(user?.status)}
                </div>
                <div>
                  <p className="text-xs text-muted-foreground mb-1">Registered</p>
                  <p className="text-sm text-foreground">
                    {new Date(user.registeredDate)?.toLocaleDateString('en-US', { month: 'short', day: 'numeric' })}
                  </p>
                </div>
                <div>
                  <p className="text-xs text-muted-foreground mb-1">Last Active</p>
                  <p className="text-sm text-foreground">
                    {new Date(user.lastActive)?.toLocaleDateString('en-US', { month: 'short', day: 'numeric' })}
                  </p>
                </div>
              </div>
              <div className="flex items-center space-x-2">
                <Button variant="outline" size="sm" iconName="Edit2" fullWidth onClick={() => handleEditUser(user?.id)}>
                  Edit
                </Button>
                {user?.status === 'active' &&
              <Button variant="destructive" size="sm" iconName="UserX" fullWidth onClick={() => handleDeactivate(user?.id)}>
                    Deactivate
                  </Button>
              }
              </div>
            </div>
          )}
        </div>
      </div>
    </div>);

};

export default UserManagementTab;