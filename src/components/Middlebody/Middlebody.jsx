import './Middlebody.css'

function Middlebody() {
    return (
        <div className='Container'>
            <div className='leftside-container'>
                <h1>Our Top Courses</h1>
                <p>Take a look at some of our popular courses</p>
                <a href="">View all Courses</a>
                <div className='software'>
                    <div className='image-boxs'>
                        <img src="https://sqi.edu.ng/wp-content/uploads/2023/01/software-engineering-630x330-1.webp" alt="" />
                    </div>
                    <h2>Software Engineering</h2>
                    <p>Software Engineering is one of the most in-demand jobs across the globe today. Software Engineers are also known as programmers, developers or coders. They are the ones behind all the apps and software you use today either on your ….</p>
                    <a href="">Learn More</a>
                </div>

                <div className='Product-design'>
                    <div className='image-boxs'>
                        <img src="https://sqi.edu.ng/wp-content/uploads/2023/03/product.jpg" alt="" />
                    </div>
                    <h2>UI/UX – Product Design</h2>
                    <p>More than ever before individuals and businesses are relying on digital products and services. From online meeting tools to finance, from e-commerce platforms to healthcare and food apps. Making an intuitive digital product design is even more import at this time as it…</p>
                    <a href="">Learn More</a>
                </div>
            </div>

            <div className='rightside-container'>
                <div className='data'>
                    <div className='image-boxs'>
                        <img src="https://sqi.edu.ng/wp-content/uploads/2023/01/DATA-SQI.jpg" alt="" />
                    </div>
                    <h2>Data Science & Analysis</h2>
                    <p>The eruption of data is transforming indiviuals and businesses. Companies either big or small are now expecting their business decisions to be based on data-led insight. Data specialists have a tremendous impact on…</p>
                    <a href="">Learn More</a>
                </div>

                <div className='digital'>
                    <div className='image-boxs'>
                        <img src="https://sqi.edu.ng/wp-content/uploads/2023/03/digital-literacy.jpg" alt="" />
                    </div>
                    <h2>Digital Literacy</h2>
                    <p>This course is designed to prepare you for success in a modern world full of computers—not only the traditional computers such as desktop and notebook PCs but also computers that you interact with in other places too, like your bank’s ATM or your employer’s computerized cash register. In this course, you will learn about the technologies that drive our computerized society…</p>
                    <a href="">Learn More</a>


                </div>
            </div>
        </div>
    )
}

export default Middlebody