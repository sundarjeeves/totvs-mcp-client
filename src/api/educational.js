export class TOTVSEducationalClient {
  constructor(apiClient) {
    this.apiClient = apiClient;
  }

  // ========================================
  // STUDENT MANAGEMENT
  // ========================================
  
  async getStudents(params = {}) {
    return await this.apiClient.get('/educational/students', params);
  }
  
  async getStudent(id) {
    return await this.apiClient.get(`/educational/students/${id}`);
  }
  
  async createStudent(studentData) {
    return await this.apiClient.post('/educational/students', studentData);
  }
  
  async updateStudent(id, studentData) {
    return await this.apiClient.put(`/educational/students/${id}`, studentData);
  }
  
  async deleteStudent(id) {
    return await this.apiClient.delete(`/educational/students/${id}`);
  }
  
  async getStudentEnrollments(studentId) {
    return await this.apiClient.get(`/educational/students/${studentId}/enrollments`);
  }
  
  async getStudentAcademicRecord(studentId) {
    return await this.apiClient.get(`/educational/students/${studentId}/academic-record`);
  }
  
  async getStudentAttendance(studentId, params = {}) {
    return await this.apiClient.get(`/educational/students/${studentId}/attendance`, params);
  }
  
  async getStudentGrades(studentId, params = {}) {
    return await this.apiClient.get(`/educational/students/${studentId}/grades`, params);
  }

  // ========================================
  // COURSE MANAGEMENT
  // ========================================
  
  async getCourses(params = {}) {
    return await this.apiClient.get('/educational/courses', params);
  }
  
  async getCourse(id) {
    return await this.apiClient.get(`/educational/courses/${id}`);
  }
  
  async createCourse(courseData) {
    return await this.apiClient.post('/educational/courses', courseData);
  }
  
  async updateCourse(id, courseData) {
    return await this.apiClient.put(`/educational/courses/${id}`, courseData);
  }
  
  async deleteCourse(id) {
    return await this.apiClient.delete(`/educational/courses/${id}`);
  }
  
  async getCourseSyllabus(courseId) {
    return await this.apiClient.get(`/educational/courses/${courseId}/syllabus`);
  }
  
  async updateCourseSyllabus(courseId, syllabusData) {
    return await this.apiClient.put(`/educational/courses/${courseId}/syllabus`, syllabusData);
  }
  
  async getCoursePrerequisites(courseId) {
    return await this.apiClient.get(`/educational/courses/${courseId}/prerequisites`);
  }
  
  async addCoursePrerequisite(courseId, prerequisiteData) {
    return await this.apiClient.post(`/educational/courses/${courseId}/prerequisites`, prerequisiteData);
  }

  // ========================================
  // CLASS & SECTION MANAGEMENT
  // ========================================
  
  async getClasses(params = {}) {
    return await this.apiClient.get('/educational/classes', params);
  }
  
  async getClass(id) {
    return await this.apiClient.get(`/educational/classes/${id}`);
  }
  
  async createClass(classData) {
    return await this.apiClient.post('/educational/classes', classData);
  }
  
  async updateClass(id, classData) {
    return await this.apiClient.put(`/educational/classes/${id}`, classData);
  }
  
  async deleteClass(id) {
    return await this.apiClient.delete(`/educational/classes/${id}`);
  }
  
  async getClassStudents(classId) {
    return await this.apiClient.get(`/educational/classes/${classId}/students`);
  }
  
  async addStudentToClass(classId, studentId) {
    return await this.apiClient.post(`/educational/classes/${classId}/students`, { studentId });
  }
  
  async removeStudentFromClass(classId, studentId) {
    return await this.apiClient.delete(`/educational/classes/${classId}/students/${studentId}`);
  }
  
  async getClassSchedule(classId) {
    return await this.apiClient.get(`/educational/classes/${classId}/schedule`);
  }

  // ========================================
  // FACULTY & STAFF MANAGEMENT
  // ========================================
  
  async getFaculty(params = {}) {
    return await this.apiClient.get('/educational/faculty', params);
  }
  
  async getFacultyMember(id) {
    return await this.apiClient.get(`/educational/faculty/${id}`);
  }
  
  async createFacultyMember(facultyData) {
    return await this.apiClient.post('/educational/faculty', facultyData);
  }
  
  async updateFacultyMember(id, facultyData) {
    return await this.apiClient.put(`/educational/faculty/${id}`, facultyData);
  }
  
  async deleteFacultyMember(id) {
    return await this.apiClient.delete(`/educational/faculty/${id}`);
  }
  
  async getFacultyWorkload(facultyId, params = {}) {
    return await this.apiClient.get(`/educational/faculty/${facultyId}/workload`, params);
  }
  
  async getFacultyQualifications(facultyId) {
    return await this.apiClient.get(`/educational/faculty/${facultyId}/qualifications`);
  }
  
  async addFacultyQualification(facultyId, qualificationData) {
    return await this.apiClient.post(`/educational/faculty/${facultyId}/qualifications`, qualificationData);
  }

  // ========================================
  // ENROLLMENT & REGISTRATION
  // ========================================
  
  async getEnrollments(params = {}) {
    return await this.apiClient.get('/educational/enrollments', params);
  }
  
  async getEnrollment(id) {
    return await this.apiClient.get(`/educational/enrollments/${id}`);
  }
  
  async createEnrollment(enrollmentData) {
    return await this.apiClient.post('/educational/enrollments', enrollmentData);
  }
  
  async updateEnrollment(id, enrollmentData) {
    return await this.apiClient.put(`/educational/enrollments/${id}`, enrollmentData);
  }
  
  async deleteEnrollment(id) {
    return await this.apiClient.delete(`/educational/enrollments/${id}`);
  }
  
  async approveEnrollment(id) {
    return await this.apiClient.post(`/educational/enrollments/${id}/approve`);
  }
  
  async rejectEnrollment(id, reason) {
    return await this.apiClient.post(`/educational/enrollments/${id}/reject`, { reason });
  }
  
  async getEnrollmentStatus(id) {
    return await this.apiClient.get(`/educational/enrollments/${id}/status`);
  }

  // ========================================
  // GRADING & ASSESSMENT
  // ========================================
  
  async getAssignments(params = {}) {
    return await this.apiClient.get('/educational/assignments', params);
  }
  
  async getAssignment(id) {
    return await this.apiClient.get(`/educational/assignments/${id}`);
  }
  
  async createAssignment(assignmentData) {
    return await this.apiClient.post('/educational/assignments', assignmentData);
  }
  
  async updateAssignment(id, assignmentData) {
    return await this.apiClient.put(`/educational/assignments/${id}`, assignmentData);
  }
  
  async deleteAssignment(id) {
    return await this.apiClient.delete(`/educational/assignments/${id}`);
  }
  
  async submitAssignment(assignmentId, submissionData) {
    return await this.apiClient.post(`/educational/assignments/${assignmentId}/submissions`, submissionData);
  }
  
  async gradeAssignment(assignmentId, studentId, gradeData) {
    return await this.apiClient.put(`/educational/assignments/${assignmentId}/submissions/${studentId}/grade`, gradeData);
  }
  
  async getGradebook(classId, params = {}) {
    return await this.apiClient.get(`/educational/classes/${classId}/gradebook`, params);
  }

  // ========================================
  // ATTENDANCE TRACKING
  // ========================================
  
  async getAttendanceRecords(params = {}) {
    return await this.apiClient.get('/educational/attendance', params);
  }
  
  async markAttendance(attendanceData) {
    return await this.apiClient.post('/educational/attendance', attendanceData);
  }
  
  async updateAttendance(id, attendanceData) {
    return await this.apiClient.put(`/educational/attendance/${id}`, attendanceData);
  }
  
  async getAttendanceReport(params = {}) {
    return await this.apiClient.get('/educational/attendance/report', params);
  }
  
  async getStudentAttendanceSummary(studentId, params = {}) {
    return await this.apiClient.get(`/educational/students/${studentId}/attendance/summary`, params);
  }

  // ========================================
  // ACADEMIC CALENDAR
  // ========================================
  
  async getAcademicCalendar(params = {}) {
    return await this.apiClient.get('/educational/academic-calendar', params);
  }
  
  async getAcademicTerms(params = {}) {
    return await this.apiClient.get('/educational/academic-terms', params);
  }
  
  async getAcademicTerm(id) {
    return await this.apiClient.get(`/educational/academic-terms/${id}`);
  }
  
  async createAcademicTerm(termData) {
    return await this.apiClient.post('/educational/academic-terms', termData);
  }
  
  async updateAcademicTerm(id, termData) {
    return await this.apiClient.put(`/educational/academic-terms/${id}`, termData);
  }
  
  async deleteAcademicTerm(id) {
    return await this.apiClient.delete(`/educational/academic-terms/${id}`);
  }

  // ========================================
  // FINANCIAL AID & TUITION
  // ========================================
  
  async getFinancialAidApplications(params = {}) {
    return await this.apiClient.get('/educational/financial-aid', params);
  }
  
  async getFinancialAidApplication(id) {
    return await this.apiClient.get(`/educational/financial-aid/${id}`);
  }
  
  async createFinancialAidApplication(applicationData) {
    return await this.apiClient.post('/educational/financial-aid', applicationData);
  }
  
  async updateFinancialAidApplication(id, applicationData) {
    return await this.apiClient.put(`/educational/financial-aid/${id}`, applicationData);
  }
  
  async approveFinancialAid(id, amount) {
    return await this.apiClient.post(`/educational/financial-aid/${id}/approve`, { amount });
  }
  
  async rejectFinancialAid(id, reason) {
    return await this.apiClient.post(`/educational/financial-aid/${id}/reject`, { reason });
  }
  
  async getTuitionFees(params = {}) {
    return await this.apiClient.get('/educational/tuition-fees', params);
  }
  
  async updateTuitionFees(feeData) {
    return await this.apiClient.put('/educational/tuition-fees', feeData);
  }

  // ========================================
  // LIBRARY & RESOURCES
  // ========================================
  
  async getLibraryResources(params = {}) {
    return await this.apiClient.get('/educational/library/resources', params);
  }
  
  async getLibraryResource(id) {
    return await this.apiClient.get(`/educational/library/resources/${id}`);
  }
  
  async checkOutResource(resourceId, studentId) {
    return await this.apiClient.post(`/educational/library/resources/${resourceId}/checkout`, { studentId });
  }
  
  async returnResource(resourceId, studentId) {
    return await this.apiClient.post(`/educational/library/resources/${resourceId}/return`, { studentId });
  }
  
  async getStudentCheckouts(studentId) {
    return await this.apiClient.get(`/educational/students/${studentId}/library-checkouts`);
  }

  // ========================================
  // REPORTING & ANALYTICS
  // ========================================
  
  async getEnrollmentReport(params = {}) {
    return await this.apiClient.get('/educational/reports/enrollment', params);
  }
  
  async getAcademicPerformanceReport(params = {}) {
    return await this.apiClient.get('/educational/reports/academic-performance', params);
  }
  
  async getRetentionReport(params = {}) {
    return await this.apiClient.get('/educational/reports/retention', params);
  }
  
  async getGraduationReport(params = {}) {
    return await this.apiClient.get('/educational/reports/graduation', params);
  }
  
  async getFacultyWorkloadReport(params = {}) {
    return await this.apiClient.get('/educational/reports/faculty-workload', params);
  }
} 