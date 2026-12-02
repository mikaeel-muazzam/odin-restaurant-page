import signImg from '../assets/sign.jpg'

class Homepage {
    constructor () {
        this.pageName = `Home`
    }

    render () {
        console.log(`Attempting to render ${this.pageName}`)

        //query to get the parent div
        const content = document.querySelector(`#content`);

        //clear children
        content.replaceChildren();

        //create the section divs
        const imgContainer = document.createElement(`div`);
        const heroContainer = document.createElement(`div`);
        const textContainer = document.createElement(`div`);

        const sections = [imgContainer, heroContainer, textContainer];
        sections.forEach((node) => node.classList = `section`) //give all the divs class 'section'

        // populate image section
        const image = document.createElement(`img`);
        image.src = signImg;
        imgContainer.append(image);

        // populate hero section
        const heroHeading = document.createElement('h1');
        heroHeading.textContent = `Welcome to the Odin Restaurant!`;
        heroContainer.append(heroHeading);

        // populate text section
        const shortText = document.createElement('p');
        shortText.textContent = 'Visit the odin restaurant because aliquip duis excepteur Lorem adipisicing commodo sint. Laboris Lorem cillum sunt pariatur nostrud officia eu anim fugiat sunt deserunt excepteur nostrud. Fugiat voluptate enim consectetur et dolore velit ullamco dolore reprehenderit. Aute ad commodo nisi velit ex aliquip pariatur aliqua.';
        textContainer.append(shortText);

        //append the section divs
        content.append(...sections);
    }
}

export default new Homepage ();