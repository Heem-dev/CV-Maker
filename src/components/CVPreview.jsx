export default function CVPreview({ formData }) {
  return (
    <div className="a4Page scale-[0.4] sm:scale-[0.7]">
      <div className="personalInfo">
        <h1 className="text-5xl font-bold mb-2">
          {formData.firstName} {formData.lastName}
        </h1>
        <div className="text-gray-600">
          <p>{formData.email}</p>
          <p>{formData.phoneNum}</p>
          <p>{formData.address}</p>
        </div>
      </div>

      <div className="education mt-6">
        <h2 className="text-4xl font-bold mb-2">Education</h2>
        <div>
          <h3 className="text-xl font-semibold">{formData.school}</h3>
          <p className="text-gray-600">{formData.major}</p>
          <p className="text-gray-500">
            {formData.startYear} - {formData.gradYear}
          </p>
        </div>
      </div>

      <div className="experience mt-6">
        <h2 className="text-4xl font-bold mb-2">Experience</h2>
        <div>
          <h3 className="text-xl font-semibold">{formData.position}</h3>
          <p className="font-medium">{formData.company}</p>
          <p className="text-gray-500">
            {formData.startDate} - {formData.endDate}
          </p>
          <p className="mt-2">{formData.description}</p>
        </div>
      </div>
    </div>
  );
}
