import React, { useState, useEffect } from 'react';
import Icon from '../../../components/AppIcon';
import Button from '../../../components/ui/Button';
import Input from '../../../components/ui/Input';
import { Checkbox } from '../../../components/ui/Checkbox';

const StudentManagementModal = ({ isOpen, onClose, courseId, courseName }) => {
  const [searchQuery, setSearchQuery] = useState('');
  const [selectedStudents, setSelectedStudents] = useState([]);
  const [availableStudents, setAvailableStudents] = useState([]);
  const [assignedStudents, setAssignedStudents] = useState([]);

  useEffect(() => {
    if (isOpen) {
      const mockAvailable = [
      { id: 1, name: 'Sarah Johnson', email: 'sarah.j@example.com', avatar: "https://img.rocket.new/generatedImages/rocket_gen_img_1b27bbd7b-1763296069519.png", avatarAlt: 'Professional headshot of young woman with brown hair in business attire' },
      { id: 2, name: 'Michael Chen', email: 'michael.c@example.com', avatar: "https://img.rocket.new/generatedImages/rocket_gen_img_1099a56aa-1763296495491.png", avatarAlt: 'Professional headshot of Asian man with glasses in formal suit' },
      { id: 3, name: 'Emily Rodriguez', email: 'emily.r@example.com', avatar: "https://img.rocket.new/generatedImages/rocket_gen_img_1420e84f9-1763293742638.png", avatarAlt: 'Professional headshot of Hispanic woman with long dark hair' }];


      const mockAssigned = [
      { id: 4, name: 'David Kim', email: 'david.k@example.com', avatar: "https://img.rocket.new/generatedImages/rocket_gen_img_1d4884314-1763296936686.png", avatarAlt: 'Professional headshot of young man with short black hair', progress: 75 },
      { id: 5, name: 'Lisa Anderson', email: 'lisa.a@example.com', avatar: "https://img.rocket.new/generatedImages/rocket_gen_img_1e6e945e2-1764866141793.png", avatarAlt: 'Professional headshot of blonde woman in blue blazer', progress: 45 }];


      setAvailableStudents(mockAvailable);
      setAssignedStudents(mockAssigned);
    }
  }, [isOpen, courseId]);

  const handleSelectStudent = (studentId) => {
    setSelectedStudents((prev) =>
    prev?.includes(studentId) ?
    prev?.filter((id) => id !== studentId) :
    [...prev, studentId]
    );
  };

  const handleAssignStudents = () => {
    const studentsToAssign = availableStudents?.filter((s) => selectedStudents?.includes(s?.id));
    setAssignedStudents((prev) => [...prev, ...studentsToAssign?.map((s) => ({ ...s, progress: 0 }))]);
    setAvailableStudents((prev) => prev?.filter((s) => !selectedStudents?.includes(s?.id)));
    setSelectedStudents([]);
  };

  const handleRemoveStudent = (studentId) => {
    const studentToRemove = assignedStudents?.find((s) => s?.id === studentId);
    if (studentToRemove) {
      const { progress, ...student } = studentToRemove;
      setAvailableStudents((prev) => [...prev, student]);
      setAssignedStudents((prev) => prev?.filter((s) => s?.id !== studentId));
    }
  };

  const filteredAvailable = availableStudents?.filter((student) =>
  student?.name?.toLowerCase()?.includes(searchQuery?.toLowerCase()) ||
  student?.email?.toLowerCase()?.includes(searchQuery?.toLowerCase())
  );

  if (!isOpen) return null;

  return (
    <div className="fixed inset-0 bg-foreground/50 z-modal flex items-center justify-center p-4 animate-fade-in">
      <div className="bg-card border border-border rounded-lg shadow-xl max-w-4xl w-full max-h-[90vh] overflow-hidden elevation-modal">
        <div className="flex items-center justify-between p-6 border-b border-border">
          <div>
            <h2 className="text-xl font-semibold text-foreground">Manage Students</h2>
            <p className="text-sm text-muted-foreground mt-1">{courseName}</p>
          </div>
          <button
            onClick={onClose}
            className="p-2 hover:bg-muted rounded-lg transition-micro focus-ring"
            aria-label="Close modal">

            <Icon name="X" size={24} color="var(--color-foreground)" />
          </button>
        </div>

        <div className="p-6 overflow-y-auto custom-scrollbar" style={{ maxHeight: 'calc(90vh - 180px)' }}>
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
            <div className="space-y-4">
              <div className="flex items-center justify-between">
                <h3 className="font-semibold text-foreground">Available Students</h3>
                <span className="text-sm text-muted-foreground">{filteredAvailable?.length} students</span>
              </div>
              
              <Input
                type="search"
                placeholder="Search students..."
                value={searchQuery}
                onChange={(e) => setSearchQuery(e?.target?.value)} />


              <div className="space-y-2 max-h-[400px] overflow-y-auto custom-scrollbar">
                {filteredAvailable?.length === 0 ?
                <div className="text-center py-8">
                    <Icon name="Users" size={48} color="var(--color-muted-foreground)" className="mx-auto mb-3" />
                    <p className="text-muted-foreground">No students available</p>
                  </div> :

                filteredAvailable?.map((student) =>
                <div
                  key={student?.id}
                  className="flex items-center space-x-3 p-3 rounded-lg border border-border hover:bg-muted/50 transition-micro">

                      <Checkbox
                    checked={selectedStudents?.includes(student?.id)}
                    onChange={() => handleSelectStudent(student?.id)} />

                      <img
                    src={student?.avatar}
                    alt={student?.avatarAlt}
                    className="w-10 h-10 rounded-full object-cover" />

                      <div className="flex-1 min-w-0">
                        <p className="text-sm font-medium text-foreground truncate">{student?.name}</p>
                        <p className="text-xs text-muted-foreground truncate">{student?.email}</p>
                      </div>
                    </div>
                )
                }
              </div>

              {selectedStudents?.length > 0 &&
              <Button
                variant="default"
                fullWidth
                iconName="UserPlus"
                iconPosition="left"
                onClick={handleAssignStudents}>

                  Assign {selectedStudents?.length} Student{selectedStudents?.length > 1 ? 's' : ''}
                </Button>
              }
            </div>

            <div className="space-y-4">
              <div className="flex items-center justify-between">
                <h3 className="font-semibold text-foreground">Assigned Students</h3>
                <span className="text-sm text-muted-foreground">{assignedStudents?.length} students</span>
              </div>

              <div className="space-y-2 max-h-[500px] overflow-y-auto custom-scrollbar">
                {assignedStudents?.length === 0 ?
                <div className="text-center py-8">
                    <Icon name="UserX" size={48} color="var(--color-muted-foreground)" className="mx-auto mb-3" />
                    <p className="text-muted-foreground">No students assigned yet</p>
                  </div> :

                assignedStudents?.map((student) =>
                <div
                  key={student?.id}
                  className="p-4 rounded-lg border border-border space-y-3">

                      <div className="flex items-center justify-between">
                        <div className="flex items-center space-x-3">
                          <img
                        src={student?.avatar}
                        alt={student?.avatarAlt}
                        className="w-10 h-10 rounded-full object-cover" />

                          <div>
                            <p className="text-sm font-medium text-foreground">{student?.name}</p>
                            <p className="text-xs text-muted-foreground">{student?.email}</p>
                          </div>
                        </div>
                        <button
                      onClick={() => handleRemoveStudent(student?.id)}
                      className="p-2 hover:bg-destructive/10 text-destructive rounded-lg transition-micro focus-ring"
                      aria-label={`Remove ${student?.name}`}>

                          <Icon name="UserMinus" size={18} color="var(--color-destructive)" />
                        </button>
                      </div>
                      <div className="space-y-1">
                        <div className="flex items-center justify-between text-sm">
                          <span className="text-muted-foreground">Progress</span>
                          <span className="font-medium text-foreground">{student?.progress}%</span>
                        </div>
                        <div className="progress-bar">
                          <div
                        className="progress-fill"
                        style={{ width: `${student?.progress}%` }} />

                        </div>
                      </div>
                    </div>
                )
                }
              </div>
            </div>
          </div>
        </div>

        <div className="flex items-center justify-end space-x-3 p-6 border-t border-border">
          <Button variant="outline" onClick={onClose}>
            Close
          </Button>
          <Button variant="default" onClick={onClose}>
            Save Changes
          </Button>
        </div>
      </div>
    </div>);

};

export default StudentManagementModal;