function Notification({ message }) {

      if (!message) return null;

        return (
            <div className="fixed top-5 right-5 bg-blue-600 text-white px-6 py-4 rounded-2xl shadow-lg z-50">

                  {message}

                      </div>
                        );
                        }

                        export default Notification;