/**
 * PDF Download Helper
 * Provides functionality to download HTML files as PDF
 */

// Function to trigger print dialog (Save as PDF)
function downloadAsPDF(htmlFile) {
    // Open the HTML file in a new window
    const printWindow = window.open(htmlFile, '_blank');
    
    // Wait for the page to load, then trigger print
    printWindow.onload = function() {
        setTimeout(function() {
            printWindow.print();
        }, 250);
    };
}

// Function to create downloadable PDF link
function createPDFDownloadLink(element) {
    const htmlPath = element.getAttribute('data-html-path');
    if (htmlPath) {
        element.addEventListener('click', function(e) {
            e.preventDefault();
            downloadAsPDF(htmlPath);
        });
    }
}

// Initialize PDF download buttons on page load
document.addEventListener('DOMContentLoaded', function() {
    // Find all elements with data-html-path attribute
    const pdfButtons = document.querySelectorAll('[data-html-path]');
    pdfButtons.forEach(function(button) {
        createPDFDownloadLink(button);
    });
    
    // Alternative: Direct print buttons
    const printButtons = document.querySelectorAll('.print-as-pdf');
    printButtons.forEach(function(button) {
        button.addEventListener('click', function(e) {
            e.preventDefault();
            const target = this.getAttribute('href') || this.getAttribute('data-target');
            if (target) {
                window.open(target, '_blank').onload = function() {
                    setTimeout(function() {
                        this.print();
                    }.bind(this), 250);
                };
            }
        });
    });
});

