import { Link } from 'react-router-dom';

const About = () => {
  return (
    <div className="max-w-4xl mx-auto">
      <div className="text-center">
        <h1 className="text-3xl font-extrabold text-gray-900 sm:text-4xl">
          About Store Ratings
        </h1>
        <p className="mt-4 text-xl text-gray-500">
          Helping you make better shopping decisions through community-powered reviews.
        </p>
      </div>

      <div className="mt-12">
        <div className="prose prose-blue prose-lg text-gray-500 mx-auto">
          <p>
            Store Ratings was founded in 2023 with a simple mission: to help people find the best stores
            and share their shopping experiences with others. We believe that honest reviews from real
            customers can help everyone make better purchasing decisions.
          </p>
          
          <h2 className="text-2xl font-bold text-gray-900 mt-8">Our Story</h2>
          <p>
            After countless disappointing shopping experiences and difficulty finding reliable store reviews,
            our team set out to create a platform where shoppers could share their honest opinions and help
            others in their community. What started as a small project has grown into a trusted resource
            for shoppers across the country.
          </p>
          
          <h2 className="text-2xl font-bold text-gray-900 mt-8">How We Work</h2>
          <p>
            Our platform relies on contributions from people like you. When you write a review, you're helping
            millions of shoppers make better decisions. We use a combination of automated systems and human
            moderation to ensure that all reviews are genuine and helpful.
          </p>
          
          <h2 className="text-2xl font-bold text-gray-900 mt-8">Our Values</h2>
          <ul className="list-disc pl-5 space-y-2">
            <li><strong>Honesty:</strong> We encourage authentic, unbiased reviews from real customers.</li>
            <li><strong>Transparency:</strong> We're open about how we operate and how we make money.</li>
            <li><strong>Community:</strong> We believe in the power of community to help each other.</li>
            <li><strong>Continuous Improvement:</strong> We're always working to make our platform better.</li>
          </ul>
          
          <div className="mt-10 text-center">
            <div className="rounded-md shadow">
              <Link
                to="/register"
                className="w-full flex items-center justify-center px-8 py-3 border border-transparent text-base font-medium rounded-md text-white bg-blue-600 hover:bg-blue-700 md:py-4 md:text-lg md:px-10"
              >
                Join Our Community
              </Link>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default About;
