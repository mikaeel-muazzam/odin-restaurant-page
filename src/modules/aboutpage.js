import towerIMG from '../assets/tower.jpg'

class Aboutpage {
    constructor () {
        this.pageName = `About`
    }

    render () {
        console.log(`Attempting to render ${this.pageName}`)

        //query to get the parent div
        const content = document.querySelector(`#content`);

        //clear children
        content.replaceChildren();

        // mark the parent to be a grid
        content.classList = `grid-container`

        //create the section divs
        const imgContainer = document.createElement(`div`);
        const textContainer = document.createElement(`div`);

        const sections = [imgContainer, textContainer];
        sections.forEach((node) => node.classList = `section`) //give all the divs class 'section

        // populate imgcontainer
        const image = document.createElement('img');
        image.src = towerIMG;
        imgContainer.append(image);

        // populate textcontainer
        const heading = document.createElement('h1');
        heading.textContent = 'About the Restaurant';

        const aboutPara = document.createElement('p');
        aboutPara.textContent = 'Aliquip laboris aliqua ex consequat ullamco proident voluptate adipisicing veniam tempor labore eiusmod. Voluptate commodo magna occaecat proident sit minim id excepteur eiusmod et et. Dolor ipsum amet sit velit id voluptate.'

        const subheading = document.createElement('h2');
        subheading.textContent = 'Our Long History';

        const historyPara = document.createElement('p');
        historyPara.textContent = `Cupidatat voluptate cupidatat tempor ut qui est pariatur dolor nostrud Lorem do magna. Sunt et ea incididunt tempor. Duis esse aliqua labore consequat proident enim esse consectetur sunt. Cupidatat incididunt irure et laboris est velit aute ea incididunt ipsum ipsum officia sit. Nulla aliquip adipisicing fugiat velit duis.\n

        Lorem tempor ea aliquip quis consequat sit. Fugiat ad exercitation eu sint est aliquip esse. Id ad labore aute adipisicing qui sunt laborum consequat reprehenderit ullamco exercitation. Ad laboris officia esse ex nulla deserunt officia voluptate laborum amet reprehenderit. Amet minim laboris fugiat ad excepteur sint magna reprehenderit duis labore ipsum cillum officia.\n

        Est fugiat non irure sunt cupidatat in aute laborum laboris fugiat nostrud do. Fugiat ex aliquip sit id ut cupidatat anim sint esse ex dolore magna excepteur. Ut magna sunt deserunt commodo nulla esse sint enim ea nulla. Irure anim ut proident ipsum adipisicing ipsum quis pariatur aute duis. Aliqua occaecat ut cillum laborum deserunt laboris aliquip incididunt culpa commodo qui aliqua sit ipsum. Exercitation qui irure eiusmod elit proident qui qui anim mollit ad aute amet. Ut consectetur deserunt incididunt esse consequat laborum sint commodo aliquip ipsum culpa esse minim.`;

        textContainer.append(heading, aboutPara, subheading, historyPara);

        //append the section divs
        content.append(...sections);
    }
}

export default new Aboutpage ();